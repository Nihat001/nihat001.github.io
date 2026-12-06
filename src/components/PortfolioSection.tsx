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
      className="space-y-3 border-t border-divider py-6"
    >
      <h2 id={headingId} className="text-xl font-semibold">
        {heading.title}
      </h2>
      {children}
    </section>
  );
}
