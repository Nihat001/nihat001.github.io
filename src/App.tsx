import { PortfolioSection } from './components/PortfolioSection';
import { SiteHeader } from './components/SiteHeader';
import { useTheme } from './hooks/useTheme';
import { sections } from './data/portfolio';
import { Education } from './sections/Education';
import { Hero } from './sections/Hero';
import { SelectedWork } from './sections/SelectedWork';

export function App() {
  const { theme, toggleTheme } = useTheme();
  return (
    <>
      <SiteHeader theme={theme} toggleTheme={toggleTheme} />
      <main id="main" tabIndex={-1}>
        <Hero theme={theme} />
        <div className="section-list container">
          <SelectedWork />
          <PortfolioSection heading={sections.experience} />
          <Education />
          <PortfolioSection heading={sections.skills} />
          <PortfolioSection heading={sections.contact} />
        </div>
      </main>
    </>
  );
}
