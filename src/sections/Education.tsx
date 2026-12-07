import { CaseStudyReference } from '../components/CaseStudyReference';
import { Certification } from '../components/Certification';
import { PortfolioSection } from '../components/PortfolioSection';
import { certifications, education, sections } from '../data/portfolio';
import type { Project } from '../types/project';

export function Education({ onOpen }: { onOpen: (project: Project) => void }) {
  return (
    <PortfolioSection heading={sections.education}>
      <div className="education-layout">
        <div className="degree-list">
          {education.map((entry) => (
            <article key={entry.degree} className="degree-record">
              <p className="record-meta">{entry.period}</p>
              <h3>{entry.degree}</h3>
              <p className="affiliation">
                {entry.institution} <span>· {entry.location}</span>
              </p>
              {entry.currentStudies && (
                <div className="degree-detail">
                  <h4>Current academic focus</h4>
                  <ul className="study-areas">
                    {entry.currentStudies.map((area) => (
                      <li key={area}>{area}</li>
                    ))}
                  </ul>
                </div>
              )}
              {entry.thesis && (
                <p className="thesis-reference">
                  Bachelor’s thesis{' '}
                  <CaseStudyReference project={entry.thesis} onOpen={onOpen} />
                </p>
              )}
            </article>
          ))}
        </div>
        <div className="academic-credentials">
          <h3>Certifications</h3>
          {certifications.map((item) => (
            <Certification key={item.name} credential={item} />
          ))}
        </div>
      </div>
    </PortfolioSection>
  );
}
