/**
 * Schematic Card Theme Configuration
 * ----------------------------------
 * Set `ENABLE_TINTED_CARD_THEME = false` to cleanly roll back ONLY the
 * near-white card color tints, white website canvas, and editorial edge
 * geometric animations—without affecting the Quick Projects feature or any
 * other components.
 */
export const ENABLE_TINTED_CARD_THEME = true;

export type CardTintTone = 'yellow' | 'blue' | 'red';

export const THEME_CLASSES = {
  pageBg: ENABLE_TINTED_CARD_THEME ? 'bg-white' : 'bg-[#FAF9F6]',
  heroSectionBg: ENABLE_TINTED_CARD_THEME ? 'bg-drafting-grid-white' : 'bg-drafting-grid',
  caseStudiesSectionBg: ENABLE_TINTED_CARD_THEME ? 'bg-white' : 'bg-[#FAF9F6]',
  experienceSectionBg: ENABLE_TINTED_CARD_THEME ? 'bg-white' : 'bg-white',
  capabilitiesSectionBg: ENABLE_TINTED_CARD_THEME ? 'bg-drafting-grid-white' : 'bg-drafting-grid',
  heroMainCardBg: ENABLE_TINTED_CARD_THEME ? 'bg-[#FDFEFF]' : 'bg-white',
  profileCardBg: ENABLE_TINTED_CARD_THEME ? 'bg-[#FFFDF2]' : 'bg-[#FAF9F6]',
  cardTransition: ENABLE_TINTED_CARD_THEME ? 'editorial-card-hover' : '',
};

export function getCardTintClass(tone: CardTintTone): string {
  if (!ENABLE_TINTED_CARD_THEME) {
    return 'bg-white';
  }

  switch (tone) {
    case 'yellow':
      return 'bg-[#FFFBEB]';
    case 'blue':
      return 'bg-[#EFF6FF]';
    case 'red':
      return 'bg-[#FFF1F2]';
  }
}

export function getOutcomeTintClass(accent: 'yellow' | 'navy' | 'red' | 'ink'): string {
  if (!ENABLE_TINTED_CARD_THEME) {
    return 'bg-white sm:bg-transparent';
  }

  switch (accent) {
    case 'yellow':
      return 'bg-[#FFFBEB]';
    case 'navy':
      return 'bg-[#EFF6FF]';
    case 'red':
      return 'bg-[#FFF1F2]';
    case 'ink':
    default:
      return 'bg-[#F4F8FF]';
  }
}
