import { ArrowDown, ArrowRight, MapPin } from 'lucide-react';
import { useEntrance } from '../hooks/useEntrance';
import { KnotStudy } from '../components/KnotStudy';
import { SocialLinks } from '../components/SocialLinks';
import { DownloadCV } from '../components/DownloadCV';
import { profile, sections } from '../data/portfolio';

export function Hero({ theme }: { theme: 'light' | 'dark' }) {
  const entrance = useEntrance<HTMLDivElement>();
  return (
    <section
      id="hero"
      tabIndex={-1}
      aria-labelledby="headline"
      className="hero container"
    >
      <div className="hero-copy" ref={entrance}>
        <p className="byline">
          <span aria-hidden="true" />
          {profile.name}
        </p>
        <h1 id="headline">
          {profile.headline[0]} <em>{profile.headline[1]}</em>
        </h1>
        <p className="intro">{profile.introduction}</p>
        <div className="actions">
          <a
            className="button primary-button"
            href={`#${sections.projects.id}`}
          >
            Explore My Work <ArrowDown />
          </a>
          <a
            className="button secondary-button"
            href={`#${sections.contact.id}`}
          >
            Contact Me <ArrowRight />
          </a>
          <DownloadCV />
        </div>
      </div>
      <div className="hero-art">
        <KnotStudy theme={theme} />
      </div>
      <div className="hero-meta">
        <span className="location">
          <MapPin aria-hidden="true" />
          {profile.location}
        </span>
        <SocialLinks />
      </div>
    </section>
  );
}
