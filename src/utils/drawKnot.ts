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
  const vertices = Array.from({ length: rings }, (_, i) =>
    Array.from({ length: sides }, (_, j) =>
      meshPoint((tau * i) / rings, (tau * j) / sides),
    ),
  );
  const bounds = {
    left: Infinity,
    right: -Infinity,
    top: -Infinity,
    bottom: Infinity,
  };
  for (let i = 0; i < rings; i++) {
    // Both indices wrap within the rectangular mesh allocated above.
    const ring = vertices[i]!;
    const next = vertices[(i + 1) % rings]!;
    for (let j = 0; j < sides; j++) {
      const { x, y } = ring[j]!;
      bounds.left = Math.min(bounds.left, x);
      bounds.right = Math.max(bounds.right, x);
      bounds.top = Math.max(bounds.top, y);
      bounds.bottom = Math.min(bounds.bottom, y);
      const k = (j + 1) % sides;
      const points = [ring[j]!, next[j]!, next[k]!, ring[k]!];
      const depth = points.reduce((sum, point) => sum + point.z, 0) / 4;
      faces.push({ points, depth });
    }
  }
  return {
    faces: faces.sort((left, right) => left.depth - right.depth),
    bounds,
  };
}

let mesh: ReturnType<typeof createMesh> | undefined;

export interface KnotFrame {
  width: number;
  height: number;
  ratio: number;
  fill: string;
  stroke: string;
}

export function drawKnot(
  ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D,
  { width, height, ratio, fill, stroke }: KnotFrame,
) {
  ctx.canvas.width = Math.round(width * ratio);
  ctx.canvas.height = Math.round(height * ratio);
  const { faces, bounds } = (mesh ??= createMesh());
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  const scale = Math.min(
    (width * 0.82) / (bounds.right - bounds.left),
    (height * 0.82) / (bounds.top - bounds.bottom),
  );
  ctx.translate(
    width / 2 - ((bounds.right + bounds.left) * scale) / 2,
    height / 2 + ((bounds.top + bounds.bottom) * scale) / 2,
  );
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = Math.max(0.6, scale * 0.0085);
  ctx.lineJoin = 'round';
  for (const { points, depth } of faces) {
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
