# Nihat Masimli’s software engineering portfolio

Stage 1 is a single-page foundation for Nihat’s portfolio. Hero and Education present his academic background and professional interests. Projects, Experience, Skills and Contact have section headings ready for future content.

## Local development

Use Node.js 24 and its bundled npm. The repository includes an `.nvmrc` for version managers.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Run commands from the repository root.

| Command                | Purpose                                                            |
| ---------------------- | ------------------------------------------------------------------ |
| `npm run typecheck`    | Check application code and the Vite config with strict TypeScript. |
| `npm run lint`         | Run ESLint, including the React Hooks rules.                       |
| `npm run format:check` | Check formatting with Prettier.                                    |
| `npm run format`       | Apply Prettier formatting.                                         |
| `npm run build`        | Type-check and create the static site in `dist/`.                  |
| `npm run preview`      | Serve the production build locally after building.                 |

## Stack and structure

React and TypeScript provide the application, Vite builds it, and Tailwind CSS runs through its Vite plugin. Motion supplies the shared reduced-motion setting for future animations. Education uses a Lucide React icon.

```text
index.html             HTML entry and page title
src/
  main.tsx             React entry, Motion configuration and global stylesheet
  App.tsx              Section order and page layout
  components/          Shared presentation, including PortfolioSection
  sections/            Hero and Education section components
  data/portfolio.ts    Profile, education entries and section headings
  types/portfolio.ts   Portfolio content contracts
  styles/global.css    Tailwind integration, theme tokens and base styles
  assets/              Local images and other bundled assets
  hooks/               Shared React hooks as needed
  utils/               Shared pure functions as needed
```

Edit `src/data/portfolio.ts` to update portfolio content. The four heading-only sections use `PortfolioSection` directly in `App.tsx`. Give a section its own component when it gains a distinct layout.

## Themes and hosting paths

The neutral palette follows the system color preference. Set `data-theme="light"` or `data-theme="dark"` on the HTML element to preview an explicit theme. Tailwind utilities such as `text-muted` and `border-divider` read the same semantic tokens.

Vite uses a relative base of `./`. The same build can be served at a GitHub Pages project path such as `/portfolio-v2/` or at a domain root. Import assets from `src/assets/` so Vite rewrites their URLs for the build. Section fragments such as `#education` stay relative to the current page.

See [AGENTS.md](AGENTS.md) for contributor guidance.
