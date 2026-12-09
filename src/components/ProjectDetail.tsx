import { Github } from 'lucide-react';
import type { Project } from '../types/project';
import { ProjectDiagram } from './ProjectDiagram';
import { ProjectDialog } from './ProjectDialog';
import { ProjectGallery } from './ProjectGallery';

export function ProjectDetail({
  project,
  onDismiss,
}: {
  project: Project;
  onDismiss: () => void;
}) {
  const titleId = `case-${project.id}`;
  return (
    <ProjectDialog
      titleId={titleId}
      closeLabel="Close case study"
      onDismiss={onDismiss}
    >
      <article className="case-content">
        <p className="project-category">{project.category}</p>
        <h2 id={titleId}>{project.title}</h2>
        <p className="case-lead">{project.summary}</p>
        {project.problem && (
          <>
            <h3>The planning problem</h3>
            <p>{project.problem}</p>
            <h3>Project context</h3>
          </>
        )}
        <p>{project.context}</p>
        <a className="case-repo" href={project.repository}>
          <Github size={17} /> View GitHub repository
        </a>
        <h3>Technology stack</h3>
        <ul className="tech-list">
          {project.technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
        {project.images.length > 0 && (
          <ProjectGallery images={project.images} />
        )}
        <h3>Implemented features</h3>
        <ul className="feature-list">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <h3>Architecture</h3>
        <p>{project.architecture}</p>
        {project.diagram && <ProjectDiagram diagram={project.diagram} />}
        <h3>Engineering decision</h3>
        <p>{project.decision}</p>
        {project.notes?.map(({ heading, text }) => (
          <section key={heading}>
            <h3>{heading}</h3>
            <p>{text}</p>
          </section>
        ))}
      </article>
    </ProjectDialog>
  );
}
