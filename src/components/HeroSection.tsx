import { useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  FileText,
  Github,
  Layers,
  Linkedin,
} from 'lucide-react';
import {
  MAJOR_SKILLS,
  MajorSkill,
  OUTCOME_HIGHLIGHTS,
  PROFILE,
  publicAsset,
} from '../data/portfolioData';
import {
  CardTintTone,
  ENABLE_TINTED_CARD_THEME,
  getOutcomeTintClass,
  THEME_CLASSES,
} from '../theme/cardTheme';
import { BrutalistOutcomeGlyph } from './BrutalistIllustrations';
import { BackdropMotif, EditorialCardBackdrop } from './EditorialCardBackdrop';

interface HeroSectionProps {
  onExploreWork: () => void;
  onOpenQuickProjects: () => void;
  onSelectSkill: (skill: MajorSkill) => void;
  onSelectIiserTvm: () => void;
  onSelectIitDhanbad: () => void;
}

const INSTITUTE_LOGOS = {
  iiserTvm: publicAsset('assets/aistudio/image_277155e3.png'),
  iitDhanbad: publicAsset('assets/aistudio/image_789647e1.png'),
};

export function HeroSection({
  onExploreWork,
  onOpenQuickProjects,
  onSelectSkill,
  onSelectIiserTvm,
  onSelectIitDhanbad,
}: HeroSectionProps) {
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [skillsExpandedMobile, setSkillsExpandedMobile] = useState(false);

  const amberSkills = MAJOR_SKILLS.filter((skill) => skill.tone === 'amber');
  const navySkills = MAJOR_SKILLS.filter((skill) => skill.tone === 'navy');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="top" className={`${THEME_CLASSES.heroSectionBg} border-b-[1.5px] border-[#0B0B0C]`}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-10 sm:pt-12 sm:pb-16">
        {/* Architectural Framed Hero Split */}
        <div
          className={`relative ${THEME_CLASSES.heroMainCardBg} border-[1.5px] border-[#0B0B0C] rounded-[4px] p-4 sm:p-8 lg:p-10 shadow-[4px_4px_0px_0px_#0B0B0C]`}
        >
          {/* Subtle Langfuse-style corner crosshair marks */}
          <span
            aria-hidden="true"
            className="hidden sm:block absolute -top-2 -left-2 w-4 h-4 border-t-[1.5px] border-l-[1.5px] border-[#0B0B0C]"
          />
          <span
            aria-hidden="true"
            className="hidden sm:block absolute -top-2 -right-2 w-4 h-4 border-t-[1.5px] border-r-[1.5px] border-[#0B0B0C]"
          />
          <span
            aria-hidden="true"
            className="hidden sm:block absolute -bottom-2 -left-2 w-4 h-4 border-b-[1.5px] border-l-[1.5px] border-[#0B0B0C]"
          />
          <span
            aria-hidden="true"
            className="hidden sm:block absolute -bottom-2 -right-2 w-4 h-4 border-b-[1.5px] border-r-[1.5px] border-[#0B0B0C]"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-stretch">
            {/* Mobile-Only Top Identity Card (Square Portrait + Clickable Institute Badges + Quick Projects CTA) */}
            <div
              className={`lg:hidden relative overflow-hidden ${THEME_CLASSES.profileCardBg} border-[1.5px] border-[#0B0B0C] rounded-[4px] p-4 shadow-[3px_3px_0px_0px_#0B0B0C] space-y-3.5`}
            >
              <EditorialCardBackdrop tone="yellow" motif="arch" subtle />
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="relative shrink-0">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 translate-x-1 translate-y-1 rounded-[4px] bg-[#FFE600] border-[1.5px] border-[#0B0B0C]"
                    />
                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-[4px] overflow-hidden border-[2px] border-[#0B0B0C] bg-[#0F294A]">
                      {!imgError ? (
                        <img
                          src={PROFILE.portraitUrl}
                          alt="Portrait of Ananda Jana, Product Management candidate and BS-MS Data Science student"
                          referrerPolicy="no-referrer"
                          onError={() => setImgError(true)}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-[#0F294A] text-white">
                          <span className="font-display text-2xl font-extrabold">AJ</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="font-mono text-[11px] font-bold text-[#0F294A]">
                        CGPA {PROFILE.cgpa}
                      </span>
                      <span aria-hidden="true" className="text-[11px] text-[#52525B]">·</span>
                      <span className="font-mono text-[11px] text-[#52525B]">Year 3</span>
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#0B0B0C] leading-tight">
                      {PROFILE.name}
                    </h2>
                    <p className="text-xs sm:text-sm font-semibold text-[#27272A]">
                      {PROFILE.headlineRole}
                    </p>
                    <p className="text-[11px] sm:text-xs text-[#52525B] truncate">
                      BS-MS I2 Data Science · IISER TVM
                    </p>
                  </div>
                </div>

                {/* Clickable Institute Logo Cards: Larger & clearer across phones and tablets */}
                <div className="grid grid-cols-2 gap-2.5 sm:w-[290px] sm:shrink-0">
                  <button
                    type="button"
                    onClick={onSelectIiserTvm}
                    className="group/inst brutal-interactive bg-white hover:bg-[#FFFBEB] p-2.5 text-left flex flex-col justify-between gap-2 cursor-pointer min-h-[104px]"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono text-[10px] font-extrabold bg-[#FFE600] text-[#0B0B0C] border border-[#0B0B0C] rounded-[2px] px-1.5 py-0.5 leading-none">
                        +2 Projects
                      </span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 text-[#0B0B0C] shrink-0"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="h-12 w-full rounded-[3px] bg-white border border-[#0B0B0C]/15 flex items-center justify-center overflow-hidden px-1.5 py-1">
                      <img
                        src={INSTITUTE_LOGOS.iiserTvm}
                        alt="IISER Thiruvananthapuram"
                        className="max-h-full w-auto object-contain scale-[1.2]"
                      />
                    </div>

                    <div>
                      <span className="font-display text-xs font-extrabold text-[#0B0B0C] block leading-tight truncate">
                        IISER TVM
                      </span>
                      <span className="text-[10.5px] font-medium text-[#52525B] block truncate">
                        MoonKnightCV &amp; ML
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={onSelectIitDhanbad}
                    className="group/inst brutal-interactive bg-white hover:bg-[#F4F6FA] p-2.5 text-left flex flex-col justify-between gap-2 cursor-pointer min-h-[104px]"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono text-[10px] font-extrabold bg-[#0F294A] text-white rounded-[2px] px-1.5 py-0.5 leading-none">
                        +1 Intern
                      </span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 text-[#0F294A] shrink-0"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="h-12 w-full rounded-[3px] bg-white border border-[#0B0B0C]/15 flex items-center justify-center overflow-hidden p-1">
                      <img
                        src={INSTITUTE_LOGOS.iitDhanbad}
                        alt="IIT (ISM) Dhanbad"
                        className="h-10 w-10 object-contain"
                      />
                    </div>

                    <div>
                      <span className="font-display text-xs font-extrabold text-[#0B0B0C] block leading-tight truncate">
                        IIT Dhanbad
                      </span>
                      <span className="text-[10.5px] font-medium text-[#52525B] block truncate">
                        Research Intern
                      </span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Standout Animated Quick Projects CTA inside Mobile Profile Card */}
              <div className="relative z-10 pt-3 border-t-[1.5px] border-[#0B0B0C]/15">
                <button
                  type="button"
                  onClick={onOpenQuickProjects}
                  className="group btn-quick-spotlight w-full bg-[#FFE600] hover:bg-[#FFB703] text-[#0B0B0C] px-3.5 py-2.5 flex items-center justify-between gap-3 cursor-pointer min-h-[48px]"
                >
                  <div className="flex items-center gap-2.5 min-w-0 text-left">
                    <span className="w-8 h-8 rounded-[3px] bg-[#0B0B0C] text-[#FFE600] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:rotate-6">
                      <Layers className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="font-display text-sm font-extrabold block leading-tight">
                        Quick Projects (3)
                      </span>
                      <span className="text-[11px] font-semibold text-[#0B0B0C]/80 block truncate">
                        Instant cards &amp; illustrations · Skip scroll
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            {/* Left Column: Editorial Value Proposition & Recruiter Actions */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div className="space-y-4 sm:space-y-5">
                {/* Clean unboxed kicker metadata */}
                <div className="hidden sm:flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-[#52525B]">
                  <span className="font-semibold text-[#0B0B0C]">Product Management Portfolio</span>
                  <span aria-hidden="true">·</span>
                  <span>BS-MS Data Science (Year 3)</span>
                  <span aria-hidden="true">·</span>
                  <span>IISER Thiruvananthapuram</span>
                </div>

                {/* Display Headline with Yellow Highlighter */}
                <h1 className="font-display font-extrabold tracking-tight text-[#0B0B0C] text-[clamp(1.95rem,4.3vw,3.65rem)] leading-[1.08] [text-wrap:balance]">
                  Translating technical ambiguity into{' '}
                  <span className="inline-block bg-[#FFE600] px-2 py-0.5 rounded-[3px] border-[1.5px] border-[#0B0B0C] leading-[1.08]">
                    decision-ready
                  </span>{' '}
                  products.
                </h1>

                <p className="text-[14.5px] sm:text-base leading-[1.65] text-[#27272A] max-w-[64ch]">
                  {PROFILE.summary}
                </p>

                <p className="text-xs sm:text-sm font-semibold text-[#0F294A] bg-[#F4F6FA] border-[1.5px] border-[#0B0B0C] rounded-[3px] px-3.5 py-2.5 max-w-[64ch]">
                  {PROFILE.seekingLine}
                </p>
              </div>

              {/* Primary + Secondary CTAs & Recruiter Links */}
              <div className="pt-1 space-y-4">
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={onExploreWork}
                    className="col-span-2 sm:col-span-1 brutal-interactive inline-flex items-center justify-center gap-2 bg-[#0B0B0C] text-[#FAF9F6] hover:bg-[#FFE600] hover:text-[#0B0B0C] px-5 py-3 text-sm font-bold min-h-[44px] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Explore Work</span>
                    <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>

                  <a
                    href={PROFILE.resumePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brutal-interactive inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#0F294A] text-[#FAF9F6] hover:bg-[#173D6E] px-3 sm:px-4 py-3 text-xs sm:text-sm font-bold min-h-[44px] whitespace-nowrap shrink-0"
                  >
                    <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>PM Resume</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="brutal-interactive inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-white text-[#0B0B0C] hover:bg-[#FAF9F6] px-3 sm:px-4 py-3 text-xs sm:text-sm font-bold min-h-[44px] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#0F294A] shrink-0" aria-hidden="true" />
                        <span className="truncate">Copied Email</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Direct Recruiter Links */}
                <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2 pt-1 text-xs sm:text-sm font-semibold text-[#27272A]">
                  <a
                    href={PROFILE.technicalResumePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#0F294A] hover:text-[#0B0B0C] underline decoration-[#0F294A]/40 underline-offset-4 hover:decoration-[#0B0B0C] transition-colors py-1"
                  >
                    <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>ML / Tech Resume</span>
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#0F294A] underline decoration-[#0B0B0C]/30 underline-offset-4 hover:decoration-[#0B0B0C] transition-colors py-1"
                  >
                    <Linkedin className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#0B0B0C] underline decoration-[#0B0B0C]/30 underline-offset-4 hover:decoration-[#0B0B0C] transition-colors py-1"
                  >
                    <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>GitHub (@anandaASURE)</span>
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#D92D20] underline decoration-[#0B0B0C]/30 underline-offset-4 hover:decoration-[#D92D20] transition-colors font-mono text-xs sm:text-sm py-1"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Desktop Right Column: Circular Portrait + Clickable Institute Credentials + Quick Projects CTA */}
            <div className="hidden lg:flex lg:col-span-5">
              <div
                className={`group relative overflow-hidden w-full h-full ${THEME_CLASSES.profileCardBg} border-[1.5px] border-[#0B0B0C] rounded-[4px] p-5 xl:p-6 flex flex-col justify-between gap-3.5`}
              >
                <EditorialCardBackdrop tone="blue" motif="pinch" subtle />

                {/* Top Strip inside portrait card */}
                <div className="relative z-10 flex items-center justify-between gap-3 border-b-[1.5px] border-[#0B0B0C]/15 pb-2.5">
                  <span className="text-xs font-bold tracking-tight text-[#0B0B0C]">
                    Candidate Snapshot
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#0F294A] tabular-nums">
                    CGPA {PROFILE.cgpa}
                  </span>
                </div>

                {/* Circular Portrait + Name + Designation */}
                <div className="relative z-10 flex flex-col items-center text-center pt-1">
                  <div className="relative">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-full bg-[#FFE600] border-[1.5px] border-[#0B0B0C]"
                    />
                    <div className="relative w-44 h-44 rounded-full overflow-hidden border-[2px] border-[#0B0B0C] bg-[#0F294A]">
                      {!imgError ? (
                        <img
                          src={PROFILE.portraitUrl}
                          alt="Portrait of Ananda Jana, Product Management candidate and BS-MS Data Science student"
                          referrerPolicy="no-referrer"
                          onError={() => setImgError(true)}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-[#0F294A] text-white p-4">
                          <span className="font-display text-3xl font-extrabold">AJ</span>
                          <span className="text-xs mt-1 text-white/80">Ananda Jana</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <h2 className="mt-3.5 font-display text-2xl font-extrabold tracking-tight text-[#0B0B0C]">
                    {PROFILE.name}
                  </h2>
                  <p className="text-sm font-semibold text-[#27272A] mt-0.5">
                    {PROFILE.headlineRole} · Quantitative Researcher
                  </p>
                  <p className="text-xs font-mono text-[#52525B] mt-0.5">
                    BS-MS I2 Data Science · PRDs · Guardrails · Metrics
                  </p>
                </div>

                {/* Institute Experience & Projects Strip (Clickable, below designation & above Quick Projects) */}
                <div className="relative z-10 pt-3 border-t-[1.5px] border-[#0B0B0C]/15 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="font-bold text-[#0F294A]">
                      Institutes &amp; Research Experience
                    </span>
                    <span className="text-[#52525B]">Click to inspect</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={onSelectIiserTvm}
                      className="group/inst brutal-interactive bg-white hover:bg-[#FFFBEB] p-2.5 text-left flex flex-col justify-between gap-2 cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="font-mono text-[10px] font-extrabold bg-[#FFE600] text-[#0B0B0C] border border-[#0B0B0C] rounded-[2px] px-1.5 py-0.5 leading-none">
                          +2 Projects
                        </span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 text-[#0B0B0C] transition-transform duration-150 group-hover/inst:translate-x-0.5 group-hover/inst:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="h-[68px] w-full bg-white border border-[#0B0B0C]/15 rounded-[3px] flex items-center justify-center overflow-hidden px-2 py-1">
                        <img
                          src={INSTITUTE_LOGOS.iiserTvm}
                          alt="IISER Thiruvananthapuram institute logo"
                          className="max-h-full w-auto object-contain scale-[1.22]"
                        />
                      </div>

                      <div>
                        <span className="font-display text-xs font-extrabold text-[#0B0B0C] block leading-tight">
                          IISER TVM
                        </span>
                        <span className="text-[11px] font-medium text-[#52525B] block truncate">
                          MoonKnightCV &amp; Traffic4Cast
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={onSelectIitDhanbad}
                      className="group/inst brutal-interactive bg-white hover:bg-[#F4F6FA] p-2.5 text-left flex flex-col justify-between gap-2 cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="font-mono text-[10px] font-extrabold bg-[#0F294A] text-[#FAF9F6] rounded-[2px] px-1.5 py-0.5 leading-none">
                          +1 Intern
                        </span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 text-[#0F294A] transition-transform duration-150 group-hover/inst:translate-x-0.5 group-hover/inst:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="h-[68px] w-full bg-white border border-[#0B0B0C]/15 rounded-[3px] flex items-center justify-center overflow-hidden p-1">
                        <img
                          src={INSTITUTE_LOGOS.iitDhanbad}
                          alt="IIT (ISM) Dhanbad institute logo"
                          className="h-[58px] w-[58px] object-contain"
                        />
                      </div>

                      <div>
                        <span className="font-display text-xs font-extrabold text-[#0B0B0C] block leading-tight">
                          IIT (ISM) Dhanbad
                        </span>
                        <span className="text-[11px] font-medium text-[#52525B] block truncate">
                          HyperGNN Research Intern
                        </span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Standout Animated Quick Projects CTA inside Desktop Profile Card */}
                <button
                  type="button"
                  onClick={onOpenQuickProjects}
                  className="relative z-10 group/btn btn-quick-spotlight w-full bg-[#FFE600] hover:bg-[#FFB703] text-[#0B0B0C] px-4 py-3 flex items-center justify-between gap-3 cursor-pointer min-h-[52px]"
                >
                  <div className="flex items-center gap-3 min-w-0 text-left">
                    <span className="w-8 h-8 rounded-[3px] bg-[#0B0B0C] text-[#FFE600] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover/btn:rotate-6">
                      <Layers className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="font-display text-sm font-extrabold block leading-tight">
                        Quick Projects (3)
                      </span>
                      <span className="text-[11px] font-semibold text-[#0B0B0C]/80 block truncate">
                        Instant cards &amp; illustrations · Skip scroll
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Major Skills: Collapsed Accordion on Mobile, Compact 2-Col Split on Tablet/Desktop */}
          <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t-[1.5px] border-[#0B0B0C]/20">
            {/* Mobile-Only Collapsible Toggle Bar */}
            <div className="md:hidden">
              <button
                type="button"
                onClick={() => setSkillsExpandedMobile((prev) => !prev)}
                aria-expanded={skillsExpandedMobile}
                aria-controls="mobile-major-skills-panel"
                className="w-full bg-[#FAF9F6] border-[1.5px] border-[#0B0B0C] rounded-[4px] shadow-[2px_2px_0px_0px_#0B0B0C] px-3.5 py-3 flex items-center justify-between gap-3 text-left cursor-pointer min-h-[48px]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-sm font-extrabold text-[#0B0B0C]">
                      Major Skills ({MAJOR_SKILLS.length})
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-[#0F294A]">
                      <span aria-hidden="true" className="w-2 h-2 rounded-[1px] bg-[#FFB703] border border-[#0B0B0C]" />
                      <span>{amberSkills.length} PM</span>
                      <span aria-hidden="true" className="ml-1 w-2 h-2 rounded-[1px] bg-[#0F294A] border border-[#0B0B0C]" />
                      <span>{navySkills.length} Tech/ML</span>
                    </span>
                  </div>
                  <p className="text-[11px] text-[#52525B] truncate mt-0.5">
                    PRDs, JTBD, Guardrails, Prototypes, PyTorch, MySQL…
                  </p>
                </div>

                <span className="inline-flex items-center gap-1 bg-[#FFE600] text-[#0B0B0C] border-[1.5px] border-[#0B0B0C] rounded-[3px] px-2.5 py-1.5 text-[11px] font-bold shrink-0">
                  <span>{skillsExpandedMobile ? 'Collapse' : 'Inspect'}</span>
                  {skillsExpandedMobile ? (
                    <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </span>
              </button>
            </div>

            {/* Desktop Header Row */}
            <div className="hidden md:flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2.5">
                <span className="font-display text-sm font-extrabold text-[#0B0B0C]">
                  Major Skills
                </span>
                <span className="text-xs text-[#52525B]">
                  Click any skill to inspect resume stack &amp; connected work
                </span>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-mono text-[#52525B]">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-[2px] bg-[#FFB703] border border-[#0B0B0C]"
                  />
                  <span>Product ({amberSkills.length})</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-[2px] bg-[#0F294A] border border-[#0B0B0C]"
                  />
                  <span>Technical, ML, DS &amp; DBMS ({navySkills.length})</span>
                </span>
              </div>
            </div>

            {/* Grouped Skills Grid: Hidden on Mobile unless Expanded, Balanced 6/6 Side-by-Side on Tablet/Desktop */}
            <div
              id="mobile-major-skills-panel"
              className={`${
                skillsExpandedMobile ? 'grid mt-3 bg-[#FAF9F6] border-[1.5px] border-[#0B0B0C] rounded-[4px] p-3.5' : 'hidden'
              } md:grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-0 md:divide-x-[1.5px] md:divide-[#0B0B0C]/15`}
            >
              {/* Product Skills Group */}
              <div className="md:col-span-6 md:pr-5 space-y-2">
                <span className="font-mono text-[11px] font-bold text-[#52525B] block">
                  Product &amp; Strategy ({amberSkills.length})
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {amberSkills.map((skill) => (
                    <button
                      key={skill.id}
                      type="button"
                      onClick={() => onSelectSkill(skill)}
                      className="brutal-box-sm inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold text-left sm:whitespace-nowrap shrink-0 cursor-pointer min-h-[34px] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 bg-[#FFB703] text-[#0B0B0C] hover:bg-[#FFA200]"
                    >
                      <span>{skill.label}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-85 shrink-0" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>

              {/* ML, Deep Learning, Data Science & DBMS Skills Group */}
              <div className="md:col-span-6 md:pl-5 space-y-2">
                <span className="font-mono text-[11px] font-bold text-[#0F294A] block">
                  Technical, ML, Data Science &amp; DBMS ({navySkills.length})
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {navySkills.map((skill) => (
                    <button
                      key={skill.id}
                      type="button"
                      onClick={() => onSelectSkill(skill)}
                      className="brutal-box-sm inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold text-left sm:whitespace-nowrap shrink-0 cursor-pointer min-h-[34px] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 bg-[#0F294A] text-[#FAF9F6] hover:bg-[#173D6E]"
                    >
                      <span>{skill.label}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-85 shrink-0" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Swipe Hint for Outcome Cards */}
        <div className="mt-5 sm:hidden flex items-center justify-between text-[11px] font-mono font-semibold text-[#52525B]">
          <span>Key Outcomes &amp; Workflows</span>
          <span className="text-[#0F294A]">Swipe cards →</span>
        </div>

        {/* Outcome & Workflow Highlights: Horizontal Snap-Scroll on Mobile, Tinted Cards / Bar on Tablet/Desktop */}
        <div
          className={`mt-2 sm:mt-6 flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-2 lg:grid-cols-4 ${
            ENABLE_TINTED_CARD_THEME
              ? 'sm:gap-4'
              : 'sm:gap-0 sm:bg-white sm:border-[1.5px] sm:border-[#0B0B0C] sm:rounded-[4px] sm:shadow-[3px_3px_0px_0px_#0B0B0C] sm:divide-x-[1.5px] sm:divide-[#0B0B0C]'
          }`}
        >
          {OUTCOME_HIGHLIGHTS.map((item, idx) => {
            const motifByIndex: BackdropMotif[] = ['arch', 'pinch', 'burst', 'ring'];
            const toneByAccent: Record<'yellow' | 'navy' | 'red' | 'ink', CardTintTone> = {
              yellow: 'yellow',
              navy: 'blue',
              red: 'red',
              ink: 'blue',
            };

            return (
              <div
                key={item.id}
                className={`group relative overflow-hidden w-[80vw] max-w-[295px] shrink-0 snap-start sm:w-auto sm:max-w-none ${getOutcomeTintClass(
                  item.accent
                )} border-[1.5px] border-[#0B0B0C] rounded-[4px] shadow-[3px_3px_0px_0px_#0B0B0C] ${
                  ENABLE_TINTED_CARD_THEME
                    ? `p-4 sm:p-5 ${THEME_CLASSES.cardTransition}`
                    : `sm:border-0 sm:rounded-none sm:shadow-none p-4 sm:p-5 ${
                        idx >= 2 ? 'sm:border-t-[1.5px] lg:border-t-0' : ''
                      }`
                } flex flex-col justify-between gap-2.5`}
              >
                <EditorialCardBackdrop
                  tone={toneByAccent[item.accent]}
                  motif={motifByIndex[idx % motifByIndex.length]}
                  subtle
                />
                <div className="relative z-10 space-y-2">
                  <div className="flex items-center justify-between gap-2.5">
                    <span className="text-[11px] font-mono font-semibold text-[#52525B] leading-snug">
                      {item.context}
                    </span>
                    <BrutalistOutcomeGlyph id={item.id} />
                  </div>
                  <h3 className="font-display text-base sm:text-[17px] font-extrabold leading-snug text-[#0B0B0C]">
                    {item.outcomeTitle}
                  </h3>
                </div>
                <p className="relative z-10 text-xs text-[#27272A] leading-relaxed">
                  {item.workflowSummary}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Editorial Marquee Section Divider */}
      <div
        aria-hidden="true"
        className="border-t-[1.5px] border-[#0B0B0C] bg-[#0B0B0C] text-[#FAF9F6] py-2.5 overflow-hidden select-none"
      >
        <div className="animate-marquee flex items-center gap-8 text-xs font-mono tracking-wide">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 shrink-0">
              <span className="text-[#FFE600] font-semibold">Product Discovery</span>
              <span>·</span>
              <span>PRD Writing & Feature Prioritization</span>
              <span>·</span>
              <span className="text-[#FFE600] font-semibold">Comparative Evaluation</span>
              <span>·</span>
              <span>Success Metrics & Experimentation</span>
              <span>·</span>
              <span>ISRO Spec-to-Pipeline Execution</span>
              <span>·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
