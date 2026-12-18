import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const rootDir = import.meta.dirname;

export default defineConfig(() => {
  return {
    base: './',
    build: {
      target: 'es2020',
      rollupOptions: {
        output: {
          entryFileNames: 'assets/[name].js',
          chunkFileNames: 'assets/[name].js',
          assetFileNames: 'assets/[name].[ext]',
        },
      },
    },
    plugins: [
      react(),
      tailwindcss(),
      // Ensure Vite always compiles from src/main.tsx during dev and build regardless of what is on disk
      {
        name: 'ensure-dev-and-build-entry',
        enforce: 'pre',
        transformIndexHtml(html) {
          if (!html.includes('/src/main.tsx')) {
            html = html
              .replace(/<link rel="stylesheet" crossorigin href="\.\/assets\/[^"]+">/g, '')
              .replace(
                /<script type="module" crossorigin src="\.\/assets\/[^"]+"><\/script>/g,
                '<script type="module" src="/src/main.tsx"></script>'
              );
          }
          return html.replace(/\s*<script data-raw-fallback>[\s\S]*?<\/script>/g, '');
        },
      },
      // Copies src/assets, mirrors to docs/, and synchronizes root assets/ and root index.html
      // so the repository root IS a 100% self-contained static HTML/CSS/JS website for GitHub Pages root publishing.
      {
        name: 'sync-root-static-website',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          if (fs.existsSync(distDir)) {
            // 1. Mirror to docs/ as backup
            const docsDir = path.resolve(rootDir, 'docs');
            fs.rmSync(docsDir, {recursive: true, force: true});
            fs.cpSync(distDir, docsDir, {recursive: true, force: true});

            // 2. Synchronize root assets/ with compiled dist/assets/
            const rootAssetsDir = path.resolve(rootDir, 'assets');
            const distAssetsDir = path.resolve(distDir, 'assets');
            if (fs.existsSync(distAssetsDir)) {
              fs.rmSync(rootAssetsDir, {recursive: true, force: true});
              fs.cpSync(distAssetsDir, rootAssetsDir, {recursive: true, force: true});
            }

            // 3. Update root index.html to be the compiled static HTML
            const rootIndexHtml = path.resolve(rootDir, 'index.html');
            const distIndexHtml = path.resolve(distDir, 'index.html');
            if (fs.existsSync(distIndexHtml)) {
              fs.copyFileSync(distIndexHtml, rootIndexHtml);
            }
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
