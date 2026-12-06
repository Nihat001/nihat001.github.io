import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

const systemScheme = '(prefers-color-scheme: dark)';
const storageKey = 'portfolio-theme';

function currentTheme(): Theme {
  const override = document.documentElement.dataset.theme;
  if (override === 'light' || override === 'dark') return override;
  return window.matchMedia(systemScheme).matches ? 'dark' : 'light';
}

function applyPreference(value: string | null) {
  const root = document.documentElement;
  if (value === 'light' || value === 'dark') {
    root.dataset.theme = value;
    root.style.colorScheme = value;
  } else {
    delete root.dataset.theme;
    root.style.removeProperty('color-scheme');
  }
}

export function useTheme() {
  const [theme, setTheme] = useState(currentTheme);

  useEffect(() => {
    const system = window.matchMedia(systemScheme);
    const sync = () => setTheme(currentTheme());
    const onStorage = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) {
        applyPreference(event.newValue);
        sync();
      }
    };
    system.addEventListener('change', sync);
    window.addEventListener('storage', onStorage);
    sync();
    return () => {
      system.removeEventListener('change', sync);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  function toggleTheme() {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    applyPreference(next);
    setTheme(next);
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      // The selection still applies to this page.
    }
  }

  return { theme, toggleTheme };
}
