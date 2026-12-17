import { CardTintTone, ENABLE_TINTED_CARD_THEME } from '../theme/cardTheme';

export type BackdropMotif = 'ring' | 'pinch' | 'arch' | 'burst';

interface EditorialCardBackdropProps {
  tone: CardTintTone;
  motif: BackdropMotif;
  showDotEmblem?: boolean;
  subtle?: boolean;
}

const ACCENT_FILLS: Record<CardTintTone, string> = {
  yellow: '#FACC15',
  blue: '#3B82F6',
  red: '#FB7185',
};

const DOT_FILLS: Record<CardTintTone, string> = {
  yellow: '#D97706',
  blue: '#2563EB',
  red: '#E11D48',
};

export function EditorialCardBackdrop({
  tone,
  motif,
  showDotEmblem = false,
  subtle = false,
}: EditorialCardBackdropProps) {
  if (!ENABLE_TINTED_CARD_THEME) {
    return null;
  }

  const shapeFill = ACCENT_FILLS[tone];
  const dotFill = DOT_FILLS[tone];
  const opacityClass = subtle ? 'opacity-20' : 'opacity-30';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle Dot-Matrix Accent Emblem (modeled on reference top-left mark) */}
      {showDotEmblem && (
        <svg
          viewBox="0 0 28 20"
          className="absolute top-3.5 right-3.5 w-6 h-4 opacity-55 transition-transform duration-500 ease-out group-hover:scale-110"
        >
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3, 4, 5].map((col) => {
              const show =
                (row === 0 && col < 2) ||
                (row === 1 && col < 3) ||
                (row === 2 && col < 5) ||
                (row === 3 && col < 6 && col !== 2);
              if (!show) return null;
              return (
                <circle
                  key={`${row}-${col}`}
                  cx={3 + col * 4.2}
                  cy={3 + row * 4.2}
                  r="1.35"
                  fill={dotFill}
                />
              );
            })
          )}
        </svg>
      )}

      {/* Right-Edge Geometric Vector Cutout (modeled on reference poster shapes) */}
      <svg
        viewBox="0 0 120 140"
        preserveAspectRatio="xMaxYMid slice"
        className={`absolute -right-1 top-0 h-full w-28 sm:w-32 ${opacityClass} transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-translate-x-1`}
      >
        {motif === 'ring' && (
          <path
            d="M 120 16 A 54 54 0 1 0 120 124 L 120 96 A 26 26 0 1 1 120 44 Z"
            fill={shapeFill}
          />
        )}

        {motif === 'pinch' && (
          <path
            d="M 120 8 C 108 42, 74 68, 36 70 C 74 72, 108 98, 120 132 Z"
            fill={shapeFill}
          />
        )}

        {motif === 'arch' && (
          <path
            d="M 120 16 L 68 16 A 14 14 0 0 1 54 30 L 54 110 A 14 14 0 0 1 68 124 L 120 124 Z"
            fill={shapeFill}
          />
        )}

        {motif === 'burst' && (
          <polygon
            points="120,12 94,30 100,48 64,34 62,56 84,68 54,82 70,104 94,94 86,124 120,130"
            fill={shapeFill}
          />
        )}
      </svg>
    </div>
  );
}
