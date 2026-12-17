import { useState } from 'react';
import { Check, Copy, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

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
    <footer id="contact" className="bg-[#0B0B0C] text-[#FAF9F6]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {/* Recruiter Closing CTA Box */}
        <Reveal variant="scale">
          <div className="bg-[#FAF9F6] text-[#0B0B0C] border-[2px] border-[#FFE600] rounded-[4px] p-6 sm:p-10 shadow-[5px_5px_0px_0px_#FFE600]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <span className="font-mono text-xs font-bold text-[#0F294A]">
                  04. Open for Product Management Internships
                </span>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0B0B0C] [text-wrap:balance]">
                  Looking for a PM intern who reads the data and writes the spec?
                </h2>
                <p className="text-sm sm:text-base text-[#27272A] max-w-[60ch]">
                  Available for Product Management internships focused on product discovery, evaluation
                  metrics, and cross-functional execution. Reach out directly or inspect my full resume.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3">
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="brutal-interactive inline-flex items-center justify-center gap-2 bg-[#FFE600] text-[#0B0B0C] px-4 sm:px-5 py-3 text-xs sm:text-sm font-bold min-h-[44px] whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Email Ananda</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="brutal-interactive inline-flex items-center justify-center gap-2 bg-white text-[#0B0B0C] px-4 py-3 text-xs sm:text-sm font-bold min-h-[44px] cursor-pointer whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#0F294A] shrink-0" aria-hidden="true" />
                        <span>Email Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 pt-1">
                  <a
                    href={PROFILE.resumePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brutal-interactive inline-flex items-center justify-center gap-1.5 bg-[#0B0B0C] text-[#FAF9F6] hover:bg-[#0F294A] px-3.5 py-2.5 text-xs sm:text-sm font-bold min-h-[44px] whitespace-nowrap"
                  >
                    <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>PM Resume PDF</span>
                  </a>

                  <a
                    href={PROFILE.technicalResumePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brutal-interactive inline-flex items-center justify-center gap-1.5 bg-[#0F294A] text-[#FAF9F6] hover:bg-[#0B0B0C] px-3.5 py-2.5 text-xs sm:text-sm font-bold min-h-[44px] whitespace-nowrap"
                  >
                    <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>ML / Tech PDF</span>
                  </a>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brutal-interactive inline-flex items-center justify-center gap-1.5 bg-white text-[#0B0B0C] px-3.5 py-2.5 text-xs sm:text-sm font-bold min-h-[44px] whitespace-nowrap"
                  >
                    <Linkedin className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brutal-interactive inline-flex items-center justify-center gap-1.5 bg-white text-[#0B0B0C] px-3.5 py-2.5 text-xs sm:text-sm font-bold min-h-[44px] whitespace-nowrap"
                  >
                    <Github className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Quiet Editorial Footer Row */}
        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/70">
          <span>
            Ananda Jana · BS-MS I2 Data Science · IISER Thiruvananthapuram
          </span>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#case-studies" className="hover:text-[#FFE600] transition-colors">
              Case Studies
            </a>
            <a href="#experience" className="hover:text-[#FFE600] transition-colors">
              Experience
            </a>
            <a href="#capabilities" className="hover:text-[#FFE600] transition-colors">
              Capabilities
            </a>
            <a
              href={PROFILE.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FFE600] transition-colors"
            >
              Resume PDF
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
