import { useId } from 'react';
import { QuietPagerBoardIllustration } from './QuietPagerBoardIllustration';

interface BrutalistIllustrationProps {
  projectId: string;
  className?: string;
}

export function BrutalistProjectIllustration({
  projectId,
  className = 'w-full h-auto block',
}: BrutalistIllustrationProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  switch (projectId) {
    case 'quiet-pager':
      return <QuietPagerBoardIllustration className={className} />;

    case 'moonknight-cv':
      return (
        <svg
          viewBox="0 0 460 190"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Neo-brutalist Bauhaus lunar eclipse tile grid, tilted orbital frame, sticker-halo crop pencil, and cobalt disc arrow"
          className={className}
        >
          <defs>
            <clipPath id={`moon-card-clip-${uid}`}>
              <rect x="-44" y="-62" width="88" height="124" rx="12" />
            </clipPath>
          </defs>

          <rect width="460" height="190" fill="#F3EFE6" />

          {/* LEFT: Bauhaus 2x2 Lunar Shadow Poster Tile (Reference 4 style) */}
          <g transform="translate(30, 22)">
            <rect width="128" height="146" rx="4" fill="#F37238" />
            {/* 4 Bauhaus Quarter-Circle Quadrants forming Eclipse Star */}
            <g transform="translate(14, 23)">
              <rect width="50" height="50" fill="#0F294A" />
              <path d="M 50 0 L 50 50 A 50 50 0 0 1 0 0 Z" fill="#FFE600" />

              <rect x="50" y="0" width="50" height="50" fill="#FFE600" />
              <path d="M 50 0 L 100 0 A 50 50 0 0 1 50 50 Z" fill="#5C0909" />

              <rect x="0" y="50" width="50" height="50" fill="#5C0909" />
              <path d="M 0 100 L 0 50 A 50 50 0 0 1 50 100 Z" fill="#FFE600" />

              <rect x="50" y="50" width="50" height="50" fill="#FFE600" />
              <path d="M 50 100 L 50 50 A 50 50 0 0 1 100 100 Z" fill="#0F294A" />
            </g>
          </g>

          {/* CENTER: Tilted Orbital Tile Card with Overlap Cutout (Reference 1 style) */}
          <g transform="translate(242, 96) rotate(-8)">
            <rect
              x="-44"
              y="-62"
              width="88"
              height="124"
              rx="12"
              fill="#FFFFFF"
              stroke="#0B0B0C"
              strokeWidth="2.4"
            />
            {/* Lunar Shadow Segmentation Geometry inside Frame */}
            <circle cx="0" cy="-14" r="24" fill="#FFE600" stroke="#0B0B0C" strokeWidth="2.2" />
            <path d="M 4 -37 A 24 24 0 0 1 4 9 A 18 24 0 0 0 4 -37 Z" fill="#0B0B0C" />
            {/* 256x256 Crop Crosshairs */}
            <rect x="-26" y="22" width="52" height="5.5" rx="2" fill="#0B0B0C" />
            <rect x="-18" y="34" width="36" height="5" rx="2" fill="#0B0B0C" opacity="0.35" />

            {/* Stark Black Intersection Cutout from Overlapping Cobalt Disc */}
            <g clipPath={`url(#moon-card-clip-${uid})`}>
              <circle cx="48" cy="40" r="34" fill="#0B0B0C" />
              <circle cx="-46" cy="-42" r="22" fill="#0B0B0C" />
            </g>
          </g>

          {/* Overlapping Cobalt Disc with Bold Diagonal Slash (Reference 3 style) */}
          <g transform="translate(296, 134)">
            <circle cx="0" cy="0" r="30" fill="#2563EB" fillOpacity="0.95" />
            <line
              x1="-17"
              y1="-14"
              x2="17"
              y2="14"
              stroke="#0B0B0C"
              strokeWidth="7.5"
              strokeLinecap="butt"
            />
          </g>

          {/* RIGHT: Sticker-Halo Emerald Pencil / Masking Stylus (Reference 2 style) */}
          <g transform="translate(382, 88) rotate(28)">
            <path
              d="M -12 -46 L 12 -46 L 12 22 L 0 46 L -12 22 Z"
              fill="#16C16B"
              stroke="#16C16B"
              strokeWidth="16"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              d="M -11 -44 L 11 -44 L 11 22 L 0 44 L -11 22 Z"
              fill="none"
              stroke="#0B0B0C"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <line x1="-11" y1="-30" x2="11" y2="-30" stroke="#0B0B0C" strokeWidth="3" />
            <line x1="-11" y1="22" x2="11" y2="22" stroke="#0B0B0C" strokeWidth="3" />
            <line x1="-3.5" y1="-30" x2="-3.5" y2="22" stroke="#0B0B0C" strokeWidth="2.6" />
            <line x1="3.5" y1="-30" x2="3.5" y2="22" stroke="#0B0B0C" strokeWidth="2.6" />
          </g>

          {/* Sweeping Pointer Arrow */}
          <g>
            <path
              d="M 334 52 C 350 40, 344 26, 326 30 C 314 33, 306 44, 296 52"
              fill="none"
              stroke="#0B0B0C"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            <path
              d="M 294 42 L 290 57 L 306 54 Z"
              fill="#0B0B0C"
              stroke="#0B0B0C"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );

    case 'traffic-forecasting':
    default:
      return (
        <svg
          viewBox="0 0 460 190"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Neo-brutalist No-Plan disc grid with directional arrows, Bauhaus sky-blue flow arcs, and sticker-halo node"
          className={className}
        >
          <rect width="460" height="190" fill="#F3EFE6" />

          {/* LEFT: 2x2 No-Plan Bold Disc Matrix (Reference 3 exact style) */}
          {/* Top-Left Cobalt Disc + 8-Spoke Asterisk */}
          <g transform="translate(68, 56)">
            <circle cx="0" cy="0" r="34" fill="#2563EB" />
            <g stroke="#0B0B0C" strokeWidth="7.8" strokeLinecap="butt">
              <line x1="0" y1="-23" x2="0" y2="23" />
              <line x1="-23" y1="0" x2="23" y2="0" />
              <line x1="-16" y1="-16" x2="16" y2="16" />
              <line x1="-16" y1="16" x2="16" y2="-16" />
            </g>
          </g>

          {/* Top-Right Yellow Disc + Smiley */}
          <g transform="translate(142, 56)">
            <circle cx="0" cy="0" r="34" fill="#FCD34D" />
            <circle cx="0" cy="0" r="24" fill="none" stroke="#0B0B0C" strokeWidth="5.2" />
            <circle cx="-8" cy="-6" r="3.4" fill="#0B0B0C" />
            <circle cx="8" cy="-6" r="3.4" fill="#0B0B0C" />
            <path
              d="M -11 4 A 12 12 0 0 0 11 4"
              fill="none"
              stroke="#0B0B0C"
              strokeWidth="4.8"
              strokeLinecap="butt"
            />
          </g>

          {/* Bottom-Left Vermilion Disc + Flared Sweeping Arrow (Zero-shot Transfer) */}
          <g transform="translate(68, 132) rotate(35)">
            <circle cx="0" cy="0" r="34" fill="#F05228" />
            <line x1="-21" y1="0" x2="19" y2="0" stroke="#0B0B0C" strokeWidth="6.8" />
            <path
              d="M 0 -17 Q 7 -3 21 0 Q 7 3 0 17"
              fill="none"
              stroke="#0B0B0C"
              strokeWidth="6.8"
              strokeLinecap="butt"
            />
          </g>

          {/* Bottom-Right Warm Ochre/Grey Disc + Reverse Flared Arrow */}
          <g transform="translate(142, 132) rotate(-32)">
            <circle cx="0" cy="0" r="34" fill="#B5945B" />
            <line x1="-21" y1="0" x2="19" y2="0" stroke="#0B0B0C" strokeWidth="6.8" />
            <path
              d="M 0 -17 Q 7 -3 21 0 Q 7 3 0 17"
              fill="none"
              stroke="#0B0B0C"
              strokeWidth="6.8"
              strokeLinecap="butt"
            />
          </g>

          {/* CENTER-RIGHT: Bauhaus Sky-Blue Modular Poster Block (Reference 4 "Effective" geometry) */}
          <g transform="translate(216, 22)">
            <rect width="128" height="146" rx="4" fill="#6EA2FC" />
            <g transform="translate(14, 23)" fill="#0B1D6B">
              <path d="M 50 0 L 50 50 A 50 50 0 0 1 0 0 Z" />
              <path d="M 50 100 L 0 100 A 50 50 0 0 1 50 50 Z" />
              <path d="M 50 0 L 100 0 A 50 50 0 0 1 50 50 Z" />
              <path d="M 50 50 L 100 50 A 50 50 0 0 1 50 100 Z" />
            </g>
          </g>

          {/* FAR RIGHT: Emerald City Pin + Sticker-Halo Target Node (References 1 & 2) */}
          <g transform="translate(396, 56) rotate(12)">
            <path
              d="M 0 -28 C -16 -28, -26 -16, -26 -1 C -26 14, -8 27, 0 33 C 8 27, 26 14, 26 -1 C 26 -16, 16 -28, 0 -28 Z"
              fill="#16C16B"
            />
            <circle cx="0" cy="-2" r="9.5" fill="#F3EFE6" />
          </g>

          {/* Sticker-Halo Wave / Signal Badge */}
          <g transform="translate(392, 134) rotate(-8)">
            <rect
              x="-24"
              y="-22"
              width="48"
              height="44"
              rx="10"
              fill="#FFB703"
              stroke="#FFB703"
              strokeWidth="12"
              strokeLinejoin="round"
            />
            <rect
              x="-22"
              y="-20"
              width="44"
              height="40"
              rx="8"
              fill="none"
              stroke="#0B0B0C"
              strokeWidth="3"
            />
            <path
              d="M -14 4 L -5 -8 L 4 6 L 14 -10"
              fill="none"
              stroke="#0B0B0C"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Connecting Sweeping Curved Arrow */}
          <path
            d="M 352 94 C 368 88, 372 104, 386 98"
            fill="none"
            stroke="#0B0B0C"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M 380 91 L 392 97 L 382 105 Z"
            fill="#0B0B0C"
            stroke="#0B0B0C"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

interface OutcomeGlyphProps {
  id: string;
}

export function BrutalistOutcomeGlyph({ id }: OutcomeGlyphProps) {
  switch (id) {
    case 'spec-to-pipeline':
      return (
        <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" aria-hidden="true">
          <rect width="40" height="40" rx="4" fill="#FFE600" stroke="#0B0B0C" strokeWidth="1.5" />
          <path d="M 8 8 L 20 8 A 12 12 0 0 1 8 20 Z" fill="#0B0B0C" />
          <path d="M 32 32 L 20 32 A 12 12 0 0 1 32 20 Z" fill="#0B0B0C" />
          <circle cx="26" cy="14" r="5" fill="#0F294A" />
        </svg>
      );
    case 'fair-benchmarking':
      return (
        <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" aria-hidden="true">
          <circle cx="20" cy="20" r="18.5" fill="#2563EB" stroke="#0B0B0C" strokeWidth="1.5" />
          <g transform="translate(20,20) rotate(-30)">
            <line x1="-11" y1="0" x2="10" y2="0" stroke="#0B0B0C" strokeWidth="3.6" />
            <path d="M 0 -9 Q 4 -2 11 0 Q 4 2 0 9" fill="none" stroke="#0B0B0C" strokeWidth="3.6" />
          </g>
        </svg>
      );
    case 'uncertainty-refiner':
      return (
        <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" aria-hidden="true">
          <rect width="40" height="40" rx="4" fill="#F05228" stroke="#0B0B0C" strokeWidth="1.5" />
          <g transform="translate(7, 7)" fill="#5C0909">
            <path d="M 13 0 L 13 13 A 13 13 0 0 1 0 0 Z" />
            <path d="M 13 26 L 0 26 A 13 13 0 0 1 13 13 Z" />
            <path d="M 13 0 L 26 0 A 13 13 0 0 1 13 13 Z" />
            <path d="M 13 13 L 26 13 A 13 13 0 0 1 13 26 Z" />
          </g>
        </svg>
      );
    case 'roadmap-synthesis':
    default:
      return (
        <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" aria-hidden="true">
          <rect width="40" height="40" rx="4" fill="#16C16B" stroke="#0B0B0C" strokeWidth="1.5" />
          <g transform="translate(7, 7)" fill="#043314">
            <path d="M 0 0 L 13 0 A 13 13 0 0 1 0 13 Z" />
            <path d="M 26 0 L 26 13 A 13 13 0 0 1 13 0 Z" />
            <path d="M 0 26 L 0 13 A 13 13 0 0 1 13 26 Z" />
            <path d="M 26 26 L 13 26 A 13 13 0 0 1 26 13 Z" />
          </g>
        </svg>
      );
  }
}

interface SectionStampProps {
  variant: 'iit-dhanbad' | 'vgnet-iiser' | 'product' | 'analysis' | 'tools' | 'technical';
}

export function BrutalistSectionStamp({ variant }: SectionStampProps) {
  switch (variant) {
    case 'iit-dhanbad':
      return (
        <svg viewBox="0 0 44 44" className="w-11 h-11 shrink-0" aria-hidden="true">
          <circle cx="22" cy="22" r="20.5" fill="#2563EB" stroke="#0B0B0C" strokeWidth="1.5" />
          <g transform="translate(22,22)" stroke="#0B0B0C" strokeWidth="4.2" strokeLinecap="butt">
            <line x1="0" y1="-13" x2="0" y2="13" />
            <line x1="-13" y1="0" x2="13" y2="0" />
            <line x1="-9.5" y1="-9.5" x2="9.5" y2="9.5" />
            <line x1="-9.5" y1="9.5" x2="9.5" y2="-9.5" />
          </g>
        </svg>
      );
    case 'vgnet-iiser':
      return (
        <svg viewBox="0 0 44 44" className="w-11 h-11 shrink-0" aria-hidden="true">
          <rect width="44" height="44" rx="4" fill="#F37238" stroke="#0B0B0C" strokeWidth="1.5" />
          <g transform="translate(8,8)">
            <path d="M 14 0 A 14 14 0 0 1 28 14 L 0 14 A 14 14 0 0 1 14 0 Z" fill="#5C0909" />
            <path d="M 0 28 L 0 14 A 14 14 0 0 1 14 28 Z" fill="#FFE600" />
            <path d="M 28 28 L 14 28 A 14 14 0 0 1 28 14 Z" fill="#5C0909" />
          </g>
        </svg>
      );
    case 'product':
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" aria-hidden="true">
          <rect width="36" height="36" rx="3" fill="#FFB703" stroke="#0B0B0C" strokeWidth="1.5" />
          <path d="M 6 6 L 26 6 A 20 20 0 0 1 6 26 Z" fill="#0B0B0C" />
          <circle cx="24" cy="24" r="5" fill="#F05228" />
        </svg>
      );
    case 'analysis':
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" aria-hidden="true">
          <circle cx="18" cy="18" r="16.5" fill="#16C16B" stroke="#0B0B0C" strokeWidth="1.5" />
          <circle cx="18" cy="18" r="10.5" fill="none" stroke="#0B0B0C" strokeWidth="3.2" />
          <circle cx="14.5" cy="15.5" r="1.8" fill="#0B0B0C" />
          <circle cx="21.5" cy="15.5" r="1.8" fill="#0B0B0C" />
          <path d="M 13 20 A 6 6 0 0 0 23 20" fill="none" stroke="#0B0B0C" strokeWidth="2.8" />
        </svg>
      );
    case 'tools':
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" aria-hidden="true">
          <rect width="36" height="36" rx="3" fill="#6EA2FC" stroke="#0B0B0C" strokeWidth="1.5" />
          <g transform="translate(6, 6)" fill="#0B1D6B">
            <path d="M 0 0 L 12 0 A 12 12 0 0 1 0 12 Z" />
            <path d="M 12 12 L 24 12 A 12 12 0 0 1 12 24 Z" />
            <circle cx="18" cy="6" r="5.5" />
          </g>
        </svg>
      );
    case 'technical':
    default:
      return (
        <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" aria-hidden="true">
          <rect width="36" height="36" rx="3" fill="#B784FA" stroke="#0B0B0C" strokeWidth="1.5" />
          <g transform="translate(6, 6)" fill="#2E0461">
            <path d="M 0 24 L 0 12 A 12 12 0 0 1 12 0 L 12 12 L 0 12 Z" />
            <path d="M 12 0 L 24 0 A 12 12 0 0 1 12 12 Z" />
            <path d="M 12 12 L 24 12 A 12 12 0 0 1 12 24 Z" />
          </g>
        </svg>
      );
  }
}
