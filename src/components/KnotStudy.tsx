import { useEffect, useRef } from 'react';
import { Orbit } from 'lucide-react';

import { drawKnot, type KnotFrame } from '../utils/drawKnot';

export function KnotStudy({ theme }: { theme: 'light' | 'dark' }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const surface = canvas.current;
    if (!surface) return;
    const ctx = surface.getContext('2d');
    if (!ctx) return;
    let visible = false;
    let disposed = false;
    let worker: Worker | undefined;
    let useWorker =
      typeof Worker !== 'undefined' && typeof OffscreenCanvas !== 'undefined';
    let busy = false;
    let paintedWidth = 0;
    let paintedHeight = 0;

    function fallback() {
      worker?.terminate();
      worker = undefined;
      useWorker = false;
      busy = false;
      draw();
    }

    function draw() {
      if (!visible || document.hidden || disposed || busy || !surface || !ctx)
        return;
      const { width, height } = surface.getBoundingClientRect();
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(width * ratio),
        h = Math.round(height * ratio);
      if (w === paintedWidth && h === paintedHeight) return;
      const colors = getComputedStyle(surface);
      const frame: KnotFrame = {
        width,
        height,
        ratio,
        fill: colors.borderTopColor,
        stroke: colors.color,
      };
      if (!useWorker) {
        drawKnot(ctx, frame);
        paintedWidth = w;
        paintedHeight = h;
        return;
      }
      try {
        if (!worker) {
          worker = new Worker(
            new URL('../workers/knot.worker.ts', import.meta.url),
            { type: 'module' },
          );
          worker.onerror = (event) => {
            event.preventDefault();
            fallback();
          };
          worker.onmessage = ({ data }: MessageEvent<ImageBitmap | null>) => {
            if (!data) {
              fallback();
              return;
            }
            if (!disposed && visible && !document.hidden) {
              surface!.width = paintedWidth = data.width;
              surface!.height = paintedHeight = data.height;
              ctx!.drawImage(data, 0, 0);
            }
            data.close();
            busy = false;
            draw(); // If resized during rendering, request only the latest size.
          };
        }
        busy = true;
        worker.postMessage(frame);
      } catch {
        fallback();
      }
    }
    const observer = new ResizeObserver(draw);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      draw();
    });
    observer.observe(surface);
    visibility.observe(surface);
    document.addEventListener('visibilitychange', draw);
    return () => {
      disposed = true;
      worker?.terminate();
      observer.disconnect();
      visibility.disconnect();
      document.removeEventListener('visibilitychange', draw);
    };
  }, [theme]);

  return (
    <figure className="knot-study">
      <div className="plot" aria-hidden="true">
        <div className="plot-grid" />
        <canvas ref={canvas} />
        <i className="register top-left" />
        <i className="register top-right" />
        <i className="register bottom-left" />
        <i className="register bottom-right" />
        <span className="plot-axis">
          <i />x
        </span>
      </div>
      <figcaption>
        <span>
          <Orbit size={15} aria-hidden="true" /> Torus knot
        </span>
        <span>p = 2, q = 3</span>
      </figcaption>
    </figure>
  );
}
