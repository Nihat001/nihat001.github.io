import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../types/project';

export function CaseStudyReference({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (project: Project) => void;
}) {
  return (
    <button
      type="button"
      className="case-reference"
      aria-haspopup="dialog"
      aria-label={`Read the ${project.title} case study`}
      onClick={() => onOpen(project)}
    >
      {project.title}
      <ArrowUpRight size={14} aria-hidden="true" />
    </button>
  );
}
