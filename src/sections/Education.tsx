import { GraduationCap } from 'lucide-react';
import { PortfolioSection } from '../components/PortfolioSection';
import { education, sections } from '../data/portfolio';

export function Education() {
  return (
    <PortfolioSection heading={sections.education}>
      <ul className="space-y-3">
        {education.map(({ degree, institution }) => (
          <li key={institution} className="flex items-start gap-2">
            <GraduationCap
              aria-hidden="true"
              size={18}
              className="mt-1 shrink-0 text-muted"
            />
            <div>
              <p>{degree}</p>
              <p className="text-muted">{institution}</p>
            </div>
          </li>
        ))}
      </ul>
    </PortfolioSection>
  );
}
