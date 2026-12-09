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
| `npm run verify:pages` | Validate the production artifact and its indexing configuration.   |
| `npm run build:review` | Create a relative-path preview with a `noindex` directive.         |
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

Case studies live in `src/data/projects.ts`. To add a screenshot, place a reviewed WebP in `src/assets/projects/<project-id>/gallery/`, import it, and add its dimensions, screen title and caption to the project's `images` list. The gallery appears automatically. Cards use the first image as their cover unless a smaller cover is supplied. Aether keeps its illustration while its screenshot list is empty.

Viamora’s case study lives in `src/data/viamora.ts`. Its source review used [Viamora at d49e3fb](https://github.com/Nihat001/Viamora/tree/d49e3fb62f0b99213e019774ceb142fa8e0c08a7). The active chat provider and default model are defined in the backend chat service and settings. The empty-day interaction is documented by the supplied screenshots.

The 15 reviewed full-resolution WebPs are ordered by category in `src/data/viamoraImages.ts`. The exports flatten identifying account and trip fields, strip metadata and preserve the map attribution. Raw PNG and PDF captures in the Viamora source directory are ignored by Git. Only imported gallery exports are bundled. New entries in `projectCatalog` automatically appear in Selected Work. The first is featured. Optional problem, diagram and case-study notes extend individual projects.

About copy lives in `src/data/portfolio.ts`. To add a portrait, place a reviewed image at `src/assets/profile/nihat-masimli.webp` and rebuild. Without the file, About uses its text-only layout.

Mini Transport Tycoon uses eight full-resolution WebPs, with a separate cropped cover for the project card. Captions and dimensions are in `src/data/transportScreens.ts`.

To enable both CV downloads, add the reviewed PDF at `src/assets/cv/Nihat-Masimli-CV.pdf` and rebuild. The hero and Contact render the shared download button only when Vite finds that file.

## Themes and hosting paths

The palette follows the system color preference on first visit. The header switch saves an explicit choice under `portfolio-theme` in local storage. The document head applies the saved theme before rendering. CSS and Tailwind utilities such as `text-muted` and `border-divider` share semantic tokens.

The production target is `https://nihat001.github.io/`. Vite builds for `/` and reads the public `SITE_URL` from the versioned `.env.production`. The generated HTML enables indexing and includes the canonical, Open Graph, Twitter and Person metadata. The build emits `/robots.txt` and `/sitemap.xml`. Keep credentials out of the public configuration and all client code.

To inspect the exact production output from the repository root, run:

```sh
npm run build
npm run verify:pages
npm run preview
```

For a shareable review copy, run `npm run build:review` before `npm run preview`. Review builds use relative asset URLs, omit the canonical and sitemap, and emit `noindex,follow`. Both build commands write to `dist/`.

## CI and deployment

The **CI and Pages** workflow runs on pull requests, pushes to `main`, and manual dispatch. The verification job uses the Node major in `.nvmrc`, caches npm downloads by the lockfile, runs `npm ci`, lint and formatting checks, then runs the production build (including strict type checks) and artifact verification.

On a successful push or manual run from `main` in `Nihat001/nihat001.github.io`, CI uploads only `dist/` using the official Pages artifact action. The reusable deploy workflow publishes that same run’s artifact in the `github-pages` environment. Only its deployment job has Pages write and OIDC token permissions. The build uses read-only repository access. Main runs share one concurrency group so an active deployment can finish before another starts. Pull requests and the pre-migration repository receive verification only.

The artifact check accepts the generated site entry, scripts and styles, reviewed gallery WebPs, bundled fonts, their licenses, the favicon, sharing image and the optional approved CV. It rejects unexpected files and links, including original screenshots, other PDFs, source maps and dotfiles. Keep raw source captures outside `public/`; Vite copies that directory into the build. Update `scripts/verify-pages.mjs` when intentionally introducing a new public asset type or entry point.

## Repository migration and first release

1. Record the current live repository’s revision and Pages publishing source for rollback. After review, land the Stage 7 files on the default `main` branch of `portfolio-v2` and confirm **Verify production build** passes.
2. In GitHub repository **Settings → General**, rename the current `Nihat001/nihat001.github.io` to `portfolio-v1`. Its Git history stays with that repository. Update the remote in the **v1 clone** before using it again, since the former URL will soon resolve to v2:

   ```sh
   git remote set-url origin https://github.com/Nihat001/portfolio-v1.git
   git remote -v
   ```

3. Rename `Nihat001/portfolio-v2` to `nihat001.github.io`. Update the **v2 clone**:

   ```sh
   git remote set-url origin https://github.com/Nihat001/nihat001.github.io.git
   git remote -v
   ```

4. In the renamed v2 repository, enable GitHub Actions and set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. Keep the custom domain empty for the requested GitHub address. Under **Settings → Environments → github-pages**, allow deployments from `main`. The workflow uses the built-in token.
5. In **Actions → CI and Pages → Run workflow**, select `main`. A repository rename alone does not trigger a push build. Verify the deployment URL, root page, fonts, hero illustration, enlarged gallery, canonical, `robots.txt` and `sitemap.xml`. The root site can be unavailable between the renames and the first successful deployment.

GitHub documents the behavior of repository redirects and the Pages artifact deployment model. [Renaming a repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/renaming-a-repository) · [Custom Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## Rollback

For a regression after a successful v2 release, identify the last working revision in the `github-pages` deployment history. Revert the faulty change through a pull request to `main`, then let the same checks and deployment run. For a transient deployment failure with good source, manually run **CI and Pages** on `main` again.

If the initial migration must be reversed before a working v2 release exists, stop any pending v2 deployment, rename v2 back to `portfolio-v2`, then rename `portfolio-v1` back to `nihat001.github.io`. Restore v1’s recorded Pages source and republish its known-good revision. Update the remotes in both clones to match their restored names and verify the root URL.

See the [Stage 6 audit](docs/stage-6-audit.md) for the pre-migration measurements and [AGENTS.md](AGENTS.md) for contributor guidance.
