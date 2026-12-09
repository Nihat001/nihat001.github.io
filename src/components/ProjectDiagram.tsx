import type { ProjectDiagram as Diagram } from '../types/project';
import { ArrowRight } from 'lucide-react';

export function ProjectDiagram({ diagram }: { diagram: Diagram }) {
  if (diagram.kind === 'architecture') {
    return (
      <figure className="architecture-map">
        <figcaption>Planner request paths</figcaption>
        <p className="architecture-entry">
          {diagram.entry}
          <ArrowRight size={17} aria-hidden="true" />
          <span className="sr-only">calls</span>
          {diagram.gateway}
        </p>
        <dl>
          {diagram.paths.map(({ label, detail }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </figure>
    );
  }
  const route = diagram.kind === 'route';
  return (
    <figure className="project-diagram">
      <svg viewBox="0 0 360 112" role="img" aria-label={diagram.description}>
        {route ? (
          <g fill="none" stroke="currentColor">
            <path
              className="diagram-muted"
              strokeDasharray="3 4"
              d="M37 68H97V27H171V49H235V22H322 M163 68V89H277V50"
            />
            <path
              strokeWidth="3"
              strokeLinejoin="round"
              d="M37 68H111V48H163V68H205V32H322"
            />
            <circle cx="37" cy="68" r="7" className="diagram-stop" />
            <circle cx="322" cy="32" r="7" className="diagram-stop" />
            <rect
              x="143"
              y="44"
              width="13"
              height="8"
              rx="2"
              fill="currentColor"
            />
          </g>
        ) : (
          <g fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M42 25H82L109 49H151 M42 49H151 M42 73H82L109 49 M208 49H248L272 30H316 M248 49L272 69H316" />
            {[25, 49, 73].map((y) => (
              <circle key={y} cx="35" cy={y} r="5" className="diagram-stop" />
            ))}
            <rect
              x="151"
              y="31"
              width="57"
              height="36"
              rx="3"
              className="diagram-stop"
            />
            <path d="M166 42L160 49L166 56 M193 42L199 49L193 56 M183 41L176 57" />
            <rect
              x="315"
              y="24"
              width="12"
              height="12"
              className="diagram-stop"
            />
            <rect
              x="315"
              y="63"
              width="12"
              height="12"
              className="diagram-stop"
            />
          </g>
        )}
        <g className="diagram-labels">
          <text x="16" y="105">
            {diagram.labels[0]}
          </text>
          <text x="180" y="105" textAnchor="middle">
            {diagram.labels[1]}
          </text>
          <text x="344" y="105" textAnchor="end">
            {diagram.labels[2]}
          </text>
        </g>
      </svg>
    </figure>
  );
}
