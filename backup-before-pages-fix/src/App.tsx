/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CaseStudiesSection, ProjectFilterOption } from './components/CaseStudiesSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PrdModal } from './components/PrdModal';
import { QuickProjectsModal } from './components/QuickProjectsModal';
import { QuietPagerDetailsModal } from './components/QuietPagerDetailsModal';
import { SkillProjectsModal } from './components/SkillProjectsModal';
import { CaseStudy, MajorSkill } from './data/portfolioData';
import { THEME_CLASSES } from './theme/cardTheme';

export default function App() {
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [selectedSheetId, setSelectedSheetId] = useState<string | undefined>(undefined);
  const [prdStudy, setPrdStudy] = useState<CaseStudy | null>(null);
  const [walkthroughStudy, setWalkthroughStudy] = useState<CaseStudy | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<MajorSkill | null>(null);
  const [quickProjectsOpen, setQuickProjectsOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<ProjectFilterOption>('all');
  const [expandedTechIds, setExpandedTechIds] = useState<Record<string, boolean>>({});
  const [highlightedProjectIds, setHighlightedProjectIds] = useState<string[]>([]);
  const [highlightedExperienceId, setHighlightedExperienceId] = useState<string | null>(null);

  const handleSelectStudy = (study: CaseStudy, initialSheetId?: string) => {
    setSelectedStudy(study);
    setSelectedSheetId(initialSheetId);
  };

  const handleCloseModal = () => {
    setSelectedStudy(null);
    setSelectedSheetId(undefined);
  };

  const handleToggleTechExpand = (studyId: string) => {
    setExpandedTechIds((prev) => ({
      ...prev,
      [studyId]: !prev[studyId],
    }));
  };

  const navigateAndOpenProject = (project: CaseStudy) => {
    setSelectedSkill(null);
    setQuickProjectsOpen(false);
    setProjectFilter('all');

    if (project.category === 'systems') {
      setExpandedTechIds((prev) => ({
        ...prev,
        [project.id]: true,
      }));
    }

    setHighlightedProjectIds([project.id]);
    window.setTimeout(() => {
      setHighlightedProjectIds((current) =>
        current.length === 1 && current[0] === project.id ? [] : current
      );
    }, 2200);

    window.setTimeout(() => {
      const el = document.getElementById(`project-${project.id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      if (project.category === 'product') {
        window.setTimeout(() => {
          handleSelectStudy(project);
        }, 260);
      }
    }, 90);
  };

  const handleSelectIiserTvm = () => {
    setProjectFilter('systems');
    const iiserProjectIds = ['moonknight-cv', 'traffic-forecasting'];
    setHighlightedProjectIds(iiserProjectIds);
    window.setTimeout(() => {
      setHighlightedProjectIds((current) =>
        current.join(',') === iiserProjectIds.join(',') ? [] : current
      );
    }, 2600);

    window.setTimeout(() => {
      const target =
        document.getElementById('project-moonknight-cv') ||
        document.getElementById('case-studies');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 90);
  };

  const handleSelectIitDhanbad = () => {
    const expId = 'iit-dhanbad';
    setHighlightedExperienceId(expId);
    window.setTimeout(() => {
      setHighlightedExperienceId((current) => (current === expId ? null : current));
    }, 2600);

    window.setTimeout(() => {
      const target =
        document.getElementById('experience-iit-dhanbad') ||
        document.getElementById('experience');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);
  };

  const handleJumpToSection = (sectionId: string) => {
    setSelectedSkill(null);
    setQuickProjectsOpen(false);
    window.setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 80);
  };

  const handleExploreWork = () => {
    const el = document.getElementById('case-studies');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen flex flex-col ${THEME_CLASSES.pageBg} text-[#0B0B0C]`}>
      <Navbar />
      <main className="flex-1">
        <HeroSection
          onExploreWork={handleExploreWork}
          onOpenQuickProjects={() => setQuickProjectsOpen(true)}
          onSelectSkill={(skill) => setSelectedSkill(skill)}
          onSelectIiserTvm={handleSelectIiserTvm}
          onSelectIitDhanbad={handleSelectIitDhanbad}
        />
        <CaseStudiesSection
          filter={projectFilter}
          onFilterChange={setProjectFilter}
          expandedTechIds={expandedTechIds}
          highlightedProjectIds={highlightedProjectIds}
          onToggleTechExpand={handleToggleTechExpand}
          onSelectStudy={handleSelectStudy}
          onOpenPrd={(study) => setPrdStudy(study)}
          onOpenWalkthrough={(study) => setWalkthroughStudy(study)}
        />
        <ExperienceSection highlightedExperienceId={highlightedExperienceId} />
        <CapabilitiesSection />
      </main>
      <ContactFooter />
      <CaseStudyModal
        study={selectedStudy}
        initialSheetId={selectedSheetId}
        onClose={handleCloseModal}
        onOpenPrd={(study) => {
          handleCloseModal();
          setPrdStudy(study);
        }}
        onOpenWalkthrough={(study) => {
          handleCloseModal();
          setWalkthroughStudy(study);
        }}
      />
      <PrdModal
        study={prdStudy}
        onClose={() => setPrdStudy(null)}
        onOpenCaseStudy={(study) => {
          setPrdStudy(null);
          handleSelectStudy(study);
        }}
        onOpenWalkthrough={(study) => {
          setPrdStudy(null);
          setWalkthroughStudy(study);
        }}
      />
      <QuietPagerDetailsModal
        study={walkthroughStudy}
        onClose={() => setWalkthroughStudy(null)}
        onOpenCaseStudy={(study) => {
          setWalkthroughStudy(null);
          handleSelectStudy(study);
        }}
        onOpenPrd={(study) => {
          setWalkthroughStudy(null);
          setPrdStudy(study);
        }}
      />
      <QuickProjectsModal
        isOpen={quickProjectsOpen}
        onClose={() => setQuickProjectsOpen(false)}
        onSelectProject={navigateAndOpenProject}
        onJumpToSection={handleJumpToSection}
      />
      <SkillProjectsModal
        skill={selectedSkill}
        onClose={() => setSelectedSkill(null)}
        onOpenProject={navigateAndOpenProject}
        onJumpToExperience={() => handleJumpToSection('experience')}
      />
    </div>
  );
}
