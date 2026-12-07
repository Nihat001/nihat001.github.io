# Nihat Masimli’s software engineering portfolio

The single-page portfolio introduces Nihat and his professional interests alongside a locally drawn torus knot. Selected Work features three technical case studies with screenshot galleries for Viamora and Mini Transport Tycoon. Contact includes public profile links, email, and a copy-address action.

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

React and TypeScript provide the application, Vite builds it, and Tailwind CSS runs through its Vite plugin. Motion handles the hero entrance and honors reduced motion. Icons come from Lucide React. DM Sans and Instrument Serif are served locally. Their licenses in `public/licenses/` are included in the production build.

```text
index.html             HTML entry and page title
src/
  main.tsx             React entry and global stylesheet
  App.tsx              Section order and page layout
  components/          Shared presentation, including PortfolioSection
  sections/            Hero, Selected Work, Experience, Education, Skills and Contact
  data/portfolio.ts    Profile, experience, degrees, credentials, skills and section headings
  data/identity.ts     Name, social links and institutions shared with the HTML metadata
  data/projects.ts     Case studies, diagram labels and reviewed gallery assets
  types/portfolio.ts   Portfolio content contracts
  styles/global.css    Tailwind integration, theme tokens and base styles
  assets/              Local images and other bundled assets
  hooks/               Active section tracking, theme preference and visible entrances
  workers/             On-demand canvas rendering for the hero
  utils/drawKnot.ts    Shared torus geometry and drawing routine
```

Edit `src/data/portfolio.ts` to update the profile, professional and academic background, and navigation. Education and Skills reference the same projects and open the same case studies as Selected Work. Add a certification’s optional `credentialUrl` once an individual verification link is available.

Case studies live in `src/data/projects.ts`. To add a screenshot, place a reviewed WebP in `src/assets/projects/<project-id>/`, import it, and add its dimensions, screen title and caption to the project's `images` list. The gallery appears automatically. Cards use the first image as their cover unless a smaller cover is supplied.

Viamora uses one overview page from each of eight PDF captures. The raster exports omit print metadata and mask account and travel details. The original PDFs are ignored by Git and excluded from the build.

Mini Transport Tycoon uses eight full-resolution WebPs, with a separate cropped cover for the project card. Captions and dimensions are in `src/data/transportScreens.ts`.

To enable both CV downloads, add the reviewed PDF at `src/assets/cv/Nihat-Masimli-CV.pdf` and rebuild. The hero and Contact render the shared download button only when Vite finds that file.

## Themes and hosting paths

The palette follows the system color preference on first visit. The header switch saves an explicit choice under `portfolio-theme` in local storage. The document head applies the saved theme before rendering. CSS and Tailwind utilities such as `text-muted` and `border-divider` share semantic tokens.

Vite uses a relative base of `./`. The same build can be served at a GitHub Pages project path such as `/portfolio-v2/` or at a domain root. Import assets from `src/assets/` so Vite rewrites their URLs for the build. Section fragments such as `#education` stay relative to the current page.

## Search and sharing

Ordinary local builds include a `noindex,follow` directive. They omit the canonical link, Open Graph page URL and sitemap so that a preview can coexist with the current portfolio. Crawlers may fetch the page to read its indexing directive.

For an approved production build, set `SITE_URL` to the final, absolute HTTPS home directory in the build environment (or in an ignored `.env.production.local`). Include the project path for GitHub Pages. Run `npm run build` again. The build writes the canonical link, absolute sharing URLs, Person JSON-LD, an indexable robots directive and a single-page sitemap. The Open Graph preview and NM favicon live in `public/`.

Only the origin-root `/robots.txt` controls crawlers. On project hosting the generated project-level file can be served alongside the site, and the sitemap can be submitted directly or referenced by the owner of the origin-root file. See [Stage 6 audit](docs/stage-6-audit.md) for local measurements and verification scope, and [AGENTS.md](AGENTS.md) for contributor guidance.
