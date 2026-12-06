import { useEffect, useRef } from 'react';
import { Orbit } from 'lucide-react';

type Point = { x: number; y: number; z: number };
const tau = Math.PI * 2;

// Wrap a circular tube around a (2, 3) torus knot, then project it orthographically.
function meshPoint(u: number, v: number): Point {
  const c = Math.cos(2 * u),
    s = Math.sin(2 * u);
  const a = Math.cos(3 * u),
    b = Math.sin(3 * u);
  const radius = 1.24 + 0.65 * a;
  const tx = -1.95 * b * c - 2 * radius * s;
  const ty = -1.95 * b * s + 2 * radius * c;
  const tz = 1.95 * a;
  const length = Math.hypot(tx, ty, tz);
  const nx = a * c,
    ny = a * s,
    nz = b;
  const across = 0.38 * Math.cos(v),
    around = (0.38 * Math.sin(v)) / length;
  const x = radius * c + across * nx + around * (ty * nz - tz * ny);
  const y = radius * s + across * ny + around * (tz * nx - tx * nz);
  const z = 0.65 * b + across * nz + around * (tx * ny - ty * nx);
  const height = y * Math.cos(0.82) - z * Math.sin(0.82);
  return {
    x: x * Math.cos(0.34) - height * Math.sin(0.34),
    y: x * Math.sin(0.34) + height * Math.cos(0.34),
    z: y * Math.sin(0.82) + z * Math.cos(0.82),
  };
}

function createMesh() {
  const rings = 132,
    sides = 18;
  const faces = [];
  for (let i = 0; i < rings; i++) {
    for (let j = 0; j < sides; j++) {
      const points = [
        meshPoint((tau * i) / rings, (tau * j) / sides),
        meshPoint((tau * (i + 1)) / rings, (tau * j) / sides),
        meshPoint((tau * (i + 1)) / rings, (tau * (j + 1)) / sides),
        meshPoint((tau * i) / rings, (tau * (j + 1)) / sides),
      ];
      const depth = points.reduce((sum, point) => sum + point.z, 0) / 4;
      faces.push({ points, depth });
    }
  }
  return faces.sort((left, right) => left.depth - right.depth);
}

const mesh = createMesh();
const vertices = mesh.flatMap(({ points }) => points);
const bounds = {
  left: Math.min(...vertices.map((p) => p.x)),
  right: Math.max(...vertices.map((p) => p.x)),
  top: Math.max(...vertices.map((p) => p.y)),
  bottom: Math.min(...vertices.map((p) => p.y)),
};

export function KnotStudy({ theme }: { theme: 'light' | 'dark' }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const surface = canvas.current;
    if (!surface) return;
    const ctx = surface.getContext('2d');
    if (!ctx) return;
    function draw() {
      if (!surface || !ctx) return;
      const { width, height } = surface.getBoundingClientRect();
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      surface.width = Math.round(width * ratio);
      surface.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const scale = Math.min(
        (width * 0.82) / (bounds.right - bounds.left),
        (height * 0.82) / (bounds.top - bounds.bottom),
      );
      ctx.translate(
        width / 2 - ((bounds.right + bounds.left) * scale) / 2,
        height / 2 + ((bounds.top + bounds.bottom) * scale) / 2,
      );
      const colors = getComputedStyle(surface);
      ctx.fillStyle = colors.borderTopColor;
      ctx.strokeStyle = colors.color;
      ctx.lineWidth = Math.max(0.6, scale * 0.0085);
      ctx.lineJoin = 'round';
      for (const { points, depth } of mesh) {
        ctx.beginPath();
        points.forEach(({ x, y }, index) => {
          if (index === 0) ctx.moveTo(x * scale, -y * scale);
          else ctx.lineTo(x * scale, -y * scale);
        });
        ctx.closePath();
        ctx.globalAlpha = 1;
        ctx.fill();
        ctx.globalAlpha = Math.min(1, Math.max(0.26, 0.62 + depth * 0.24));
        ctx.stroke();
      }
    }
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(surface);
    return () => observer.disconnect();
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
