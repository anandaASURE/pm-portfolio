import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
  Github,
  Layers,
} from 'lucide-react';
import { CaseStudy } from '../data/portfolioData';
import { CardTintTone, getCardTintClass, THEME_CLASSES } from '../theme/cardTheme';
import { BrutalistProjectIllustration } from './BrutalistIllustrations';
import { BackdropMotif, EditorialCardBackdrop } from './EditorialCardBackdrop';

interface CaseStudyCardProps {
  study: CaseStudy;
  featured?: boolean;
  isExpanded?: boolean;
  isHighlighted?: boolean;
  onToggleExpand?: (studyId: string) => void;
  onOpen: (study: CaseStudy, initialSheetId?: string) => void;
  onOpenPrd?: (study: CaseStudy) => void;
  onOpenWalkthrough?: (study: CaseStudy) => void;
}

const ACCENT_HEADER_CLASSES: Record<CaseStudy['accentTheme'], string> = {
  yellow: 'bg-[#FFE600] text-[#0B0B0C]',
  navy: 'bg-[#0F294A] text-[#FAF9F6]',
  red: 'bg-[#D92D20] text-[#FAF9F6]',
  ink: 'bg-[#0B0B0C] text-[#FAF9F6]',
};

export function CaseStudyCard({
  study,
  isExpanded = false,
  isHighlighted = false,
  onToggleExpand,
  onOpen,
  onOpenPrd,
  onOpenWalkthrough,
}: CaseStudyCardProps) {
  const headerClass = ACCENT_HEADER_CLASSES[study.accentTheme];
  const isTechnical = study.category === 'systems';
  const hasWalkthroughWindow = Boolean(study.screenWalkthrough && onOpenWalkthrough);
  const hasInlineDetails = Boolean(!hasWalkthroughWindow && (study.detailedOverview || study.resumeBullets));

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
    <article
      id={`project-${study.id}`}
      className={`group/card relative h-full brutal-box ${getCardTintClass(
        cardTone
      )} ${THEME_CLASSES.cardTransition} flex flex-col justify-between overflow-hidden transition-shadow duration-300 ${
        isHighlighted ? 'ring-4 ring-[#FFE600] ring-offset-2 ring-offset-[#FAF9F6]' : ''
      }`}
    >
      <div>
        {/* Colored Brutalist Pocket Header */}
        <div className={`${headerClass} px-5 py-4 border-b-[1.5px] border-[#0B0B0C]`}>
          <div className="flex items-center justify-between gap-3 text-xs font-medium">
            <span className="font-mono font-semibold">
              {study.index}. {study.categoryLabel}
            </span>
            <span className="font-mono opacity-90">{study.statusLabel}</span>
          </div>

          <h3 className="mt-2.5 font-display text-xl sm:text-2xl font-extrabold tracking-tight leading-[1.15] [text-wrap:balance]">
            {study.title}
          </h3>
        </div>

        {/* Neo-Brutalist Graphic Illustration */}
        <button
          type="button"
          onClick={() => (isTechnical ? onToggleExpand?.(study.id) : onOpen(study))}
          aria-label={
            isTechnical
              ? `Toggle resume details for ${study.title}`
              : `Open case study for ${study.title}`
          }
          className="w-full block border-b-[1.5px] border-[#0B0B0C] bg-[#F3EFE6] cursor-pointer text-left group overflow-hidden"
        >
          <div className="transition-transform duration-300 ease-out group-hover:scale-[1.015]">
            <BrutalistProjectIllustration projectId={study.id} />
          </div>
        </button>

        {/* PM Projects: Stacked Artifact Tabs | Technical Projects: Clean Tech Stack Line */}
        {!isTechnical ? (
          <div className="bg-[#FAF9F6] border-b-[1.5px] border-[#0B0B0C] divide-y-[1.5px] divide-[#0B0B0C]/15">
            {study.sheets.map((sheet) => (
              <button
                key={sheet.id}
                type="button"
                onClick={() => {
                  if (sheet.id === 'prd' && study.prdSummary && onOpenPrd) {
                    onOpenPrd(study);
                  } else {
                    onOpen(study, sheet.id);
                  }
                }}
                className="w-full text-left px-4 sm:px-5 py-3 sm:py-2.5 flex items-center justify-between gap-3 hover:bg-[#FFE600]/35 transition-colors cursor-pointer group min-h-[48px] sm:min-h-[42px]"
              >
                <div className="min-w-0 flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-0">
                  <span className="font-mono text-xs font-semibold text-[#0B0B0C] shrink-0">
                    {sheet.label}
                  </span>
                  <span className="hidden sm:inline mx-2 text-[#52525B]" aria-hidden="true">
                    /
                  </span>
                  <span className="text-xs text-[#52525B] truncate">{sheet.subtitle}</span>
                </div>
                <span className="text-xs font-semibold text-[#0B0B0C] whitespace-nowrap shrink-0 inline-flex items-center gap-1 opacity-80 group-hover:opacity-100">
                  Inspect
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="bg-[#FAF9F6] border-b-[1.5px] border-[#0B0B0C] px-4 sm:px-5 py-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
            <span className="font-mono font-bold text-[#0F294A]">Stack:</span>
            <span className="font-mono text-[#27272A]">
              {(study.techStack || []).join(' · ')}
            </span>
          </div>
        )}

        {/* Summary, Workflow & Outcome */}
        <div className="relative p-4 sm:p-6 space-y-4 overflow-hidden">
          <EditorialCardBackdrop tone={cardTone} motif={cardMotif} subtle />
          <p className="relative z-10 text-sm sm:text-[15px] leading-[1.6] text-[#27272A]">
            {study.summary}
          </p>

          {/* Compact Step-by-Step Workflow Line */}
          <div className="relative z-10 pt-2 border-t border-[#0B0B0C]/15 text-xs">
            <span className="font-mono font-semibold text-[#0F294A] block mb-1">
              Workflow
            </span>
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[#0B0B0C] font-medium">
              {study.workflowSteps.map((step, idx) => (
                <span key={step} className="inline-flex items-center gap-1.5">
                  <span>{step}</span>
                  {idx < study.workflowSteps.length - 1 && (
                    <ArrowRight className="w-3 h-3 text-[#52525B] shrink-0" aria-hidden="true" />
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Highlighted Provided Outcome */}
          <div className="relative z-10 bg-white/85 border-[1.5px] border-[#0B0B0C] rounded-[3px] p-3">
            <span className="font-mono text-[11px] font-bold text-[#0F294A] block">
              {study.outcomeLabel}
            </span>
            <p className="text-xs sm:text-[13px] font-semibold text-[#0B0B0C] mt-0.5 leading-snug">
              {study.outcomeStatement}
            </p>
          </div>

          {/* Expandable Full Overview Dropdown (only when no walkthrough window is used) */}
          {!hasWalkthroughWindow && study.detailedOverview && isExpanded && (
            <div className="relative z-10 bg-[#FAF9F6] border-[1.5px] border-[#0B0B0C] rounded-[3px] p-4 sm:p-5 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#0B0B0C]/15">
                <span className="font-mono text-xs font-bold text-[#0B0B0C]">
                  Full Project Overview, Artifacts &amp; PM Breakdown
                </span>
                <span className="font-mono text-[11px] text-[#52525B]">{study.timeframe}</span>
              </div>

              {/* Exact Artifacts Built */}
              <div className="space-y-2">
                <h4 className="font-mono text-[11px] font-bold text-[#0F294A]">
                  1. Exact Artifacts Built
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm leading-relaxed text-[#27272A]">
                  {study.detailedOverview.artifacts.map((artifact) => (
                    <li key={artifact} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 w-1.5 h-1.5 bg-[#0F294A] rounded-[1px] shrink-0"
                      />
                      <span>{artifact}</span>
                    </li>
                  ))}
                </ul>

                {(study.demoUrl || study.caseStudyUrl || study.prdUrl || study.githubUrl) && (
                  <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold">
                    {study.demoUrl && (
                      <a
                        href={study.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#0F294A] underline decoration-[#0F294A]/40 underline-offset-4 hover:text-[#0B0B0C] hover:decoration-[#0B0B0C]"
                      >
                        <span>Open Live Prototype</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {study.caseStudyUrl && (
                      <a
                        href={study.caseStudyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#0F294A] underline decoration-[#0F294A]/40 underline-offset-4 hover:text-[#0B0B0C] hover:decoration-[#0B0B0C]"
                      >
                        <span>Case Study (docs/case-study.md)</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {study.prdUrl && (
                      <a
                        href={study.prdUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#0F294A] underline decoration-[#0F294A]/45 underline-offset-4 hover:text-[#0B0B0C]"
                      >
                        <span>Quiet-Pager-PRD (.docx)</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* Narrative Overview */}
              <div className="space-y-2.5 pt-3 border-t border-[#0B0B0C]/15">
                <h4 className="font-mono text-[11px] font-bold text-[#0F294A]">
                  2. Project Overview
                </h4>
                <div className="space-y-2.5 text-xs sm:text-sm leading-relaxed text-[#27272A]">
                  {study.detailedOverview.narrative.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </div>

              {/* Core PM Skills Demonstrated */}
              <div className="space-y-2 pt-3 border-t border-[#0B0B0C]/15">
                <h4 className="font-mono text-[11px] font-bold text-[#0F294A]">
                  3. Core PM Skills Demonstrated
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs sm:text-[13px] leading-relaxed text-[#27272A]">
                  {study.detailedOverview.coreSkillsDemonstrated.map((skillItem) => (
                    <li key={skillItem} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 w-1.5 h-1.5 bg-[#D92D20] rounded-[1px] shrink-0"
                      />
                      <span>{skillItem}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* PM & AI Trust Keyword Groups */}
              <div className="space-y-3 pt-3 border-t border-[#0B0B0C]/15">
                <h4 className="font-mono text-[11px] font-bold text-[#0F294A]">
                  4. Product, AI Trust &amp; B2B SaaS Keywords
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {study.detailedOverview.keywordGroups.map((group) => (
                    <div
                      key={group.label}
                      className="bg-white border-[1.5px] border-[#0B0B0C]/30 rounded-[3px] p-3 space-y-2"
                    >
                      <span className="font-mono text-[11px] font-bold text-[#0B0B0C] block">
                        {group.label}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {group.keywords.map((kw) => (
                          <span
                            key={kw}
                            className="inline-block bg-[#FAF9F6] border border-[#0B0B0C]/45 rounded-[2px] px-2 py-0.5 text-[11px] font-semibold text-[#0B0B0C]"
                          >
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {study.detailedOverview.conceptNote && (
                <div className="bg-[#FFFBEB] border-[1.5px] border-[#0B0B0C] rounded-[3px] px-3.5 py-2.5 text-xs text-[#27272A] leading-relaxed">
                  {study.detailedOverview.conceptNote}
                </div>
              )}
            </div>
          )}

          {/* Expandable Resume Details Dropdown for Technical Projects */}
          {isTechnical && isExpanded && study.resumeBullets && (
            <div className="relative z-10 bg-[#FAF9F6] border-[1.5px] border-[#0B0B0C] rounded-[3px] p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#0B0B0C]/15">
                <span className="font-mono text-xs font-bold text-[#0B0B0C]">
                  Resume Project Details
                </span>
                <span className="font-mono text-[11px] text-[#52525B]">{study.timeframe}</span>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm leading-relaxed text-[#27272A]">
                {study.resumeBullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 w-1.5 h-1.5 bg-[#0B0B0C] rounded-[1px] shrink-0"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Card Footer Action Row */}
      <div className="px-4 sm:px-6 pb-5 pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-xs text-[#52525B] flex flex-wrap items-center gap-x-1.5 gap-y-1">
          {study.prdUrl || study.caseStudyUrl ? (
            <>
              {study.prdUrl && (
                <a
                  href={study.prdUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0F294A] underline decoration-[#0F294A]/45 underline-offset-3 hover:text-[#0B0B0C]"
                >
                  6-Page PRD (.docx)
                </a>
              )}
              {study.prdUrl && study.caseStudyUrl && <span aria-hidden="true">·</span>}
              {study.caseStudyUrl && (
                <a
                  href={study.caseStudyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0F294A] underline decoration-[#0F294A]/45 underline-offset-3 hover:text-[#0B0B0C]"
                >
                  Case Study (.md)
                </a>
              )}
              <span aria-hidden="true">·</span>
              <span>9-Screen Prototype &amp; 10 PNGs</span>
            </>
          ) : (
            <span>{study.deliverables.join(' · ')}</span>
          )}
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full sm:w-auto sm:ml-auto">
          {hasWalkthroughWindow ? (
            <button
              type="button"
              onClick={() => onOpenWalkthrough?.(study)}
              aria-haspopup="dialog"
              className="brutal-interactive inline-flex items-center justify-center gap-1.5 bg-white text-[#0B0B0C] hover:bg-[#FFE600] px-3.5 py-2.5 sm:py-2 text-xs sm:text-sm font-bold min-h-[44px] sm:min-h-[40px] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Details</span>
            </button>
          ) : (
            hasInlineDetails && (
              <button
                type="button"
                onClick={() => onToggleExpand?.(study.id)}
                aria-expanded={isExpanded}
                className="brutal-interactive inline-flex items-center justify-center gap-1.5 bg-white text-[#0B0B0C] hover:bg-[#FAF9F6] px-3.5 py-2.5 sm:py-2 text-xs sm:text-sm font-bold min-h-[44px] sm:min-h-[40px] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{isExpanded ? 'Hide Details' : 'Details'}</span>
                {isExpanded ? (
                  <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
              </button>
            )
          )}

          {study.prdUrl && (
            <a
              href={study.prdUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-interactive inline-flex items-center justify-center gap-1.5 bg-white text-[#0F294A] hover:bg-[#FFE600] hover:text-[#0B0B0C] px-3.5 py-2.5 sm:py-2 text-xs sm:text-sm font-bold min-h-[44px] sm:min-h-[40px] whitespace-nowrap shrink-0"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>PRD</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          )}

          {study.demoUrl && (
            <a
              href={study.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-interactive inline-flex items-center justify-center gap-1.5 bg-[#FFE600] text-[#0B0B0C] hover:bg-[#FFB703] px-3.5 py-2.5 sm:py-2 text-xs sm:text-sm font-extrabold min-h-[44px] sm:min-h-[40px] whitespace-nowrap shrink-0"
            >
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          )}

          {study.githubUrl && (
            <a
              href={study.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-interactive inline-flex items-center justify-center gap-1.5 bg-white text-[#0B0B0C] hover:bg-[#FFE600] px-3.5 py-2.5 sm:py-2 text-xs sm:text-sm font-bold min-h-[44px] sm:min-h-[40px] whitespace-nowrap shrink-0"
            >
              <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          )}

          {!isTechnical && (
            <button
              type="button"
              onClick={() => onOpen(study)}
              className="col-span-2 sm:col-span-1 brutal-interactive inline-flex items-center justify-center gap-1.5 bg-[#0B0B0C] text-[#FAF9F6] hover:bg-[#FFE600] hover:text-[#0B0B0C] px-4 py-2.5 sm:py-2 text-xs sm:text-sm font-bold min-h-[44px] sm:min-h-[40px] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Read Case Study</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
