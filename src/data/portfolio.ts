import type {
  EducationEntry,
  Profile,
  SectionHeading,
} from '../types/portfolio';

export const profile: Profile = {
  name: 'Nihat Masimli',
  introduction: 'Computer Science MSc student at the University of Kassel.',
  interests: [
    'software engineering',
    'backend development',
    'DevOps',
    'cloud technologies',
  ],
};

export const education: readonly EducationEntry[] = [
  {
    degree: 'MSc in Computer Science (in progress)',
    institution: 'University of Kassel',
  },
  { degree: 'BSc', institution: 'Eötvös Loránd University' },
];

export const sections = {
  projects: { id: 'projects', title: 'Projects' },
  experience: { id: 'experience', title: 'Experience' },
  education: { id: 'education', title: 'Education' },
  skills: { id: 'skills', title: 'Skills' },
  contact: { id: 'contact', title: 'Contact' },
} as const satisfies Record<string, SectionHeading>;
