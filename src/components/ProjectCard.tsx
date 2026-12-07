import { ArrowUpRight } from 'lucide-react';
import { useEntrance } from '../hooks/useEntrance';
import type { Project } from '../types/project';
import { ProjectDiagram } from './ProjectDiagram';

interface Props {
  project: Project;
  featured: boolean;
  onOpen: () => void;
}

export function ProjectCard({ project, featured, onOpen }: Props) {
  const entrance = useEntrance<HTMLElement>();
  const cover = project.cover ?? project.images[0]?.src;
  return (
    <article
      className={featured ? 'work-card featured-work' : 'work-card'}
      ref={entrance}
    >
      {cover ? (
        <div className="project-cover">
          <img
            src={cover}
            alt={project.images[0]?.caption ?? project.title}
            loading="lazy"
            decoding="async"
          />
        </div>
      ) : (
        project.diagram && <ProjectDiagram diagram={project.diagram} />
      )}
      <div className="work-copy">
        <p className="project-category">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="work-summary">{project.summary}</p>
        <p className="stack-line">
          {project.technologies.slice(0, 3).join(' · ')}
        </p>
        <button
          className="case-trigger"
          onClick={onOpen}
          aria-haspopup="dialog"
          aria-label={`Read case study: ${project.title}`}
        >
          Read case study <ArrowUpRight size={17} />
        </button>
      </div>
    </article>
  );
}
