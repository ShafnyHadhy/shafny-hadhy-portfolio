# Shafny Hadhy portfolio

Portfolio V2 runs on Next.js App Router, React, strict TypeScript and Tailwind CSS. The site presents Shafny Hadhy’s engineering work through a server-rendered homepage, a filterable archive of 13 projects, three engineering case studies and two interactive experiments. Local Geist fonts, semantic CSS tokens, native controls, CSS animations and browser observers support both Studio themes and reduced motion.

## Local development

Use Node 22.22.0 and npm 10 as in CI. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For a production server, run `npm run build` followed by `npm start`.

## Release candidate

See [Sprint 08](docs/SPRINT_08.md) and the [release procedure](docs/RELEASE_CANDIDATE.md). Do not publish the candidate until the corrected résumé is approved. Serve the approved bytes at `public/resume.pdf`. The response and contact download use `Shafny_Hadhy_Resume.pdf`.

Next loads two local variable WOFF2 subsets from `src/fonts`. The source is the locked Geist package, with its license in `public/geist-license.txt`. Normal builds need no font download or generation tool. Revisit glyph coverage before adding new languages. See the sprint report for the regeneration recipe.

## Validation

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
git diff --check
```

Vitest runs unit checks. Playwright launches the production build on 127.0.0.1 port 3210. Keep this port free and rebuild after application changes. GitHub Actions runs the checks on pushes and pull requests without deploying.

## Engineering Lab

Start at `/lab`. On `/lab/api-explorer`, choose a preset and send a request. Change the identity, headers or data to inspect permission checks, validation, response JSON and the execution trace. On `/lab/caching-simulator`, read twice, edit a record, invalidate a key or advance virtual time. The application communicates separately with Redis and PostgreSQL in this model.

Both experiments use fictional state in the browser. A reset or reload starts over. They need no tokens, environment files, database, Redis service or production API. The server-rendered comparisons reuse the domain logic under `src/features/lab`. Simulation traces drive the diagrams.

## Where to make changes

- `src/content/models.ts` defines the content types. Update `profile.ts` for employment, education, skills, availability and contact information.
- `src/content/projects.ts` owns the project inventory, links, individual responsibilities and featured order. Keep IDs stable. A project slug alone does not create a public page.
- `src/content/caseStudies.ts` drives static routes under `/projects/[slug]`. Match each study to its project ID and slug. Preserve the section IDs for inbound links.
- Add approved images to `public/work` and record dimensions and alt text in `src/content/screenshots.ts`. Keep the résumé at `public/resume.pdf`.
- `src/content/seo.ts` defines the origin, route metadata and Person data. Next generates `/robots.txt` and `/sitemap.xml` from `src/app`. Keep these paths clear in `public`.
- `src/features/projects` renders server-side project entries with native detail disclosures. The filter and return controls use browser history and per-tab storage. No database or remote content fetch is needed.

## Public URLs

Home is `/`. The archive is `/projects`. Case studies are `/projects/cocosmart`, `/projects/job-board` and `/projects/carebridge`. Other slugs return HTTP 404.

The archive accepts one optional `category` query value. Use `?category=automation`, `?category=web` or `?category=mobile`. Missing, invalid and repeated values show all projects. Home uses the same parameter with featured ordering and a six-entry limit. The unfiltered lists are prerendered. Hydration applies the URL selection. Filter URLs canonicalize to the base page.

Case-study links use native navigation. Same-origin referrers identify the source list, and session storage keyed by list URL retains position, focus and open details. A direct visit defaults to the archive. Storage restrictions can limit restoration.

See [architecture](docs/ARCHITECTURE.md), [content guidelines](docs/CONTENT_GUIDELINES.md) and [roadmap](docs/ROADMAP.md) before changing publication or deployment settings. Production release requires owner approval. See the [Sprint 07 audit](docs/SPRINT_07.md), [owner verification](docs/OWNER_VERIFICATION.md) and [release checklist](docs/RELEASE_CHECKLIST.md).

Use a standard production build for browser tests. For optional checks install the corresponding engines with `npx playwright install firefox webkit`. The main regression suite targets Chromium. `npx playwright test --config playwright.lab.config.ts` captures the dedicated Lab review. Local review artifacts are excluded from version control. Preview builds use Vercel's build-time `VERCEL_ENV=preview` for indexing controls. Never put private material in `public/`.
