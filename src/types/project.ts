export interface ProjectImage {
  src: string;
  title: string;
  caption: string;
  width: number;
  height: number;
}

export interface ProjectDiagram {
  kind: 'route' | 'pipeline';
  labels: readonly [string, string, string];
  description: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  summary: string;
  context: string;
  technologies: readonly string[];
  features: readonly string[];
  architecture: string;
  decision: string;
  repository: string;
  diagram?: ProjectDiagram;
  cover?: string;
  images: readonly ProjectImage[];
}
