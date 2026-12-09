import type {
  CertificationEntry,
  EducationEntry,
  ExperienceEntry,
  Profile,
  SectionHeading,
  SkillCategory,
} from '../types/portfolio';
import { projectCatalog } from './projects';
import { identity, universities } from './identity';

export const profile: Profile = {
  ...identity,
  email: 'masimlinihat@gmail.com',
  opportunityStatement:
    'I’m open to software engineering, backend development, and DevOps opportunities in Germany, including internships and working student roles.',
  headline: ['Building software.', 'Exploring systems.'],
  introduction:
    'I’m pursuing an MSc in Computer Science at the University of Kassel after my BSc at Eötvös Loránd University. My interests span software engineering, backend development, DevOps, and cloud infrastructure.',
};

export const about = {
  lead: 'I’m interested in the decisions behind a working system.',
  detail:
    'In hotel IT, I saw how everyday work depends on reliable infrastructure. My thesis gave me a chance to design for that kind of uncertainty. What should a travel planner show when a forecast changes or a provider has no data? As a Computer Science MSc student in Kassel, I’m interested in both the backend logic and the DevOps and cloud infrastructure that keep a service running.',
};

export const education: readonly EducationEntry[] = [
  {
    degree: 'MSc Computer Science',
    institution: universities.current,
    location: 'Germany',
    period: '2026–Present',
    currentStudies: [
      'Parallel programming',
      'Software verification',
      'Internet and systems security',
      'Cryptography engineering',
    ],
  },
  {
    degree: 'BSc Computer Science',
    institution: universities.completed,
    location: 'Budapest, Hungary',
    period: 'Completed in 2026',
    thesis: projectCatalog.viamora,
  },
];

export const experience: readonly ExperienceEntry[] = [
  {
    role: 'IT Assistant',
    organization: 'Matild Palace',
    location: 'Budapest, Hungary',
    period: '2021–2023',
    description:
      'Working in hotel IT gave me exposure to infrastructure and technical support across virtualized systems, Linux environments, and hospitality software.',
    environment: [
      { label: 'Virtualization', technologies: 'VMware' },
      { label: 'Operating systems', technologies: 'Ubuntu and CentOS' },
      { label: 'Property management', technologies: 'Oracle OPERA PMS' },
      { label: 'Point of sale', technologies: 'MICROS POS' },
    ],
  },
];

export const certifications: readonly CertificationEntry[] = [
  {
    name: 'IBM Full Stack Software Developer Professional Certificate',
    issuer: 'IBM',
    year: 2024,
  },
];

const { viamora, aether, 'mini-transport-tycoon': transport } = projectCatalog;
export const skillCategories: readonly SkillCategory[] = [
  {
    title: 'Programming languages',
    examples: [
      { technologies: 'Python', project: aether },
      { technologies: 'JavaScript', project: viamora },
      { technologies: 'Java', project: transport },
    ],
  },
  {
    title: 'Backend development and APIs',
    examples: [
      { technologies: 'FastAPI · REST endpoints', project: viamora },
      { technologies: 'Sensor data ingestion and validation', project: aether },
    ],
  },
  {
    title: 'Frontend development',
    examples: [
      { technologies: 'React · Vite', project: viamora },
      { technologies: 'JavaFX desktop interfaces', project: transport },
    ],
  },
  {
    title: 'Databases',
    examples: [
      {
        technologies: 'PostgreSQL · SQLAlchemy ORM · Alembic migrations',
        project: viamora,
      },
    ],
  },
  {
    title: 'Infrastructure and DevOps',
    examples: [
      {
        technologies: 'Docker Compose for local API and database services',
        project: viamora,
      },
    ],
  },
  {
    title: 'Software engineering tools and practices',
    examples: [
      { technologies: 'API testing with pytest', project: viamora },
      { technologies: 'Maven builds · JUnit 5 tests', project: transport },
    ],
  },
];

export const sections = {
  projects: {
    id: 'projects',
    title: 'Projects',
    displayTitle: 'Selected Work',
  },
  about: { id: 'about', title: 'About', displayTitle: 'About me' },
  experience: { id: 'experience', title: 'Experience' },
  education: { id: 'education', title: 'Education' },
  skills: { id: 'skills', title: 'Skills', displayTitle: 'Technical Skills' },
  contact: { id: 'contact', title: 'Contact' },
} as const satisfies Record<string, SectionHeading>;
