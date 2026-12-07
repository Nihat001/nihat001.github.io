import { animate } from 'motion/mini';
import { useEffect, useRef } from 'react';

/** A one-time entrance. Content stays readable before the animation starts. */
export function useEntrance<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let finished = false;
    let animation: ReturnType<typeof animate> | undefined;

    function update() {
      if (!element || finished) return;
      if (preference.matches) {
        finished = true;
        animation?.cancel();
      } else if (document.hidden || !visible) {
        animation?.pause();
      } else if (animation) {
        animation.play();
      } else {
        animation = animate(
          element,
          { translate: ['0 7px', '0 0'] },
          {
            duration: 0.3,
            ease: 'easeOut',
            onComplete: () => {
              finished = true;
            },
          },
        );
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      update();
    });
    observer.observe(element);
    preference.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
      animation?.cancel();
    };
  }, []);
  return ref;
}
