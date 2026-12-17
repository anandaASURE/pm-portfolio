import { useEffect } from 'react';
import { ArrowUpRight, ExternalLink, FileText, X } from 'lucide-react';
import { CaseStudy } from '../data/portfolioData';

interface PrdModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onOpenCaseStudy: (study: CaseStudy) => void;
  onOpenWalkthrough?: (study: CaseStudy) => void;
}

export function PrdModal({
  study,
  onClose,
  onOpenCaseStudy,
  onOpenWalkthrough,
}: PrdModalProps) {
  useEffect(() => {
    if (!study) return;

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
  }, [study, onClose]);

  if (!study || !study.prdSummary) return null;

  const { prdSummary } = study;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="prd-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-[#0B0B0C]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[820px] max-h-[92vh] sm:max-h-[90vh] overflow-y-auto bg-[#FAF9F6] border-t-[2px] sm:border-[2px] border-[#0B0B0C] rounded-t-[10px] sm:rounded-[4px] shadow-[0_-4px_0_0_#0B0B0C] sm:shadow-[6px_6px_0px_0px_#0B0B0C]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Dark Header */}
        <div className="sticky top-0 z-10 bg-[#0F294A] text-[#FAF9F6] px-5 sm:px-7 py-4 flex items-start justify-between gap-4 border-b-[1.5px] border-[#0B0B0C]">
          <div>
            <span className="font-mono text-xs font-semibold text-[#FFE600] block">
              {prdSummary.docMeta}
            </span>
            <h2
              id="prd-modal-title"
              className="mt-1 font-display text-lg sm:text-2xl font-extrabold tracking-tight text-white [text-wrap:balance]"
            >
              {prdSummary.docTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close PRD summary window"
            className="brutal-interactive inline-flex items-center justify-center w-10 h-10 bg-[#FFE600] text-[#0B0B0C] shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-7 space-y-6">
          {/* Prominent Front & Top CTA to Visit the Full PRD (.docx / Google Docs) */}
          {study.prdUrl && (
            <div className="bg-[#FFE600] border-[1.5px] border-[#0B0B0C] rounded-[4px] p-4 sm:p-5 shadow-[3px_3px_0px_0px_#0B0B0C] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="font-mono text-[11px] font-bold text-[#0F294A] block">
                  Source Specification (.docx)
                </span>
                <h3 className="font-display text-base sm:text-lg font-extrabold text-[#0B0B0C]">
                  Read the complete 6-page Quiet Pager PRD
                </h3>
                <p className="text-xs text-[#27272A]">
                  Opens the formatted 13-section Word document on Google Docs in a new tab.
                </p>
              </div>

              <a
                href={study.prdUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="brutal-interactive inline-flex items-center justify-center gap-2 bg-[#0B0B0C] text-[#FAF9F6] hover:bg-white hover:text-[#0B0B0C] px-4 py-2.5 text-xs sm:text-sm font-extrabold min-h-[44px] whitespace-nowrap shrink-0"
              >
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Open Full PRD (.docx)</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          )}

          {/* Concise Intro */}
          <p className="text-sm sm:text-[15px] leading-relaxed text-[#27272A]">
            {prdSummary.overview}
          </p>

          {/* Short 13-Section PRD Summary Grid */}
          <div className="space-y-3">
            <h3 className="font-display text-base sm:text-lg font-extrabold text-[#0B0B0C]">
              PRD Highlights in Short (13 Sections)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {prdSummary.sections.map((section) => (
                <div
                  key={section.index}
                  className="bg-white border-[1.5px] border-[#0B0B0C] rounded-[4px] p-4 space-y-1.5"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-bold bg-[#FFE600] text-[#0B0B0C] border border-[#0B0B0C] rounded-[2px] px-1.5 py-0.5">
                      §{section.index}
                    </span>
                    <h4 className="font-display text-sm font-extrabold text-[#0B0B0C]">
                      {section.title}
                    </h4>
                  </div>
                  <p className="text-xs leading-relaxed text-[#27272A]">{section.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Modal Footer Actions */}
          <div className="pt-4 border-t-[1.5px] border-[#0B0B0C]/15 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {study.prdUrl && (
                <a
                  href={study.prdUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-interactive inline-flex items-center gap-1.5 bg-[#FFE600] text-[#0B0B0C] hover:bg-[#FFB703] px-4 py-2.5 text-xs sm:text-sm font-extrabold min-h-[42px]"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Open Full PRD Document</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}

              <button
                type="button"
                onClick={() => onOpenCaseStudy(study)}
                className="brutal-interactive inline-flex items-center gap-1.5 bg-white text-[#0B0B0C] hover:bg-[#FAF9F6] px-4 py-2.5 text-xs sm:text-sm font-bold min-h-[42px] cursor-pointer"
              >
                <span>Open Case Study Window</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              {study.screenWalkthrough && onOpenWalkthrough && (
                <button
                  type="button"
                  onClick={() => onOpenWalkthrough(study)}
                  className="brutal-interactive inline-flex items-center gap-1.5 bg-white text-[#0F294A] hover:bg-[#FFE600] hover:text-[#0B0B0C] px-4 py-2.5 text-xs sm:text-sm font-bold min-h-[42px] cursor-pointer"
                >
                  <span>9-Screen Walkthrough</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="brutal-interactive bg-[#0B0B0C] text-[#FAF9F6] hover:bg-[#FFE600] hover:text-[#0B0B0C] px-5 py-2.5 text-xs sm:text-sm font-bold min-h-[42px] cursor-pointer ml-auto"
            >
              Done Reading
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
