import { PortfolioSection } from '../components/PortfolioSection';
import { experience, sections } from '../data/portfolio';

export function Experience() {
  return (
    <PortfolioSection heading={sections.experience}>
      <ol className="experience-timeline">
        {experience.map((entry) => (
          <li className="experience-record" key={entry.organization}>
            <p className="record-period">{entry.period}</p>
            <div className="employment">
              <h3>{entry.role}</h3>
              <p className="affiliation">
                {entry.organization} <span>· {entry.location}</span>
              </p>
              <p className="role-description">{entry.description}</p>
            </div>
            <dl className="environment">
              {entry.environment.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.technologies}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ol>
    </PortfolioSection>
  );
}
