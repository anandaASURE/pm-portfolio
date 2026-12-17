import { useEffect } from 'react';
import { ArrowRight, ArrowUpRight, ExternalLink, FileText, Github, X } from 'lucide-react';
import {
  CASE_STUDIES,
  CaseStudy,
  EXPERIENCE_ITEMS,
  MajorSkill,
  PROFILE,
} from '../data/portfolioData';

interface SkillProjectsModalProps {
  skill: MajorSkill | null;
  onClose: () => void;
  onOpenProject: (study: CaseStudy) => void;
  onJumpToExperience: (expId: string) => void;
}

export function SkillProjectsModal({
  skill,
  onClose,
  onOpenProject,
  onJumpToExperience,
}: SkillProjectsModalProps) {
  useEffect(() => {
    if (!skill) return;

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
  }, [skill, onClose]);

  if (!skill) return null;

  const matchingProjects = CASE_STUDIES.filter((project) =>
    project.skillIds.includes(skill.id)
  );
  const matchingExperience = EXPERIENCE_ITEMS.filter((exp) =>
    exp.skillIds.includes(skill.id)
  );

  const headerHighlight =
    skill.tone === 'amber'
      ? 'bg-[#FFB703] text-[#0B0B0C]'
      : 'bg-[#0F294A] text-[#FAF9F6]';

  const sourceResumeUrl =
    skill.tone === 'amber' ? PROFILE.resumePdfUrl : PROFILE.technicalResumePdfUrl;
  const sourceResumeLabel =
    skill.tone === 'amber' ? 'Open PM Resume PDF' : 'Open ML / Technical Resume PDF';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="skill-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-[#0B0B0C]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[780px] max-h-[90vh] overflow-y-auto bg-[#FAF9F6] border-t-[2px] sm:border-[2px] border-[#0B0B0C] rounded-t-[10px] sm:rounded-[4px] shadow-[0_-4px_0_0_#0B0B0C] sm:shadow-[6px_6px_0px_0px_#0B0B0C]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div
          className={`${headerHighlight} px-5 sm:px-7 py-4 flex items-start justify-between gap-4 border-b-[1.5px] border-[#0B0B0C]`}
        >
          <div>
            <span className="font-mono text-xs font-bold opacity-90 block">
              {skill.categoryLabel} · Resume &amp; Applied Work
            </span>
            <h2
              id="skill-modal-title"
              className="mt-1 font-display text-xl sm:text-2xl font-extrabold tracking-tight"
            >
              {skill.label}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close skill projects window"
            className="brutal-interactive inline-flex items-center justify-center w-10 h-10 bg-white text-[#0B0B0C] shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-7 space-y-6">
          <div className="bg-white border-[1.5px] border-[#0B0B0C] rounded-[3px] p-4 space-y-3">
            <p className="text-sm sm:text-[15px] text-[#27272A] leading-relaxed">
              {skill.summary}
            </p>

            {skill.skillsBreakdown && skill.skillsBreakdown.length > 0 && (
              <div className="pt-2 border-t border-[#0B0B0C]/15">
                <span className="font-mono text-[11px] font-semibold text-[#52525B] block mb-2">
                  Resume Keywords &amp; Applied Stack
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {skill.skillsBreakdown.map((item) => (
                    <span
                      key={item}
                      className="inline-block bg-[#FAF9F6] border-[1.5px] border-[#0B0B0C] rounded-[2px] px-2.5 py-1 text-xs font-semibold text-[#0B0B0C]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {skill.resumeBasis && (
              <p className="text-xs text-[#0F294A] bg-[#F4F6FA] border border-[#0B0B0C]/30 rounded-[2px] px-3 py-2 leading-relaxed">
                <span className="font-bold">Academic &amp; Resume Basis: </span>
                {skill.resumeBasis}
              </p>
            )}
          </div>

          {/* Matching Projects */}
          {matchingProjects.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-display text-base sm:text-lg font-extrabold text-[#0B0B0C]">
                Projects Applying {skill.label} ({matchingProjects.length})
              </h3>

              <div className="space-y-3">
                {matchingProjects.map((project) => {
                  const isTechnical = project.category === 'systems';
                  return (
                    <div
                      key={project.id}
                      className="bg-white border-[1.5px] border-[#0B0B0C] rounded-[4px] p-4 shadow-[2px_2px_0px_0px_#0B0B0C] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#0F294A] font-semibold">
                          <span>{project.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#52525B]">{project.timeframe}</span>
                        </div>
                        <h4 className="font-display text-base sm:text-lg font-extrabold text-[#0B0B0C]">
                          {project.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#27272A]">
                          {project.outcomeStatement}
                        </p>
                        {(project.caseStudyUrl || project.prdUrl) && (
                          <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold">
                            {project.caseStudyUrl && (
                              <a
                                href={project.caseStudyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#0F294A] underline decoration-[#0F294A]/45 underline-offset-3 hover:text-[#0B0B0C]"
                              >
                                Case Study (.md)
                              </a>
                            )}
                            {project.prdUrl && (
                              <a
                                href={project.prdUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#0F294A] underline decoration-[#0F294A]/45 underline-offset-3 hover:text-[#0B0B0C]"
                              >
                                PRD (.docx)
                              </a>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {project.prdUrl && (
                          <a
                            href={project.prdUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="brutal-interactive inline-flex items-center gap-1.5 bg-white text-[#0F294A] hover:bg-[#FFE600] hover:text-[#0B0B0C] px-3 py-2 text-xs font-bold min-h-[40px] whitespace-nowrap"
                          >
                            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>PRD</span>
                          </a>
                        )}
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="brutal-interactive inline-flex items-center gap-1.5 bg-[#FFE600] text-[#0B0B0C] hover:bg-[#FFB703] px-3 py-2 text-xs font-extrabold min-h-[40px] whitespace-nowrap"
                          >
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Live Demo</span>
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="brutal-interactive inline-flex items-center gap-1.5 bg-white text-[#0B0B0C] px-3 py-2 text-xs font-bold min-h-[40px] whitespace-nowrap"
                          >
                            <Github className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>GitHub</span>
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => onOpenProject(project)}
                          className="brutal-interactive inline-flex items-center gap-1.5 bg-[#0B0B0C] text-[#FAF9F6] hover:bg-[#FFE600] hover:text-[#0B0B0C] px-3.5 py-2 text-xs font-bold min-h-[40px] whitespace-nowrap cursor-pointer"
                        >
                          <span>{isTechnical ? 'View Project Details' : 'Read Case Study'}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Matching Research Internships */}
          {matchingExperience.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-display text-base sm:text-lg font-extrabold text-[#0B0B0C]">
                Research Internships Applying {skill.label} ({matchingExperience.length})
              </h3>

              <div className="space-y-3">
                {matchingExperience.map((exp) => (
                  <div
                    key={exp.id}
                    className="bg-white border-[1.5px] border-[#0B0B0C] rounded-[4px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <span className="font-mono text-xs font-semibold text-[#D92D20] block">
                        {exp.organization} · {exp.period}
                      </span>
                      <h4 className="font-display text-base font-extrabold text-[#0B0B0C]">
                        {exp.role} — {exp.projectTitle}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#27272A]">{exp.impactSummary}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onJumpToExperience(exp.id)}
                      className="brutal-interactive inline-flex items-center gap-1.5 bg-[#FFE600] text-[#0B0B0C] px-3.5 py-2 text-xs font-bold min-h-[40px] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>View Experience</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Source Resume Footer Link */}
          <div className="pt-2 border-t-[1.5px] border-[#0B0B0C]/15 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[#52525B]">
              Scraped directly from verified resume credentials.
            </span>
            <a
              href={sourceResumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="brutal-interactive inline-flex items-center gap-1.5 bg-white text-[#0B0B0C] hover:bg-[#FFE600] px-3.5 py-2 text-xs font-bold min-h-[38px]"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{sourceResumeLabel}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
