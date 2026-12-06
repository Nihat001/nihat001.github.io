import { ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import type { Project } from '../types/project';
import { ProjectDiagram } from './ProjectDiagram';

interface Props {
  project: Project;
  featured: boolean;
  onOpen: () => void;
}

export function ProjectCard({ project, featured, onOpen }: Props) {
  const reduced = useReducedMotion();
  const cover = project.cover ?? project.images[0]?.src;
  return (
    <m.article
      className={featured ? 'work-card featured-work' : 'work-card'}
      initial={reduced ? false : { y: 7 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.3 }}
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
          aria-label={`Read the ${project.title} case study`}
        >
          Read case study <ArrowUpRight size={17} />
        </button>
      </div>
    </m.article>
  );
}
