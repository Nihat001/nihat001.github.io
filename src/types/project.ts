export interface ProjectImage {
  group?: string;
  src: string;
  title: string;
  caption: string;
  width: number;
  height: number;
}

interface Illustration {
  kind: 'route' | 'pipeline';
  labels: readonly [string, string, string];
  description: string;
}

export type ProjectDiagram =
  | Illustration
  | {
      kind: 'architecture';
      entry: string;
      gateway: string;
      paths: readonly { label: string; detail: string }[];
    };

export interface Project {
  id: string;
  title: string;
  category: string;
  summary: string;
  context: string;
  problem?: string;
  notes?: readonly { heading: string; text: string }[];
  technologies: readonly string[];
  features: readonly string[];
  architecture: string;
  decision: string;
  repository: string;
  diagram?: ProjectDiagram;
  cover?: string;
  images: readonly ProjectImage[];
}
