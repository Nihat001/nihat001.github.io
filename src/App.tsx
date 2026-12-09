import { useState } from 'react';
import { ProjectDetail } from './components/ProjectDetail';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { useTheme } from './hooks/useTheme';
import { Contact } from './sections/Contact';
import { About } from './sections/About';
import { Education } from './sections/Education';
import { Hero } from './sections/Hero';
import { SelectedWork } from './sections/SelectedWork';
import { Experience } from './sections/Experience';
import { Skills } from './sections/Skills';
import type { Project } from './types/project';
import './styles/background.css';
import './styles/contact.css';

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
          <About />
          <Experience />
          <Education onOpen={setSelectedProject} />
          <Skills onOpen={setSelectedProject} />
          <Contact />
        </div>
      </main>
      <SiteFooter />
      {selectedProject && (
        <ProjectDetail
          project={selectedProject}
          onDismiss={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}
