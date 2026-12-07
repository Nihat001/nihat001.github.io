import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { profile, sections } from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';

interface HeaderProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

function ThemeButton({ theme, toggleTheme }: HeaderProps) {
  return (
    <button
      className="icon-button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
    >
      {theme === 'dark' ? <Sun /> : <Moon />}
    </button>
  );
}

export function SiteHeader({ theme, toggleTheme }: HeaderProps) {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia('(min-width: 52rem)');
    const close = () => setOpen(false);
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        close();
        toggle.current?.focus();
      }
    }
    function outside(event: Event) {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      )
        close();
    }
    desktop.addEventListener('change', close);
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [open]);

  return (
    <header className="site-header" ref={header}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="container header-inner">
        <a className="brand" href="#hero" onClick={() => setOpen(false)}>
          <span className="monogram">{profile.monogram}</span>
          <span>
            {profile.name}
            <span className="sr-only">, home</span>
          </span>
        </a>
        <div className="header-controls mobile-controls">
          <ThemeButton theme={theme} toggleTheme={toggleTheme} />
          <button
            className="icon-button menu-button"
            ref={toggle}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav
          id="primary-nav"
          className="primary-nav"
          aria-label="Primary"
          data-open={open}
        >
          {Object.values(sections).map(({ id, title }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => {
                if (open) {
                  setOpen(false);
                  document.getElementById(id)?.focus({ preventScroll: true });
                }
              }}
            >
              {title}
            </a>
          ))}
        </nav>
        <div className="header-controls desktop-controls">
          <ThemeButton theme={theme} toggleTheme={toggleTheme} />
        </div>
      </div>
    </header>
  );
}
