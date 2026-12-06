export interface Profile {
  name: string;
  introduction: string;
  interests: readonly string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
}

export interface SectionHeading {
  id: string;
  title: string;
}
