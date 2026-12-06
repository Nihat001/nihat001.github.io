import { useState } from 'react';
import { PortfolioSection } from '../components/PortfolioSection';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectDetail } from '../components/ProjectDetail';
import { sections } from '../data/portfolio';
import { projects } from '../data/projects';
import type { Project } from '../types/project';
import '../styles/projects.css';

export function SelectedWork() {
  const [selected, setSelected] = useState<Project | null>(null);
  return (
    <PortfolioSection heading={sections.projects}>
      <div className="work-grid">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            featured={i === 0}
            onOpen={() => setSelected(project)}
          />
        ))}
      </div>
      {selected && (
        <ProjectDetail project={selected} onDismiss={() => setSelected(null)} />
      )}
    </PortfolioSection>
  );
}
