import { CASE_STUDIES, CaseStudy, CaseStudyCategory } from '../data/portfolioData';
import { THEME_CLASSES } from '../theme/cardTheme';
import { CaseStudyCard } from './CaseStudyCard';
import { Reveal } from './Reveal';

export type ProjectFilterOption = 'all' | CaseStudyCategory;

interface CaseStudiesSectionProps {
  filter: ProjectFilterOption;
  onFilterChange: (filter: ProjectFilterOption) => void;
  expandedTechIds: Record<string, boolean>;
  highlightedProjectIds?: string[];
  onToggleTechExpand: (studyId: string) => void;
  onSelectStudy: (study: CaseStudy, initialSheetId?: string) => void;
  onOpenPrd?: (study: CaseStudy) => void;
  onOpenWalkthrough?: (study: CaseStudy) => void;
}

export function CaseStudiesSection({
  filter,
  onFilterChange,
  expandedTechIds,
  highlightedProjectIds = [],
  onToggleTechExpand,
  onSelectStudy,
  onOpenPrd,
  onOpenWalkthrough,
}: CaseStudiesSectionProps) {

  const filteredStudies =
    filter === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.category === filter);

  const filterButtons: { id: ProjectFilterOption; label: string }[] = [
    { id: 'all', label: 'All Work (3)' },
    { id: 'product', label: 'PM Case Study (1)' },
    { id: 'systems', label: 'Technical Projects (2)' },
  ];

  return (
    <section
      id="case-studies"
      className={`py-14 sm:py-20 ${THEME_CLASSES.caseStudiesSectionBg} border-b-[1.5px] border-[#0B0B0C]`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Filter Controls */}
        <Reveal variant="editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono text-xs font-semibold text-[#0F294A]">
                01. Product Case Study &amp; Technical Projects
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0B0C] [text-wrap:balance]">
                From ambiguous requirements to measurable execution.
              </h2>
              <p className="text-sm sm:text-base text-[#52525B]">
                Inspect the Quiet Pager PRD, 9-screen interactive prototype, and incident-triage guardrails, or expand project details and explore their GitHub repositories.
              </p>
            </div>

            {/* Segmented Filter Control (Functional Buttons) */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex items-center gap-1.5 p-1 bg-white border-[1.5px] border-[#0B0B0C] rounded-[4px] shadow-[2px_2px_0px_0px_#0B0B0C] w-full md:w-auto overflow-x-auto"
            >
              {filterButtons.map((btn) => {
                const active = filter === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => onFilterChange(btn.id)}
                    className={`px-3 sm:px-3.5 py-2 text-xs font-bold rounded-[3px] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] flex-1 md:flex-initial text-center ${
                      active
                        ? 'bg-[#FFE600] text-[#0B0B0C] border-[1.5px] border-[#0B0B0C]'
                        : 'bg-transparent text-[#52525B] border-[1.5px] border-transparent hover:text-[#0B0B0C]'
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Responsive Bento Grid: Featured PM Case Study spans full row when showing All Work */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {filteredStudies.map((study, index) => {
            const isFeaturedRow = filter === 'all' && study.category === 'product';
            return (
              <Reveal
                key={study.id}
                delay={(index % 2) * 120}
                variant="scale"
                className={`h-full ${isFeaturedRow ? 'lg:col-span-2' : ''}`}
              >
                <CaseStudyCard
                  study={study}
                  featured={isFeaturedRow}
                  isExpanded={Boolean(expandedTechIds[study.id])}
                  isHighlighted={highlightedProjectIds.includes(study.id)}
                  onToggleExpand={onToggleTechExpand}
                  onOpen={onSelectStudy}
                  onOpenPrd={onOpenPrd}
                  onOpenWalkthrough={onOpenWalkthrough}
                />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
