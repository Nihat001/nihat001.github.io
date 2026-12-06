import { PortfolioSection } from './components/PortfolioSection';
import { sections } from './data/portfolio';
import { Education } from './sections/Education';
import { Hero } from './sections/Hero';

export function App() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-4 sm:px-8">
      <Hero />
      <PortfolioSection heading={sections.projects} />
      <PortfolioSection heading={sections.experience} />
      <Education />
      <PortfolioSection heading={sections.skills} />
      <PortfolioSection heading={sections.contact} />
    </main>
  );
}
