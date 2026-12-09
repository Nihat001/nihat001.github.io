import { PortfolioSection } from '../components/PortfolioSection';
import { about, profile, sections } from '../data/portfolio';

const portraits = import.meta.glob<string>(
  '../assets/profile/nihat-masimli.webp',
  {
    eager: true,
    import: 'default',
    query: '?url&no-inline',
  },
);
const [portrait] = Object.values(portraits);

export function About() {
  return (
    <PortfolioSection heading={sections.about}>
      <div className="about-copy">
        <p className="about-lead">{about.lead}</p>
        <p>{about.detail}</p>
        {portrait && (
          <img
            src={portrait}
            alt={profile.name}
            width={240}
            height={300}
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
    </PortfolioSection>
  );
}
