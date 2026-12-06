import { useEffect, useState } from 'react';
import { sections } from '../data/portfolio';

export function useActiveSection() {
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const targets = Object.values(sections).map(({ id }) =>
      document.getElementById(id),
    );
    const header = document.querySelector('header');
    let frame = 0;
    function update() {
      frame = 0;
      const threshold = (header?.getBoundingClientRect().bottom ?? 0) + 32;
      let current = 'hero';
      for (const section of targets) {
        if (section && section.getBoundingClientRect().top <= threshold) {
          current = section.id;
        }
      }
      setActive(current);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return active;
}
