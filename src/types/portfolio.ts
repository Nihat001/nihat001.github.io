export interface Profile {
  name: string;
  monogram: string;
  location: string;
  headline: readonly [string, string];
  introduction: string;
  social: { github: string; linkedin: string };
}

export interface EducationEntry {
  degree: string;
  institution: string;
}

export interface SectionHeading {
  id: string;
  title: string;
  displayTitle?: string;
}
