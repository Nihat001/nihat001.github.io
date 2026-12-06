import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  MapPin,
} from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import { KnotStudy } from '../components/KnotStudy';
import { profile, sections } from '../data/portfolio';

export function Hero({ theme }: { theme: 'light' | 'dark' }) {
  const reduced = useReducedMotion();
  return (
    <section id="hero" aria-labelledby="headline" className="hero container">
      <m.div
        className="hero-copy"
        initial={reduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.38 }}
      >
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
        </div>
      </m.div>
      <m.div
        className="hero-art"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45 }}
      >
        <KnotStudy theme={theme} />
      </m.div>
      <div className="hero-meta">
        <span className="location">
          <MapPin aria-hidden="true" />
          {profile.location}
        </span>
        <div className="socials">
          <a href={profile.social.github}>
            <Github />
            GitHub
            <ArrowUpRight />
          </a>
          <a href={profile.social.linkedin}>
            <Linkedin />
            LinkedIn
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
