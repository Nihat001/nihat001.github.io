import { ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { profile } from '../data/portfolio';

export function SocialLinks() {
  return (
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
  );
}
