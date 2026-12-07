import { useState } from 'react';
import { ProjectDetail } from './components/ProjectDetail';
import { PortfolioSection } from './components/PortfolioSection';
import { SiteHeader } from './components/SiteHeader';
import { useTheme } from './hooks/useTheme';
import { sections } from './data/portfolio';
import { Education } from './sections/Education';
import { Hero } from './sections/Hero';
import { SelectedWork } from './sections/SelectedWork';
import { Experience } from './sections/Experience';
import { Skills } from './sections/Skills';
import type { Project } from './types/project';
import './styles/background.css';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  return (
    <>
      <SiteHeader theme={theme} toggleTheme={toggleTheme} />
      <main id="main" tabIndex={-1}>
        <Hero theme={theme} />
        <div className="section-list container">
          <SelectedWork onOpen={setSelectedProject} />
          <Experience />
          <Education onOpen={setSelectedProject} />
          <Skills onOpen={setSelectedProject} />
          <PortfolioSection heading={sections.contact} />
        </div>
      </main>
      {selectedProject && (
        <ProjectDetail
          project={selectedProject}
          onDismiss={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}
