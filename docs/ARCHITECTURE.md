# Architecture

## Decisions
Next.js App Router, strict TypeScript, Tailwind CSS, next-themes, selective Motion and Lucide, npm, Vitest, Playwright, GitHub Actions, Vercel. Select compatible versions and record them before installation. No database, auth or persistent backend for the portfolio. Use static rendering by default; optional sandbox route handlers only when justified. Do not use static export if server endpoints are needed.

## Proposed structure
```
src/app/                 # layouts, pages, metadata, error boundaries
src/app/projects/[slug]/ # statically generated case studies
src/app/lab/             # isolated demos
src/components/ui/      # accessible primitives
src/components/layout/  # navigation and footer
src/features/           # home, projects, lab, experience
src/content/            # typed profile, projects, case studies, skills
src/lib/                # pure utilities and validation
src/styles/             # semantic tokens
public/                 # preserve existing public assets
tests/                  # unit and browser regression tests
```

## Rendering and data
Server-render profile, project summaries, articles and metadata. Client islands for theme, mobile navigation, filters, clipboard, motion and labs. Use static params for known case studies and notFound for unknown slugs. Centralize canonical origin https://www.shafnyhadhy.me. Validate unique IDs/slugs, category membership, featured references, case-study references, image existence and alt text. Keep project status separate from deployment availability and contribution.

## Compatibility contract
Preserve /, /projects, /projects/cocosmart, /projects/job-board, /projects/carebridge, /resume.pdf, /robots.txt, /sitemap.xml and existing public image paths. Preserve homepage anchors top, about, work, toolkit, experience, contact, main; case-study anchors overview, features, contribution (where present), engineering, status. Preserve route metadata, social cards and structured data; review alumniOf for ongoing education. Remove obsolete Vite rewrites only when parity is verified. New routes /about, /lab, /lab/api-explorer, /lab/caching are later sprint deliverables.

## Interaction and tests
Use shareable filter query parameters and a client restoration mechanism keyed by archive URL; test back navigation and explicit return links. Preserve focus and scroll behavior, accessible reduced-motion alternatives. Unit-test content integrity and pure logic; browser-test direct routes, filters (13/2/8/3), return restoration, mobile navigation, themes, metadata, 404 and keyboard paths. Verify actual rendered HTML contains meaningful content. CI should run npm ci, lint, typecheck, unit tests, build and browser tests; no production deployment in CI without approval.

## Baseline
V5 build 33.01s; JS 154.95 KB gzip, CSS 8.72 KB gzip. These are build artifacts, not full network transfer. One inherited conditional Hook lint error. No Lighthouse baseline. Compare equivalent production route measurements rather than aggregate chunk sizes. Next.js compatibility is not yet validated.

## Engineering studies · Sprint 05

The three static project pages retain their canonical slugs, metadata and return behavior. The CaseStudy slug union keys the logical diagrams in src/content/engineering.ts. Each diagram defines stations on a three-column grid plus SVG connections. The HTML labels and paths share coordinates. The request and delivery sequences use typed name and explanation pairs.

Engineering.tsx renders on the server. Native radio groups own selection, CSS exposes the associated inspector and the browser supplies arrow-key behavior. No project backend, GitHub calls, timers or client state are needed at render time. Only the existing return link and site shell require hydration. Keep audit links pinned when updating this content.
