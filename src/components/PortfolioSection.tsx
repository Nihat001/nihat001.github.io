import type { ReactNode } from 'react';
import type { SectionHeading } from '../types/portfolio';

interface PortfolioSectionProps {
  heading: SectionHeading;
  children?: ReactNode;
}

export function PortfolioSection({ heading, children }: PortfolioSectionProps) {
  const headingId = `${heading.id}-heading`;

  return (
    <section
      id={heading.id}
      aria-labelledby={headingId}
      tabIndex={-1}
      className="portfolio-section"
    >
      <h2 id={headingId}>{heading.displayTitle ?? heading.title}</h2>
      {children}
    </section>
  );
}
