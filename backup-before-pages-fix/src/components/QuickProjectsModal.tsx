import { useEffect } from 'react';
import { ArrowRight, ArrowUpRight, Layers, X } from 'lucide-react';
import { CASE_STUDIES, CaseStudy } from '../data/portfolioData';
import { CardTintTone, getCardTintClass, THEME_CLASSES } from '../theme/cardTheme';
import { BrutalistProjectIllustration } from './BrutalistIllustrations';
import { BackdropMotif, EditorialCardBackdrop } from './EditorialCardBackdrop';

interface QuickProjectsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (study: CaseStudy) => void;
  onJumpToSection: (sectionId: string) => void;
}

const ACCENT_HEADER_CLASSES: Record<CaseStudy['accentTheme'], string> = {
  yellow: 'bg-[#FFE600] text-[#0B0B0C]',
  navy: 'bg-[#0F294A] text-[#FAF9F6]',
  red: 'bg-[#D92D20] text-[#FAF9F6]',
  ink: 'bg-[#0B0B0C] text-[#FAF9F6]',
};

export function QuickProjectsModal({
  isOpen,
  onClose,
  onSelectProject,
  onJumpToSection,
}: QuickProjectsModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-projects-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-[#0B0B0C]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[1060px] max-h-[92vh] sm:max-h-[90vh] overflow-y-auto bg-[#FAF9F6] border-t-[2px] sm:border-[2px] border-[#0B0B0C] rounded-t-[10px] sm:rounded-[4px] shadow-[0_-4px_0_0_#0B0B0C] sm:shadow-[6px_6px_0px_0px_#0B0B0C]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-[#FFE600] text-[#0B0B0C] px-5 sm:px-7 py-4 flex items-start justify-between gap-4 border-b-[1.5px] border-[#0B0B0C]">
          <div className="space-y-1">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#0F294A]">
              <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Zero-Scroll Overview · {CASE_STUDIES.length} Projects</span>
            </div>
            <h2
              id="quick-projects-modal-title"
              className="font-display text-xl sm:text-2xl font-extrabold tracking-tight"
            >
              Projects at a Glance
            </h2>
            <p className="text-xs sm:text-sm font-medium text-[#27272A]">
              Click any card below to jump straight to that project in the page and open its full case study or details.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick project overview"
            className="brutal-interactive inline-flex items-center justify-center w-10 h-10 bg-white text-[#0B0B0C] shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Summarized Project Cards Grid */}
        <div className="p-4 sm:p-7 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {CASE_STUDIES.map((study) => {
              const headerClass = ACCENT_HEADER_CLASSES[study.accentTheme];
              const isTechnical = study.category === 'systems';
              const cardTone: CardTintTone =
                study.accentTheme === 'yellow'
                  ? 'yellow'
                  : study.accentTheme === 'red'
                  ? 'red'
                  : 'blue';
              const cardMotif: BackdropMotif =
                study.accentTheme === 'yellow'
                  ? 'pinch'
                  : study.accentTheme === 'red'
                  ? 'burst'
                  : 'ring';

              return (
                <button
                  key={study.id}
                  type="button"
                  onClick={() => onSelectProject(study)}
                  className={`group brutal-box ${getCardTintClass(
                    cardTone
                  )} ${THEME_CLASSES.cardTransition} text-left flex flex-col justify-between overflow-hidden cursor-pointer transition-transform duration-150 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0B0C]`}
                >
                  <div className="w-full">
                    {/* Colored Accent Strip */}
                    <div
                      className={`${headerClass} px-4 py-3 border-b-[1.5px] border-[#0B0B0C] flex items-center justify-between gap-2`}
                    >
                      <span className="font-mono text-[11px] font-bold truncate">
                        {study.index}. {isTechnical ? 'Technical Project' : 'PM Case Study'}
                      </span>
                      <span className="font-mono text-[11px] opacity-90 shrink-0">
                        {study.timeframe}
                      </span>
                    </div>

                    {/* Neo-Brutalist Illustration Window */}
                    <div className="h-[138px] sm:h-[148px] w-full bg-[#F3EFE6] border-b-[1.5px] border-[#0B0B0C] overflow-hidden flex items-center justify-center">
                      <BrutalistProjectIllustration
                        projectId={study.id}
                        className="w-full h-full block transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    </div>

                    {/* Summarized Card Copy */}
                    <div className="relative p-4 space-y-2.5 overflow-hidden">
                      <EditorialCardBackdrop tone={cardTone} motif={cardMotif} subtle />
                      <h3 className="relative z-10 font-display text-base sm:text-[17px] font-extrabold tracking-tight text-[#0B0B0C] leading-snug group-hover:text-[#0F294A] transition-colors">
                        {study.title}
                      </h3>

                      <p className="relative z-10 text-xs text-[#27272A] leading-relaxed">
                        {study.outcomeStatement}
                      </p>

                      <div className="relative z-10 pt-1 flex flex-wrap gap-1.5">
                        {study.deliverables.slice(0, 3).map((item) => (
                          <span
                            key={item}
                            className="inline-block bg-white/90 border border-[#0B0B0C]/40 rounded-[2px] px-2 py-0.5 text-[11px] font-mono font-semibold text-[#0B0B0C]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Interactive Footer Prompt */}
                  <div className="w-full px-4 py-3 border-t-[1.5px] border-[#0B0B0C] bg-[#FAF9F6] group-hover:bg-[#FFE600] transition-colors flex items-center justify-between gap-2 text-xs font-bold text-[#0B0B0C]">
                    <span>
                      {isTechnical ? 'Open in Section & Expand Details' : 'Open Section & Case Study'}
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Quick Footer Jump Shortcuts */}
          <div className="pt-2 border-t-[1.5px] border-[#0B0B0C]/15 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[#52525B]">
              Want to inspect research internships or full capabilities instead?
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onJumpToSection('experience')}
                className="brutal-interactive inline-flex items-center gap-1.5 bg-white text-[#0B0B0C] hover:bg-[#FFE600] px-3.5 py-2 text-xs font-bold min-h-[38px] cursor-pointer"
              >
                <span>Research Experience</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onJumpToSection('case-studies')}
                className="brutal-interactive inline-flex items-center gap-1.5 bg-[#0B0B0C] text-[#FAF9F6] hover:bg-[#0F294A] px-3.5 py-2 text-xs font-bold min-h-[38px] cursor-pointer"
              >
                <span>View All in Page</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
