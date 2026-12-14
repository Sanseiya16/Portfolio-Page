/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CertificationsSection } from './components/CertificationsSection';
import { CvModal } from './components/CvModal';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import type { ProjectItem } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <div className={cvModalOpen ? 'no-print' : ''}>
        <Navbar onOpenCv={() => setCvModalOpen(true)} />

        <main>
          <HeroSection onOpenCv={() => setCvModalOpen(true)} />
          <ExperienceSection />
          <ProjectsSection onSelectProject={(project) => setSelectedProject(project)} />
          <SkillsSection />
          <CertificationsSection />
        </main>

        <Footer onOpenCv={() => setCvModalOpen(true)} />
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CvModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
      />
    </div>
  );
}
