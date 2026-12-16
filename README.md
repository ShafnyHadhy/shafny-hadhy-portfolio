# Shafny Hadhy portfolio

Portfolio V2 runs on Next.js App Router, React, strict TypeScript and Tailwind CSS. The current migration layout keeps content and navigation available while the design system is under development.

## Local development

Use Node 22.22.0 and npm 10 as in CI. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For a production server, run `npm run build` followed by `npm start`.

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

See [architecture](docs/ARCHITECTURE.md), [content guidelines](docs/CONTENT_GUIDELINES.md) and [roadmap](docs/ROADMAP.md) before changing publication or deployment settings. Production release requires owner approval.
