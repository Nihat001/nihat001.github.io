import { ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolio';
import { SocialLinks } from './SocialLinks';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-signature">
          <span className="monogram" aria-hidden="true">
            {profile.monogram}
          </span>
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
        </p>
        <SocialLinks />
        <a className="to-top" href="#hero">
          Back to top <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
