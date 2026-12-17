import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, ExternalLink, FileText, Github, X } from 'lucide-react';
import { CaseStudy } from '../data/portfolioData';
import { BrutalistProjectIllustration } from './BrutalistIllustrations';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  initialSheetId?: string;
  onClose: () => void;
  onOpenPrd?: (study: CaseStudy) => void;
  onOpenWalkthrough?: (study: CaseStudy) => void;
}

export function CaseStudyModal({
  study,
  initialSheetId,
  onClose,
  onOpenPrd,
  onOpenWalkthrough,
}: CaseStudyModalProps) {
  const [activeSheetId, setActiveSheetId] = useState<string>('');

  useEffect(() => {
    if (study) {
      setActiveSheetId(initialSheetId || study.sheets[0]?.id || '');
    }
  }, [study, initialSheetId]);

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

  if (!study) return null;

  const activeSheet =
    study.sheets.find((sheet) => sheet.id === activeSheetId) || study.sheets[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-[#0B0B0C]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[920px] max-h-[92vh] sm:max-h-[90vh] overflow-y-auto bg-[#FAF9F6] border-t-[2px] sm:border-[2px] border-[#0B0B0C] rounded-t-[10px] sm:rounded-[4px] shadow-[0_-4px_0_0_#0B0B0C] sm:shadow-[6px_6px_0px_0px_#0B0B0C]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Top Header */}
        <div className="sticky top-0 z-10 bg-[#0B0B0C] text-[#FAF9F6] px-5 sm:px-7 py-4 flex items-start justify-between gap-4 border-b-[1.5px] border-[#0B0B0C]">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#FFE600]">
              <span>
                {study.index}. {study.categoryLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span>{study.timeframe}</span>
              <span aria-hidden="true">·</span>
              <span>{study.statusLabel}</span>
            </div>
            <h2
              id="case-study-modal-title"
              className="mt-1 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white [text-wrap:balance]"
            >
              {study.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study details"
            className="brutal-interactive inline-flex items-center justify-center w-10 h-10 bg-[#FFE600] text-[#0B0B0C] shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-8 space-y-8">
          {/* Concept Disclaimer & Direct Resource Strip (when present) */}
          {study.caseStudyNarrative && (
            <div className="bg-[#FFFBEB] border-[1.5px] border-[#0B0B0C] rounded-[4px] p-4 space-y-2.5">
              <p className="text-xs sm:text-sm font-semibold text-[#0B0B0C]">
                {study.caseStudyNarrative.disclaimer}
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-semibold text-[#0F294A]">
                {study.demoUrl && (
                  <a
                    href={study.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[#0F294A]/45 underline-offset-3 hover:text-[#0B0B0C]"
                  >
                    Live demo
                  </a>
                )}
                {study.prdUrl && (
                  <>
                    <span aria-hidden="true" className="text-[#52525B]">|</span>
                    <a
                      href={study.prdUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#0F294A]/45 underline-offset-3 hover:text-[#0B0B0C]"
                    >
                      PRD (.docx)
                    </a>
                  </>
                )}
                {study.caseStudyUrl && (
                  <>
                    <span aria-hidden="true" className="text-[#52525B]">|</span>
                    <a
                      href={study.caseStudyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#0F294A]/45 underline-offset-3 hover:text-[#0B0B0C]"
                    >
                      Case study (.md)
                    </a>
                  </>
                )}
                {study.githubUrl && (
                  <>
                    <span aria-hidden="true" className="text-[#52525B]">|</span>
                    <a
                      href={study.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-[#0F294A]/45 underline-offset-3 hover:text-[#0B0B0C]"
                    >
                      GitHub Repo
                    </a>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Role & Outcome Context Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6 border-b-[1.5px] border-[#0B0B0C]/15">
            <div>
              <span className="text-xs font-semibold text-[#52525B] block">Role</span>
              <span className="text-sm font-bold text-[#0B0B0C] mt-0.5 block">{study.role}</span>
            </div>
            <div>
              <span className="text-xs font-semibold text-[#52525B] block">{study.outcomeLabel}</span>
              <span className="text-sm font-bold text-[#0B0B0C] mt-0.5 block">
                {study.outcomeStatement}
              </span>
            </div>
            <div>
              <span className="text-xs font-semibold text-[#52525B] block">Deliverables</span>
              <span className="text-sm font-bold text-[#0F294A] mt-0.5 block">
                {study.deliverables.join(' · ')}
              </span>
            </div>
          </div>

          {/* Brutalist Workflow Schematic + Sequence */}
          <div className="bg-white border-[1.5px] border-[#0B0B0C] rounded-[4px] overflow-hidden">
            <div className="bg-[#FAF9F6] border-b-[1.5px] border-[#0B0B0C] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold text-[#0B0B0C]">
                Architecture &amp; Execution Workflow
              </span>
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#0B0B0C]">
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
            <div className="bg-[#F3EFE6]">
              <BrutalistProjectIllustration projectId={study.id} />
            </div>
          </div>

          {/* Interactive Artifact Sheet Switcher */}
          <div className="bg-white border-[1.5px] border-[#0B0B0C] rounded-[4px] overflow-hidden">
            <div className="bg-[#FAF9F6] border-b-[1.5px] border-[#0B0B0C] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <span className="text-xs font-bold text-[#0B0B0C]">Artifact Preview</span>
              <div
                className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 flex-nowrap sm:flex-wrap"
                role="tablist"
              >
                {study.sheets.map((sheet) => {
                  const isActive = sheet.id === activeSheet?.id;
                  return (
                    <button
                      key={sheet.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveSheetId(sheet.id)}
                      className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-[3px] border-[1.5px] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                        isActive
                          ? 'bg-[#FFE600] text-[#0B0B0C] border-[#0B0B0C]'
                          : 'bg-white text-[#52525B] border-[#0B0B0C]/25 hover:border-[#0B0B0C] hover:text-[#0B0B0C]'
                      }`}
                    >
                      {sheet.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {activeSheet && (
              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-6">
                <div className="space-y-3">
                  <h3 className="font-display text-lg font-bold text-[#0B0B0C]">
                    {activeSheet.subtitle}
                  </h3>
                  <ul className="space-y-2 text-sm text-[#27272A]">
                    {activeSheet.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 w-2 h-2 rounded-[1px] bg-[#0B0B0C] shrink-0"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {activeSheet.metricValue && (
                  <div className="bg-[#FAF9F6] border-[1.5px] border-[#0B0B0C] rounded-[3px] px-4 py-3 shrink-0 sm:min-w-[180px]">
                    <span className="text-[11px] font-semibold text-[#52525B] block">
                      {activeSheet.metricLabel}
                    </span>
                    <span className="font-mono text-sm font-bold text-[#0F294A] mt-0.5 block">
                      {activeSheet.metricValue}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Why I Picked This & How I Learned About the Problem (when present) */}
          {study.caseStudyNarrative && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="bg-white border-[1.5px] border-[#0B0B0C] rounded-[4px] p-5 space-y-2.5">
                <h3 className="font-display text-lg font-extrabold text-[#0B0B0C]">
                  Why I picked this
                </h3>
                <p className="text-sm sm:text-[15px] leading-[1.65] text-[#27272A]">
                  {study.caseStudyNarrative.whyIPickedThis}
                </p>
              </section>

              <section className="bg-white border-[1.5px] border-[#0B0B0C] rounded-[4px] p-5 space-y-2.5">
                <h3 className="font-display text-lg font-extrabold text-[#0B0B0C]">
                  How I learned about the problem
                </h3>
                <ul className="space-y-1.5 text-sm leading-[1.55] text-[#27272A]">
                  {study.caseStudyNarrative.howILearnedPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 bg-[#0F294A] rounded-[1px] shrink-0"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs font-semibold text-[#0F294A] pt-1">
                  {study.caseStudyNarrative.howILearnedCaveat}
                </p>
              </section>
            </div>
          )}

          {/* Problem & Product Approach */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="space-y-2.5">
              <h3 className="font-display text-lg font-extrabold text-[#0B0B0C]">
                {study.caseStudyNarrative ? '01. The problem' : '01. Problem Context'}
              </h3>
              <p className="text-sm sm:text-[15px] leading-[1.65] text-[#27272A]">
                {study.problemStatement}
              </p>
            </section>

            <section className="space-y-2.5">
              <h3 className="font-display text-lg font-extrabold text-[#0B0B0C]">
                {study.caseStudyNarrative ? '02. The idea' : '02. Structured Approach'}
              </h3>
              <ul className="space-y-2 text-sm sm:text-[15px] leading-[1.6] text-[#27272A]">
                {study.approachPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 bg-[#D92D20] rounded-[1px] shrink-0"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Key Trade-Offs & Decisions */}
          <section className="bg-white border-[1.5px] border-[#0B0B0C] rounded-[4px] p-5 sm:p-6 space-y-3">
            <h3 className="font-display text-lg font-extrabold text-[#0B0B0C]">
              {study.caseStudyNarrative
                ? '03. Decisions I made'
                : '03. Key Trade-Offs & Product Decisions'}
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-[15px] leading-[1.6] text-[#27272A]">
              {study.tradeoffsAndDecisions.map((decision) => (
                <li key={decision} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 bg-[#0F294A] rounded-[1px] shrink-0"
                  />
                  <span>{decision}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Success Metrics: Separate Cards on Mobile, Table on Tablet/Desktop */}
          <section className="space-y-3">
            <h3 className="font-display text-lg font-extrabold text-[#0B0B0C]">
              {study.caseStudyNarrative
                ? "04. How I'd measure it"
                : '04. Success Metrics & Validation Gates'}
            </h3>

            {/* Mobile Stacked Metric Cards */}
            <div className="sm:hidden space-y-2.5">
              {study.successMetrics.map((metric) => (
                <div
                  key={metric.name}
                  className="bg-white border-[1.5px] border-[#0B0B0C] rounded-[4px] p-3.5 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#0B0B0C]">{metric.name}</span>
                    <span className="font-mono text-xs font-semibold text-[#0F294A] tabular-nums">
                      {metric.target}
                    </span>
                  </div>
                  <p className="text-xs text-[#27272A] leading-relaxed">{metric.rationale}</p>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden sm:block bg-white border-[1.5px] border-[#0B0B0C] rounded-[4px] overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead>
                  <tr className="bg-[#FAF9F6] border-b-[1.5px] border-[#0B0B0C] text-xs font-bold text-[#0B0B0C]">
                    <th className="py-3 px-4">Metric</th>
                    <th className="py-3 px-4">Target / Gate</th>
                    <th className="py-3 px-4">Decision Rationale</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0B0B0C]/15 text-sm">
                  {study.successMetrics.map((metric) => (
                    <tr key={metric.name}>
                      <td className="py-3 px-4 font-semibold text-[#0B0B0C] whitespace-nowrap">
                        {metric.name}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs font-semibold text-[#0F294A] tabular-nums whitespace-nowrap">
                        {metric.target}
                      </td>
                      <td className="py-3 px-4 text-[#27272A]">{metric.rationale}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {study.detailedOverview?.conceptNote && !study.caseStudyNarrative && (
              <div className="bg-[#FFFBEB] border-[1.5px] border-[#0B0B0C] rounded-[3px] px-4 py-3 text-xs text-[#27272A] leading-relaxed">
                {study.detailedOverview.conceptNote}
              </div>
            )}
          </section>

          {/* What I'm Unsure About, What I'd Do Next & What I Learned So Far */}
          {study.caseStudyNarrative && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <section className="bg-white border-[1.5px] border-[#0B0B0C] rounded-[4px] p-5 space-y-2.5">
                  <h3 className="font-display text-base sm:text-lg font-extrabold text-[#0B0B0C]">
                    What I&apos;m unsure about
                  </h3>
                  <ul className="space-y-2 text-sm leading-[1.6] text-[#27272A]">
                    {study.caseStudyNarrative.unsurePoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 bg-[#D92D20] rounded-[1px] shrink-0"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="bg-white border-[1.5px] border-[#0B0B0C] rounded-[4px] p-5 space-y-2.5">
                  <h3 className="font-display text-base sm:text-lg font-extrabold text-[#0B0B0C]">
                    What I&apos;d do next
                  </h3>
                  <ul className="space-y-2 text-sm leading-[1.6] text-[#27272A]">
                    {study.caseStudyNarrative.nextSteps.map((step) => (
                      <li key={step} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 bg-[#0F294A] rounded-[1px] shrink-0"
                        />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <section className="bg-[#FAF9F6] border-[1.5px] border-[#0B0B0C] rounded-[4px] p-5 space-y-2">
                <h3 className="font-display text-base sm:text-lg font-extrabold text-[#0B0B0C]">
                  What I learned so far
                </h3>
                <p className="text-sm sm:text-[15px] leading-[1.65] text-[#27272A]">
                  {study.caseStudyNarrative.learnedSoFar}
                </p>
                <p className="text-xs text-[#52525B] pt-1">
                  {study.caseStudyNarrative.footerCredit}
                </p>
              </section>
            </div>
          )}

          {/* Exact Built Artifacts & PM Keyword Matrix (when present) */}
          {study.detailedOverview && (
            <section className="bg-white border-[1.5px] border-[#0B0B0C] rounded-[4px] p-5 sm:p-6 space-y-5">
              <div className="space-y-2.5">
                <h3 className="font-display text-lg font-extrabold text-[#0B0B0C]">
                  05. Exact Artifacts &amp; PM Capabilities Demonstrated
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-[#27272A] leading-relaxed">
                  {study.detailedOverview.artifacts.map((artifact) => (
                    <li key={artifact} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 bg-[#0F294A] rounded-[1px] shrink-0"
                      />
                      <span>{artifact}</span>
                    </li>
                  ))}
                </ul>

                {(study.caseStudyUrl || study.prdUrl) && (
                  <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold">
                    {study.caseStudyUrl && (
                      <a
                        href={study.caseStudyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#0F294A] underline decoration-[#0F294A]/40 underline-offset-4 hover:text-[#0B0B0C]"
                      >
                        <span>Open docs/case-study.md</span>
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
                        <span>Open Quiet-Pager-PRD (.docx)</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#0B0B0C]/15">
                {study.detailedOverview.keywordGroups.map((group) => (
                  <div
                    key={group.label}
                    className="bg-[#FAF9F6] border-[1.5px] border-[#0B0B0C]/35 rounded-[3px] p-3 space-y-2"
                  >
                    <span className="font-mono text-[11px] font-bold text-[#0F294A] block">
                      {group.label}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {group.keywords.map((kw) => (
                        <span
                          key={kw}
                          className="inline-block bg-white border border-[#0B0B0C]/45 rounded-[2px] px-2 py-0.5 text-[11px] font-semibold text-[#0B0B0C]"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Modal Footer Actions */}
          <div className="pt-4 border-t-[1.5px] border-[#0B0B0C]/15 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {study.demoUrl && (
                <a
                  href={study.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-interactive inline-flex items-center gap-2 bg-[#FFE600] text-[#0B0B0C] hover:bg-[#FFB703] px-4 py-2.5 text-sm font-extrabold min-h-[44px]"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>Live Interactive Prototype</span>
                </a>
              )}

              {study.githubUrl ? (
                <a
                  href={study.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-interactive inline-flex items-center gap-2 bg-white text-[#0B0B0C] hover:bg-[#FAF9F6] px-4 py-2.5 text-sm font-bold min-h-[44px]"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>Inspect Repository on GitHub</span>
                </a>
              ) : (
                !study.demoUrl && (
                  <span className="text-xs font-medium text-[#52525B]">
                    Product artifact summary available for walkthrough during interviews.
                  </span>
                )
              )}

              {study.caseStudyUrl && (
                <a
                  href={study.caseStudyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-interactive inline-flex items-center gap-2 bg-white text-[#0B0B0C] hover:bg-[#FFE600] px-4 py-2.5 text-sm font-bold min-h-[44px]"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Case Study (.md)</span>
                </a>
              )}

              {study.prdUrl && (
                <button
                  type="button"
                  onClick={() => onOpenPrd?.(study)}
                  className="brutal-interactive inline-flex items-center gap-2 bg-white text-[#0F294A] hover:bg-[#FFE600] hover:text-[#0B0B0C] px-4 py-2.5 text-sm font-bold min-h-[44px] cursor-pointer"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>PRD Summary &amp; Doc</span>
                </button>
              )}

              {study.screenWalkthrough && onOpenWalkthrough && (
                <button
                  type="button"
                  onClick={() => onOpenWalkthrough(study)}
                  className="brutal-interactive inline-flex items-center gap-2 bg-white text-[#0B0B0C] hover:bg-[#FFE600] px-4 py-2.5 text-sm font-bold min-h-[44px] cursor-pointer"
                >
                  <span>9-Screen Walkthrough</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="brutal-interactive bg-[#0B0B0C] text-[#FAF9F6] hover:bg-[#FFE600] hover:text-[#0B0B0C] px-5 py-2.5 text-sm font-bold min-h-[44px] cursor-pointer ml-auto"
            >
              Done Reading
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
