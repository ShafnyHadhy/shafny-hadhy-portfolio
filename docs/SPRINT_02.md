# Sprint 02 — Typed content and route migration

## 1. Executive summary

The Next.js application serves the five V5 pages from typed content. It uses static HTML, native project disclosures and small client controls for category selection, list restoration and email copying. The layout is intentionally simple. No deployment or Sprint 03 work took place.

## 2. Git and checkpoint

The working branch is `portfolio-v2`. The starting HEAD was `cb765be`, the documentation child of `9c12750`. The index was empty. The 17 accepted Sprint 01 files matched the foundation report. The only additional changes were the three separately requested portrait assets. The owner chose separate commits.

- `3fefdc3` — `feat: establish portfolio v2 application foundation` (17 files)
- `c40b5ec` — `chore: update headshot, portrait thumbnail and social preview` (3 files)

The first command misquoted the message in cmd and made no commit. The PowerShell retry succeeded. Sprint 02 remains unstaged for review. Local `v5` is unchanged at `cb765be`. No push, reset, stash or deployment.

## 3. Content architecture

`src/content/profile.ts` owns identity, contact channels, availability, employment, education and toolkit. `projects.ts` owns project records, URLs and featured IDs. `screenshots.ts` supplies shared image descriptions and dimensions. `caseStudies.ts` supplies ordered sections and route metadata. `seo.ts` centralizes the origin, Person, social card and public paths. `filters.ts` parses and formats list URLs. Pages and project entries render on the server. Interactive controls receive rendered entries and category information.

## 4. TypeScript models

`models.ts` separates implementation from deployment. Contribution variants distinguish solo work, scoped team responsibilities and team-only documentation. Capabilities and project stacks reference known technology names. Case-study groups hold either descriptive text or lists. Section IDs are constrained, facts are pairs, and screenshots require alt text. Tests enforce relational constraints beyond static typing.

## 5. Migration inventory

| Inventory | Result |
|---|---|
| Projects | 13, original IDs and archive order |
| Featured | 6, ordered 10, 4, 1, 12, 13, 11 |
| Case studies | CocoSmart (4), Jobboard SaaS Platform (10), CareBridge (1) |
| Sections | 14 across the three studies |
| Employment | Associate Software Engineer and Software Engineer Intern at IT Starter Pvt Ltd |
| Education | Ongoing SLIIT BSc (Hons) in IT, Software Engineering, 2023–present, CGPA 3.6+ |
| Technical capabilities | 21 across 5 groups |
| Contact | Email, LinkedIn, GitHub, résumé |
| Project images | Jobboard, CocoSmart and Revolve |

Before removal, two temporary Vitest comparisons checked old versus new projects and studies. They compared all original record fields, URLs, disclosures, reconstructed detail lists and study blocks, excluding superseded status facts and availability notes. Both passed. The two original CareBridge repository URL forms remain available. Team-only records for Solar Link and FinFlow carry no invented personal attribution. Legacy source is recoverable at `c40b5ec`.

## 6. Confirmed changes

Professional headline is Software Engineer, current job title remains Associate Software Engineer and availability is open. Atlas is in active development, with implemented work separate from plans. The owner reports active CocoSmart and Jobboard backends. Frontend links are labelled unverified. Jobboard records CI/CD and automated deployments on Oracle Cloud Infrastructure at a high level. No pipeline specifics or new employer materials were added. The existing résumé remains unchanged and needs owner revision.

## 7. Route parity

| Direct URL | HTTP | Server-rendered evidence |
|---|---:|---|
| `/` | 200 | Profile, featured work, toolkit, experience, education, contact |
| `/projects` | 200 | 13 summaries and detail disclosures |
| `/projects/cocosmart` | 200 | Five sections, including team contribution |
| `/projects/job-board` | 200 | Four sections, solo role in overview |
| `/projects/carebridge` | 200 | Five sections, including team contribution |
| `/missing`, `/projects/missing`, `/projects/revolve` | 404 | Custom recovery page |

`generateStaticParams` covers the three studies. Other project slugs have no generated page. The original seven home anchors and all applicable overview, features, contribution, engineering and status anchors are present. Keyboard navigation, direct fragments, duplicate IDs and return links have browser coverage.

## 8. Metadata and SEO

The Next Metadata API provides route titles, descriptions, canonicals, Open Graph and Twitter large cards. Production HTML was checked with JavaScript disabled on each page. The homepage title follows the confirmed professional headline. Next serializes the root canonical and Open Graph URL as `https://www.shafnyhadhy.me`, equivalent to the same URL with a trailing slash. The existing social image is preserved, including its prior Full-Stack Developer wording. Person JSON-LD uses the current role and social links and omits `alumniOf` while study is ongoing. Next metadata routes generate robots and the five canonical sitemap entries without speculative modification dates.

## 9. Filters and restoration

`/projects` shows all 13 projects. Append `?category=automation` for 2, `?category=web` for 8 or `?category=mobile` for 3. Invalid or repeated values show all. The homepage uses the same filter values and prioritizes featured entries, capped at six. The unfiltered list is available in static HTML. Hydration applies the selected query. Filter changes use history entries.

Native case-study navigation preserves the same-origin referring URL. Return controls rebuild only recognized internal list paths. Session storage keyed by list URL holds scroll position, focused link and expanded disclosures. Direct visits default to the archive. The measured test opened Revolve details, centered the CocoSmart link under Web App, visited the study and compared scrollY after returning and waiting two animation frames. The allowed error was 2 CSS pixels.

| Chromium viewport | Return | Before | After | Absolute difference |
|---|---|---:|---:|---:|
| 1440 × 900 | Explicit link | 2237 | 2237 | 0 px |
| 1440 × 900 | Browser Back | 2237 | 2237 | 0 px |
| 390 × 844 | Explicit link | 2484 | 2484 | 0 px |
| 390 × 844 | Browser Back | 2484 | 2484 | 0 px |

Focus, expanded details and the eight Web App results were restored in all four checks. Filtered homepage returns also passed on both viewports.

## 10. Public assets

Production HTTP tests compared all eight static files byte for byte with disk, including `resume.pdf`, both portraits, the logo, the social preview and all three project screenshots. Browser checks decoded the portrait and project images. Robots and sitemap were checked as generated HTTP resources. No binary files changed during Sprint 02.

## 11. Legacy cleanup

After content comparison, route checks and return tests, the Vite entry point, React Router implementation, obsolete UI and data modules were retired. All five Vercel rules mapped to Vite-generated HTML. There was no unrelated hosting configuration to preserve. Removing `vercel.json` leaves Next routing in control. No hosted environment was tested.

Removed direct dependencies on react-router-dom, react-scroll, react-icons, @vitejs/plugin-react, eslint-plugin-react-refresh, eslint-plugin-react-hooks and globals. Next's ESLint preset supplies Hook rules. Vite remains for Vitest. The foundation's Motion, Lucide and font packages remain available. The offline npm uninstall removed 19 packages. `npm ls --depth=0` listed two pre-existing extraneous optional packages (@emnapi/runtime and @img/sharp-wasm32).

## 12. Automated validation

| Command | Final result |
|---|---|
| `npm run lint` | Passed without diagnostics |
| `npm run typecheck` | Passed under strict TypeScript |
| `npm test` | 9 passed in 2 files, 2.34 s |
| `npm run build` | Next 16.5.2 compiled in 5.6 s, 9/9 static outputs including framework pages and metadata routes |
| `npm run test:e2e` | 14 passed in 29.1 s, no unexpected console errors or page exceptions |
| `git diff --check` | Passed, Windows line-ending notices only |
| `npm ci --dry-run --offline --ignore-scripts --no-fund` | Passed lockfile dry run, no fresh install performed in this sprint |

Intermediate findings were addressed before final validation. ESLint initially caught two unused fields in the temporary comparison. Both were used for link and note assertions and the comparison passed again. An initial browser run passed 10 of 11 checks. The failing test expected a trailing slash on the root canonical. Inspection of the emitted HTML and installed Next URL resolver confirmed the bare origin. The revised check requires the exact serialized canonical and Open Graph URL and independently compares the parsed URL with the original root. The focused rerun passed all three checks. After cleanup the expanded suite passed in full.

The main browser runs used reduced motion at 1440 × 900 and 390 × 844. Normal motion homepage checks covered 320, 768 and 1024 px widths. Playwright emitted Node color environment warnings only.

## 13. Files

### Created (18)

- `docs/SPRINT_02.md`
- `src/app/projects/[slug]/page.tsx`
- `src/app/projects/page.tsx`
- `src/app/robots.ts`
- `src/app/sitemap.ts`
- `src/content/caseStudies.ts`
- `src/content/filters.ts`
- `src/content/models.ts`
- `src/content/profile.ts`
- `src/content/projects.ts`
- `src/content/screenshots.ts`
- `src/content/seo.ts`
- `src/features/ContactEmail.tsx`
- `src/features/projects/FilterList.tsx`
- `src/features/projects/ProjectList.tsx`
- `src/features/projects/ProjectMedia.tsx`
- `src/features/projects/ReturnLink.tsx`
- `tests/unit/content.test.ts`

### Modified (9)

- `README.md`
- `eslint.config.js`
- `package-lock.json`
- `package.json`
- `src/app/globals.css`
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `tailwind.config.js`
- `tests/e2e/foundation.spec.ts`

### Removed (30)

- `index.html`
- `public/robots.txt`
- `public/sitemap.xml`
- `src/App.jsx`
- `src/components/About.jsx`
- `src/components/CaseStudy.jsx`
- `src/components/Contact.jsx`
- `src/components/CursorGlow.jsx`
- `src/components/Experience.jsx`
- `src/components/Footer.jsx`
- `src/components/Hero.jsx`
- `src/components/HeroStack.jsx`
- `src/components/Navbar.jsx`
- `src/components/ProjectPreview.jsx`
- `src/components/Projects.jsx`
- `src/components/Skills.jsx`
- `src/components/Typewriter.jsx`
- `src/components/WordHighlight.jsx`
- `src/components/heroDotEffect.js`
- `src/components/ui.jsx`
- `src/data/caseStudies.js`
- `src/data/projects.js`
- `src/index.css`
- `src/listMemory.js`
- `src/main.jsx`
- `src/motion.js`
- `src/seo.js`
- `tests/unit/content.test.js`
- `vercel.json`
- `vite.config.js`

## 14. Limitations

Browser coverage is Chromium on Windows using simulated viewports. Physical devices were not tested. Filtering and explicit scroll restoration require JavaScript. Restrictive referrer or storage policies can reduce restoration to standard links and browser history. Live backends, external link health, hosting configuration, CI on GitHub, detailed Jobboard workflows, performance, full accessibility and other browser engines remain unverified. The full numbered Sprint 00 register was unavailable locally, so no claim is made about closing every inherited defect.

## 15. Sprint 03 readiness

Ready for owner review against the Sprint 02 exit gate. The design system is the next planned sprint, pending acceptance. Production release remains out of scope.
