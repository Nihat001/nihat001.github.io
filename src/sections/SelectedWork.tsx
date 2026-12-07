import { PortfolioSection } from '../components/PortfolioSection';
import { ProjectCard } from '../components/ProjectCard';
import { sections } from '../data/portfolio';
import { projects } from '../data/projects';
import type { Project } from '../types/project';
import '../styles/projects.css';

export function SelectedWork({
  onOpen,
}: {
  onOpen: (project: Project) => void;
}) {
  return (
    <PortfolioSection heading={sections.projects}>
      <div className="work-grid">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            featured={i === 0}
            onOpen={() => onOpen(project)}
          />
        ))}
      </div>
    </PortfolioSection>
  );
}
