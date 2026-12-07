# Portfolio contributor guide

## Architecture

- Keep the page order in `src/App.tsx` and application-wide setup in `src/main.tsx`.
- Keep portfolio facts and section metadata in `src/data/portfolio.ts` and their TypeScript contracts in `src/types/`. Preserve the owner’s wording and verify new personal details with the owner before publishing them.
- Put section-specific rendering in `src/sections/`. Reuse `src/components/PortfolioSection.tsx` for a named section and its heading. Keep stable fragment IDs when changing display titles.
- Use `src/hooks/` for shared React behavior, `src/utils/` for shared pure logic and `src/assets/` for bundled media. Add a helper when a caller needs it.

## Code standards

- Use functional React components, named exports, type-only imports and strict TypeScript. Prefer props or local state for interactions.
- Use npm and keep `package-lock.json` in sync with `package.json`. Check existing React, Tailwind, Motion and Lucide capabilities before adding a dependency.
- Use the repository’s Prettier and ESLint settings. Run `npm run format:check`, `npm run lint` and `npm run build` to verify a change. The build includes the browser and tooling type checks.
- Import media using relative module paths. The production Pages build uses the domain root. Local review builds use a relative base. For public files referenced at runtime, prefix the URL with `import.meta.env.BASE_URL`.

## Design principles

- Stage 1 uses a simple reading order, restrained spacing and a neutral palette. Extend the global semantic tokens in `src/styles/global.css` when a color acquires a new role.
- Maintain one page heading and a descriptive second-level heading for each subsequent section. Preserve visible keyboard focus and accessible names for interactive controls.
- Mark decorative icons as hidden from assistive technology. Respect the user’s reduced-motion preference when adding motion, and keep content accessible with animations disabled.
- Keep professional interests distinct from demonstrated skills. Leave sections as placeholders until the owner provides the details.
