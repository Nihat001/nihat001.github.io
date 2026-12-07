import type { Project } from './project';

export interface Profile {
  name: string;
  monogram: string;
  location: string;
  email: string;
  opportunityStatement: string;
  headline: readonly [string, string];
  introduction: string;
  social: { github: string; linkedin: string };
}

export interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  period: string;
  currentStudies?: readonly string[];
  thesis?: Project;
}

export interface ExperienceEntry {
  role: string;
  organization: string;
  location: string;
  period: string;
  description: string;
  environment: readonly { label: string; technologies: string }[];
}

export interface CertificationEntry {
  name: string;
  issuer: string;
  year: number;
  credentialUrl?: string;
}

export interface SkillCategory {
  title: string;
  examples: readonly { technologies: string; project: Project }[];
}

export interface SectionHeading {
  id: string;
  title: string;
  displayTitle?: string;
}
