import { EXPERIENCE_ITEMS, PROFILE } from '../data/portfolioData';
import { getCardTintClass, THEME_CLASSES } from '../theme/cardTheme';
import { BrutalistSectionStamp } from './BrutalistIllustrations';
import { EditorialCardBackdrop } from './EditorialCardBackdrop';
import { Reveal } from './Reveal';

interface ExperienceSectionProps {
  highlightedExperienceId?: string | null;
}

export function ExperienceSection({ highlightedExperienceId = null }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="py-14 sm:py-20 bg-white border-b-[1.5px] border-[#0B0B0C]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal variant="editorial">
          <div className="mb-10 max-w-2xl space-y-2">
            <span className="font-mono text-xs font-semibold text-[#D92D20]">
              02. Research Experience & Education
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0B0C] [text-wrap:balance]">
              Quantitative validation meets stakeholder alignment.
            </h2>
          </div>
        </Reveal>

        {/* 2-Column Experience Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {EXPERIENCE_ITEMS.map((exp, idx) => {
            const cardTone = idx === 0 ? 'yellow' : 'blue';
            const cardMotif = idx === 0 ? 'burst' : 'pinch';
            const isHighlighted = highlightedExperienceId === exp.id;
            return (
              <Reveal key={exp.id} delay={idx * 130} variant="scale" className="h-full">
                <article
                  id={`experience-${exp.id}`}
                  className={`group relative h-full brutal-box ${getCardTintClass(
                    cardTone
                  )} ${THEME_CLASSES.cardTransition} flex flex-col justify-between overflow-hidden ${
                    isHighlighted ? 'ring-4 ring-[#FFE600] ring-offset-2' : ''
                  }`}
                >
                  <EditorialCardBackdrop tone={cardTone} motif={cardMotif} subtle />
                  <div className="relative z-10">
                    <div
                      className={`px-5 sm:px-6 py-4 border-b-[1.5px] border-[#0B0B0C] flex flex-wrap items-center justify-between gap-2 ${
                        idx === 0 ? 'bg-[#FFE600] text-[#0B0B0C]' : 'bg-[#0F294A] text-[#FAF9F6]'
                      }`}
                    >
                      <span className="font-mono text-xs font-bold tabular-nums">{exp.period}</span>
                      <span className="text-xs font-semibold opacity-95">{exp.outcomeTag}</span>
                    </div>

                    <div className="p-5 sm:p-6 space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B0B0C]">
                          {exp.role}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-[#27272A]">
                          <span>{exp.organization}</span>
                          <span aria-hidden="true" className="text-[#0B0B0C]/40">
                            ·
                          </span>
                          <span className="text-[#52525B] font-medium">Mentor: {exp.mentor}</span>
                        </div>
                      </div>
                      <BrutalistSectionStamp variant={exp.id} />
                    </div>

                    <div className="bg-white border-[1.5px] border-[#0B0B0C] rounded-[3px] px-4 py-3">
                      <span className="text-[11px] font-mono font-semibold text-[#52525B] block">
                        Project Scope
                      </span>
                      <span className="text-sm font-bold text-[#0B0B0C]">{exp.projectTitle}</span>
                    </div>

                    <ul className="space-y-2.5 text-sm sm:text-[15px] leading-[1.6] text-[#27272A]">
                      {exp.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1.5 h-1.5 bg-[#0B0B0C] rounded-[1px] shrink-0"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="relative z-10 px-5 sm:px-6 py-3.5 border-t-[1.5px] border-[#0B0B0C]/15 bg-white/85 text-xs font-medium text-[#52525B]">
                  {exp.impactSummary}
                </div>
              </article>
            </Reveal>
            );
          })}
        </div>

        {/* Education Architectural Bar */}
        <Reveal delay={140} variant="rise">
          <div
            className={`group relative overflow-hidden mt-8 brutal-box ${getCardTintClass(
              'red'
            )} ${THEME_CLASSES.cardTransition} p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6`}
          >
            <EditorialCardBackdrop tone="red" motif="arch" subtle />
            <div className="relative z-10 space-y-1.5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono font-semibold text-[#0F294A]">
                <span>Education</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{PROFILE.period}</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B0B0C]">
                Indian Institute of Science Education and Research (IISER) Thiruvananthapuram
              </h3>
              <p className="text-sm sm:text-base font-medium text-[#27272A]">
                {PROFILE.degree}
              </p>
            </div>

            <div className="relative z-10 bg-[#FFE600] border-[1.5px] border-[#0B0B0C] rounded-[3px] px-5 py-3.5 shrink-0 w-full md:w-auto">
              <span className="text-[11px] font-bold text-[#0B0B0C] block">
                Cumulative GPA ({PROFILE.cgpaContext})
              </span>
              <span className="font-mono text-2xl sm:text-3xl font-extrabold text-[#0B0B0C] tabular-nums">
                {PROFILE.cgpa}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
