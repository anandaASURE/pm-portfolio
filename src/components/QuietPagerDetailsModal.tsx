import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  FileText,
  Github,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import { CaseStudy } from '../data/portfolioData';

interface QuietPagerDetailsModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onOpenCaseStudy: (study: CaseStudy) => void;
  onOpenPrd: (study: CaseStudy) => void;
}

export function QuietPagerDetailsModal({
  study,
  onClose,
  onOpenCaseStudy,
  onOpenPrd,
}: QuietPagerDetailsModalProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (!study) {
      setIsFullscreen(false);
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (isFullscreen) {
          setIsFullscreen(false);
        } else {
          onClose();
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [study, isFullscreen, onClose]);

  if (!study || !study.screenWalkthrough) return null;

  const screens = study.screenWalkthrough;

  const jumpToScreen = (id: string) => {
    const el = document.getElementById(`qp-walkthrough-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="qp-details-window-title"
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0C]/75 backdrop-blur-xs transition-all duration-200 ${
        isFullscreen ? 'p-0' : 'p-2 sm:p-6'
      }`}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`flex flex-col bg-[#FAF9F6] border-[2px] border-[#0B0B0C] overflow-hidden transition-all duration-200 ${
          isFullscreen
            ? 'w-screen h-screen max-w-none max-h-none rounded-none border-0 shadow-none'
            : 'w-[95vw] sm:w-[82vw] md:w-[74vw] lg:w-[68vw] max-w-[1060px] h-[86vh] sm:h-[74vh] min-h-[500px] rounded-[6px] shadow-[6px_6px_0px_0px_#0B0B0C]'
        }`}
      >
        {/* Top OS-Style Window Title Bar with Expand/Restore + Close Controls */}
        <div className="shrink-0 bg-[#0B0B0C] text-[#FAF9F6] px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3 border-b-[1.5px] border-[#0B0B0C]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#FFE600]">
              <span>01. Quiet Pager</span>
              <span aria-hidden="true">·</span>
              <span>9-Screen Flow &amp; PRD Walkthrough</span>
            </div>
            <h2
              id="qp-details-window-title"
              className="mt-0.5 font-display text-base sm:text-xl font-extrabold tracking-tight text-white truncate"
            >
              Quiet Pager — Screen-by-Screen Guide (s01 → s09)
            </h2>
          </div>

          {/* Window Controls: Expand / Restore + Close */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsFullscreen((prev) => !prev)}
              aria-label={isFullscreen ? 'Restore window size' : 'Expand window to full screen'}
              title={isFullscreen ? 'Restore window size' : 'Expand to full screen'}
              className="brutal-interactive inline-flex items-center justify-center gap-1.5 h-9 px-2.5 sm:px-3 bg-white text-[#0B0B0C] hover:bg-[#FFE600] text-xs font-bold cursor-pointer"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">Restore</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">Expand</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Quiet Pager details window"
              title="Close window"
              className="brutal-interactive inline-flex items-center justify-center w-9 h-9 bg-[#FFE600] text-[#0B0B0C] hover:bg-[#D92D20] hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Window Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-7 space-y-7">
          {/* Unified Toolbar: Concept Framing, Screen Jumpers & All Project Buttons */}
          <div className="bg-white border-[1.5px] border-[#0B0B0C] rounded-[4px] p-4 sm:p-5 shadow-[3px_3px_0px_0px_#0B0B0C] space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-[#0B0B0C]/15">
              <div className="space-y-1 max-w-2xl">
                <span className="font-mono text-[11px] font-bold text-[#0F294A] block">
                  Unified Walkthrough &amp; PRD Alignment
                </span>
                <p className="text-xs sm:text-sm text-[#27272A] leading-relaxed">
                  Walk through all 9 prototype screens in exact order—from the 2:14 AM notification storm to calm collapse, reasoning, safety mute, resolution feedback, settings, and 1-tap split.
                </p>
              </div>

              {/* All Key Project Buttons Inside One Window */}
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {study.demoUrl && (
                  <a
                    href={study.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brutal-interactive inline-flex items-center gap-1.5 bg-[#FFE600] text-[#0B0B0C] hover:bg-[#FFB703] px-3 py-2 text-xs font-extrabold min-h-[38px]"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                )}

                {study.prdUrl && (
                  <a
                    href={study.prdUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brutal-interactive inline-flex items-center gap-1.5 bg-[#0F294A] text-[#FAF9F6] hover:bg-[#173D6E] px-3 py-2 text-xs font-bold min-h-[38px]"
                  >
                    <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>PRD (.docx)</span>
                  </a>
                )}

                {study.caseStudyUrl && (
                  <a
                    href={study.caseStudyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brutal-interactive inline-flex items-center gap-1.5 bg-white text-[#0B0B0C] hover:bg-[#FFE600] px-3 py-2 text-xs font-bold min-h-[38px]"
                  >
                    <span>Case Study (.md)</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}

                {study.githubUrl && (
                  <a
                    href={study.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brutal-interactive inline-flex items-center gap-1.5 bg-white text-[#0B0B0C] hover:bg-[#FFE600] px-3 py-2 text-xs font-bold min-h-[38px]"
                  >
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>

            {/* Quick Screen Jumper Chips (s01 - s09) */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-mono text-[11px] font-semibold text-[#52525B] mr-1">
                Jump to screen:
              </span>
              {screens.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpToScreen(item.id)}
                  className="px-2 py-1 text-[11px] font-mono font-bold bg-[#FAF9F6] hover:bg-[#FFE600] text-[#0B0B0C] border border-[#0B0B0C]/40 rounded-[2px] cursor-pointer transition-colors"
                >
                  0{idx + 1} · {item.id.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Concept Note */}
          <div className="bg-[#FFFBEB] border-[1.5px] border-[#0B0B0C] rounded-[3px] px-4 py-2.5 text-xs font-medium text-[#27272A]">
            Note: Illustrative sample scenario (47 alerts across 5 services) built as a learning concept—not shipped production telemetry.
          </div>

          {/* 9 Vertically Stacked Alternating Zigzag Screen Sections */}
          <div className="space-y-6 sm:space-y-8">
            {screens.map((screen, index) => {
              const isOdd = index % 2 === 0; // index 0 = 1st screen -> image on LEFT, text on RIGHT; index 1 = 2nd screen -> text on LEFT, image on RIGHT
              return (
                <section
                  key={screen.id}
                  id={`qp-walkthrough-${screen.id}`}
                  className="bg-white border-[1.5px] border-[#0B0B0C] rounded-[4px] p-4 sm:p-6 shadow-[3px_3px_0px_0px_#0B0B0C]"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-8 items-center">
                    {/* Screenshot Frame */}
                    <div
                      className={`md:col-span-5 flex justify-center ${
                        isOdd ? 'md:order-1' : 'md:order-2'
                      }`}
                    >
                      <div className="w-full max-w-[225px] sm:max-w-[245px] bg-[#F3EFE8] border-[1.5px] border-[#0B0B0C] rounded-[18px] p-2 shadow-[4px_4px_0px_0px_#0B0B0C]">
                        <img
                          src={screen.imageUrl}
                          alt={screen.imageAlt}
                          loading={index === 0 ? 'eager' : 'lazy'}
                          className="w-full h-auto rounded-[12px] border border-[#0B0B0C]/15 block"
                        />
                      </div>
                    </div>

                    {/* Plain-Language + PRD Explanation */}
                    <div
                      className={`md:col-span-7 space-y-3.5 ${
                        isOdd ? 'md:order-2' : 'md:order-1'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-block bg-[#FFE600] text-[#0B0B0C] border-[1.5px] border-[#0B0B0C] rounded-[2px] px-2.5 py-0.5 font-mono text-xs font-extrabold">
                          {screen.step}
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-[#0F294A]">
                          {screen.jargonTag}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#0B0B0C]">
                          {screen.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-semibold text-[#52525B] mt-0.5">
                          {screen.subtitle}
                        </p>
                      </div>

                      <div className="space-y-2 text-sm sm:text-[15px] leading-[1.65] text-[#27272A]">
                        <p>{screen.whatHappens}</p>
                      </div>

                      <div className="bg-[#F4F6FA] border-[1.5px] border-[#0B0B0C] rounded-[3px] p-3 sm:p-3.5">
                        <span className="font-mono text-[11px] font-bold text-[#0F294A] block mb-1">
                          Why This Matters (PRD Alignment)
                        </span>
                        <p className="text-xs sm:text-[13px] font-medium text-[#0B0B0C] leading-relaxed">
                          {screen.prdConnection}
                        </p>
                      </div>
                    </div>
                  </div>
                </section>
              );
            })}
          </div>

          {/* Unified Window Footer */}
          <div className="pt-4 border-t-[1.5px] border-[#0B0B0C]/15 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenPrd(study)}
                className="brutal-interactive inline-flex items-center gap-1.5 bg-white text-[#0F294A] hover:bg-[#FFE600] hover:text-[#0B0B0C] px-3.5 py-2 text-xs sm:text-sm font-bold min-h-[42px] cursor-pointer"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>View 13-Section PRD Digest</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenCaseStudy(study)}
                className="brutal-interactive inline-flex items-center gap-1.5 bg-white text-[#0B0B0C] hover:bg-[#FFE600] px-3.5 py-2 text-xs sm:text-sm font-bold min-h-[42px] cursor-pointer"
              >
                <span>Open Honest Case Study</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="brutal-interactive bg-[#0B0B0C] text-[#FAF9F6] hover:bg-[#FFE600] hover:text-[#0B0B0C] px-5 py-2 text-xs sm:text-sm font-bold min-h-[42px] cursor-pointer ml-auto"
            >
              Close Walkthrough
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
