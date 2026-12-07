import { useRef, useState } from 'react';
import { ArrowUpRight, Copy } from 'lucide-react';
import { DownloadCV } from '../components/DownloadCV';
import { PortfolioSection } from '../components/PortfolioSection';
import { SocialLinks } from '../components/SocialLinks';
import { profile, sections } from '../data/portfolio';

export function Contact() {
  const address = useRef<HTMLSpanElement>(null);
  const [feedback, setFeedback] = useState('');

  async function copyEmail() {
    setFeedback('');
    try {
      await navigator.clipboard.writeText(profile.email);
      setFeedback('Email address copied.');
    } catch {
      const selection = window.getSelection();
      if (address.current && selection) {
        const range = document.createRange();
        range.selectNodeContents(address.current);
        selection.removeAllRanges();
        selection.addRange(range);
        setFeedback('Address selected. Use your device’s Copy command.');
      } else {
        setFeedback('Select the email address to copy it manually.');
      }
    }
  }

  return (
    <PortfolioSection heading={sections.contact}>
      <div className="contact-layout">
        <div className="contact-intro">
          <p>{profile.opportunityStatement}</p>
          <SocialLinks />
        </div>
        <div className="contact-email">
          <p className="record-meta">Email</p>
          <a className="email-address" href={`mailto:${profile.email}`}>
            <span ref={address}>{profile.email}</span>
            <ArrowUpRight aria-hidden="true" />
          </a>
          <div className="contact-actions">
            <button
              type="button"
              className="button secondary-button"
              onClick={copyEmail}
            >
              <Copy /> Copy email
            </button>
            <DownloadCV />
          </div>
          <p className="copy-status" role="status">
            {feedback}
          </p>
        </div>
      </div>
    </PortfolioSection>
  );
}
