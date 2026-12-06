import type {
  EducationEntry,
  Profile,
  SectionHeading,
} from '../types/portfolio';

export const profile: Profile = {
  name: 'Nihat Masimli',
  monogram: 'NM',
  location: 'Kassel, Germany',
  headline: ['Building software.', 'Exploring systems.'],
  introduction:
    'I’m pursuing an MSc in Computer Science at the University of Kassel after my BSc at Eötvös Loránd University. My interests span software engineering, backend development, DevOps, and cloud infrastructure.',
  social: {
    github: 'https://github.com/Nihat001',
    linkedin: 'https://www.linkedin.com/in/nihat-masimli/',
  },
};

export const education: readonly EducationEntry[] = [
  {
    degree: 'MSc in Computer Science (in progress)',
    institution: 'University of Kassel',
  },
  {
    degree: 'BSc in Computer Science',
    institution: 'Eötvös Loránd University',
  },
];

export const sections = {
  projects: {
    id: 'projects',
    title: 'Projects',
    displayTitle: 'Selected Work',
  },
  experience: { id: 'experience', title: 'Experience' },
  education: { id: 'education', title: 'Education' },
  skills: { id: 'skills', title: 'Skills' },
  contact: { id: 'contact', title: 'Contact' },
} as const satisfies Record<string, SectionHeading>;
