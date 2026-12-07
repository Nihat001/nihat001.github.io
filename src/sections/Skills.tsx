import { CaseStudyReference } from '../components/CaseStudyReference';
import { PortfolioSection } from '../components/PortfolioSection';
import { sections, skillCategories } from '../data/portfolio';
import type { Project } from '../types/project';

export function Skills({ onOpen }: { onOpen: (project: Project) => void }) {
  return (
    <PortfolioSection heading={sections.skills}>
      <div className="skill-grid">
        {skillCategories.map((category) => (
          <article key={category.title} className="skill-group">
            <h3>{category.title}</h3>
            <ul>
              {category.examples.map((example) => (
                <li key={example.technologies}>
                  <span>{example.technologies}</span>
                  <CaseStudyReference
                    project={example.project}
                    onOpen={onOpen}
                  />
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </PortfolioSection>
  );
}
