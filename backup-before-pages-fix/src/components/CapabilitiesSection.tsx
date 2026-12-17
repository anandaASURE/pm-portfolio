import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { CAPABILITY_GROUPS } from '../data/portfolioData';
import {
  CardTintTone,
  ENABLE_TINTED_CARD_THEME,
  getCardTintClass,
  THEME_CLASSES,
} from '../theme/cardTheme';
import { BrutalistSectionStamp } from './BrutalistIllustrations';
import { BackdropMotif, EditorialCardBackdrop } from './EditorialCardBackdrop';
import { Reveal } from './Reveal';

export function CapabilitiesSection() {
  const [openMobileIds, setOpenMobileIds] = useState<Record<string, boolean>>({
    product: true,
  });

  const toggleMobileGroup = (id: string) => {
    setOpenMobileIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="capabilities"
      className={`py-12 sm:py-20 ${THEME_CLASSES.capabilitiesSectionBg} border-b-[1.5px] border-[#0B0B0C]`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal variant="editorial">
          <div className="mb-8 sm:mb-10 max-w-2xl space-y-2">
            <span className="font-mono text-xs font-semibold text-[#0F294A]">
              03. Product &amp; Technical Capabilities
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0B0C] [text-wrap:balance]">
              Equipped to bridge product strategy, user research, and engineering.
            </h2>
          </div>
        </Reveal>

        {/* Mobile: Collapsible Accordion Cards | Desktop: Tinted 4-Column Cards or Architectural Matrix */}
        <Reveal delay={80} variant="scale">
          <div
            className={`grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-4 ${
              ENABLE_TINTED_CARD_THEME
                ? 'md:gap-5'
                : 'md:gap-0 md:bg-white md:border-[1.5px] md:border-[#0B0B0C] md:rounded-[4px] md:shadow-[4px_4px_0px_0px_#0B0B0C] md:divide-x-[1.5px] md:divide-[#0B0B0C]'
            }`}
          >
            {CAPABILITY_GROUPS.map((group, index) => {
              const isMobileOpen = Boolean(openMobileIds[group.id]);
              const tones: CardTintTone[] = ['yellow', 'blue', 'red', 'blue'];
              const motifs: BackdropMotif[] = ['pinch', 'ring', 'burst', 'arch'];
              const tone = tones[index % tones.length];
              const motif = motifs[index % motifs.length];

              return (
                <div
                  key={group.id}
                  className={`group relative overflow-hidden ${getCardTintClass(
                    tone
                  )} border-[1.5px] border-[#0B0B0C] rounded-[4px] shadow-[3px_3px_0px_0px_#0B0B0C] ${
                    ENABLE_TINTED_CARD_THEME
                      ? `p-4 sm:p-6 ${THEME_CLASSES.cardTransition}`
                      : `md:bg-transparent md:border-0 md:rounded-none md:shadow-none p-4 sm:p-6 ${
                          index >= 2 ? 'md:border-t-[1.5px] lg:border-t-0' : ''
                        }`
                  } flex flex-col justify-between gap-4`}
                >
                  <EditorialCardBackdrop tone={tone} motif={motif} subtle />
                  <div className="relative z-10">
                    {/* Mobile Interactive Header */}
                    <button
                      type="button"
                      onClick={() => toggleMobileGroup(group.id)}
                      aria-expanded={isMobileOpen}
                      className="md:hidden w-full flex items-center justify-between gap-3 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <BrutalistSectionStamp
                          variant={group.id as 'product' | 'analysis' | 'tools' | 'technical'}
                        />
                        <div className="min-w-0">
                          <h3 className="font-display text-base font-extrabold text-[#0B0B0C] leading-tight">
                            {group.index}. {group.title}
                          </h3>
                          <span className="text-[11px] font-mono text-[#52525B]">
                            {group.items.length} skills
                          </span>
                        </div>
                      </div>
                      <span className="w-8 h-8 inline-flex items-center justify-center border-[1.5px] border-[#0B0B0C] rounded-[3px] bg-[#FAF9F6] shrink-0">
                        {isMobileOpen ? (
                          <ChevronUp className="w-4 h-4 text-[#0B0B0C]" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[#0B0B0C]" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    {/* Desktop Static Header */}
                    <div className="hidden md:flex items-center justify-between gap-2 pb-3 border-b-[1.5px] border-[#0B0B0C]">
                      <h3 className="font-display text-lg font-extrabold text-[#0B0B0C]">
                        {group.index}. {group.title}
                      </h3>
                      <BrutalistSectionStamp
                        variant={group.id as 'product' | 'analysis' | 'tools' | 'technical'}
                      />
                    </div>

                    <div className={`${isMobileOpen ? 'block mt-3 pt-3 border-t border-[#0B0B0C]/15' : 'hidden'} md:block`}>
                      <p className="md:mt-3 text-xs sm:text-sm text-[#52525B] leading-relaxed">
                        {group.description}
                      </p>

                      <ul className="mt-3.5 sm:mt-5 space-y-2 text-sm font-semibold text-[#0B0B0C]">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="pb-2 border-b border-[#0B0B0C]/10 last:border-b-0 last:pb-0 leading-snug"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
