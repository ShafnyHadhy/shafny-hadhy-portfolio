# Sprint 04.2 — Advanced motion and creative interactions

## Summary and checkpoint

The approved homepage now combines masked typography, a working request visualization, scroll-linked project and experience graphics, and six interactive capability panels. The existing hero composition, portrait placement in About, fonts, palettes, theme preference behavior, projects, route and metadata sources remain intact.

On `portfolio-v2` the initial HEAD was `b140f12`. The 26 Sprint 04.1 paths matched the report exactly. The local checkpoint `be6a210 feat: enhance portfolio motion and navigation` contains those paths only. The unrelated `AGENTS.md` lines remained outside the checkpoint with the original working-copy hash `f30380b452c21d36d42bc72eba672f7dd0aff010`. The local `v5` branch remains at `cb765be`. Sprint 04.2 is unstaged for review. No push, deployment or Sprint 05 work occurred.

## Motion architecture

[The design system](DESIGN_SYSTEM.md) and [homepage blueprint](HOMEPAGE_BLUEPRINT.md) document the behavior. Motion for React was considered for variants, layout projection, SVG and scroll values. The existing Framer Motion package stays installed without a new homepage import. Native masking, path and transform keyframes handle finite visual sequences. The Web Animations API handles filter reflow. A pair of IntersectionObservers shares a one-shot reveal callback. Artwork uses a separate threshold. A list observer registers new targets after filtering.

[ScrollEffects](../src/features/home/ScrollEffects.ts) keeps a set of intersecting stories. It schedules at most one frame at a time, reads geometry before writing styles and removes the passive scroll listener when nothing is in range. CSS consumes a clamped local progress variable. Apart from intentional native disclosure sizing, visual movement uses transform, clipping, color, SVG and opacity effects. The page does not intercept wheel or touch scrolling. No dependency was added, removed or upgraded.

## Choreography by section

- **Hero** — A horizontal label wipe leads two separately clipped, staggered lines. The periods settle independently. The original sentence appears in four phrase groups. Actions and availability follow. The original SVG drawing sits on a restrained grid that responds to fine pointer movement.
- **Explorer** — Existing planes assemble in sequence. A short automatic out-and-back packet trace runs on the two request connections. The user can select any layer or start a manual simulation. Input interrupts the introduction. Selection lifts one layer, and the inspector changes through a shutter mask. The dashed deployment path never carries a request. No traffic, metrics or infrastructure details are invented.
- **Ambient controls** — Pause and resume are named native buttons. Only the tiny packet overlay repeats, with a 6.5s quiet interval. The scheduler stops below 30% drawing visibility, when the tab is hidden, during manual playback and under reduced motion. Manual layer selection and manual simulation remain available.
- **Headings and capabilities** — Section numbers turn into place, fine rules draw and the words rise through masks. Icons and phrases have separate timing.
- **Job Board** — The title wipes across, the real screenshot opens from its centre and moves within a clipped frame. A scroll-linked rule emphasizes REST API, PostgreSQL search, Redis cache and OCI delivery in turn. These are topics for reading, independent of the conceptual request lifecycle.
- **Other work** — The two CareBridge contribution rows draw separately. CocoSmart uses a descending shutter and opposite image movement. Supporting details expand and collapse using native disclosure transitions where supported. Filter changes animate retained entries from their previous coordinates and wipe in new entries. Browser returns retain instant positioning.
- **Lab and experience** — The planned Lab previews sit on a restrained drafting grid. The vertical career line grows and reverses with scrolling. Roles and contribution headings have independent reveals.
- **Toolkit** — Three, two or one columns according to available space. Each of the six panels pairs a technical icon and its verified technologies with a concise use case and existing evidence link. Native summaries support touch, Enter and Space. Tab enters the revealed link.
- **Contact and navigation** — The closing statement uses a line mask, an independently drawn accent and punctuation. A successful clipboard operation changes the copy icon to a checkmark with status feedback. A measured underline travels between current desktop destinations. Mobile links enter in sequence. The single theme button rotates the sun and moon.

## Bundle and performance

The same [Playwright probe](../tests/review/performance.spec.ts) ran against local production builds of the checkpoint and the refined app. Two fresh light-mode Chromium contexts loaded the homepage at 1440 × 900 and 390 × 844. The probe waited for fonts and the opening, drove a ten-second scroll and waited another 1.3s. It counted unique successful JS and CSS response URLs, then gzipped each decoded body locally. These are comparable asset-size estimates, excluding HTML, data responses, images and fonts. They do not measure network transfer or the whole Next.js build.

| Assets observed at both widths | Checkpoint | Sprint 04.2 | Change |
|---|---:|---:|---:|
| JS files | 8 | 8 | 0 |
| JS bytes | 524,060 | 528,889 | +4,829 |
| JS gzip bytes | 161,593 | 163,150 | +1,557 |
| CSS files | 2 | 2 | 0 |
| CSS bytes | 35,505 | 45,820 | +10,315 |
| CSS gzip bytes | 9,908 | 12,108 | +2,200 |
| Combined gzip bytes | 171,501 | 175,258 | +3,757 |

| Single local comparison | Desktop before | Desktop after | Mobile before | Mobile after |
|---|---:|---:|---:|---:|
| First contentful paint (ms) | 1,036 | 648 | 312 | 672 |
| Animation frame callbacks over 10s | 394 | 288 | 599 | 591 |
| Layout shift values without recent input | 0.00481 | 0 | 0 | 0.00194 |
| Document height before and after each scroll (px) | 5,540 | 5,598 | 7,779 | 8,033 |

The toolkit and feature index increase the designed page length. Each run retained its starting height through scrolling. First paint and callback counts vary with local CPU load, image caches and headless rendering. The comparison showed fewer desktop callbacks and slower mobile first contentful paint in this sample. No performance improvement or field CLS claim follows from a single run.

A second post-change probe recorded 425 desktop and 599 mobile callbacks, with first paint at 812 and 372 ms respectively. One desktop shift of 0.02107 affected the introduction, availability and navigation at 924 ms, before scripted scrolling began at 4,433 ms. Mobile recorded no shift. Neither viewport recorded shifts during the repeat scroll. Initial load stability varies and the cause remains unconfirmed.

## Accessibility and regression checks

The heading uses one accessible name built from the same profile and headline strings. There is one semantic heading and no duplicate decorative text tree. Static HTML includes the content and evidence. Links and disclosures remain native. Reduced motion disables decorative keyframes, ambient timers, scroll transforms, filter animation and pointer illumination. The manual request collapses to its complete text summary.

| Command | Final result |
|---|---|
| `npm run lint` | Passed |
| `npm run typecheck` | Passed |
| `npm test` | 13 passed across 4 files in 3.56s |
| `npm run build` | Passed, compilation 8.1s, TypeScript 15.5s, 9/9 static outputs |
| `npm run test:e2e` | 36 passed in 2.2 minutes |
| `git diff --check` | Passed with Windows line-ending notices |
| Creative review suite | 9 passed in 3.9 minutes |
| Follow-up performance probe | 2 passed in 41.7s |

The initial browser suite passed 34 of 36. Splitting the periods introduced whitespace in the accessible headline. One desktop keyboard test also found an open toolkit panel without visible text. The heading now has an explicit source-derived name and the toolkit uses native disclosure sizing. All six focused checks and the full suite passed after correction.

All five routes passed server HTML and metadata checks. In the reduced-motion restoration checks the archive returned to 2,017 px at desktop and 3,059 px at mobile via both explicit return and browser Back. Filtered homepage return measured 1,821 px and 2,324 px respectively. Each difference was 0 px. The suite also checks keyboard interaction, visible content without JavaScript, ambient suspension, responsive overflow, theme persistence and forward and reverse scroll effects.

## Visual review and refinement

The first browser recordings showed the project mask starting near the fold, excessive underlining on hovered toolkit summaries, and space for a clearer feature progression. The refinement pass moved artwork entry to 18% intersection, tightened the story progress range, replaced broad toolkit underlining with a short active border and kept disclosure sizing native in the toolkit. The original drawing and work hierarchy were retained.

I reviewed sampled frames from the browser recordings. The opening showed the headline readable while the supporting phrases were still settling. The active data plane stood apart from the infrastructure layer in dark mode. At mobile width the four Job Board topics fit in two columns above the stacked CareBridge illustration. The reduced-motion tour kept the screenshot and technical labels fully exposed. All eight final WebM files decoded with distinct frames.

## Review files

Run `npm run build` and then `npm run test:e2e -- --config playwright.creative.config.ts`. The local production server uses port 3213. The test harness drives its own scrolling at 285 CSS px/s on desktop, 300 on mobile and a slower pace in the two focused tours. No playback pacing is included in the application.

| Browser recording | Duration (s) |
|---|---:|
| [hero](../review/sprint-04.2/hero.webm) | 5.48 |
| [scroll-light](../review/sprint-04.2/scroll-light.webm) | 22.80 |
| [scroll-dark](../review/sprint-04.2/scroll-dark.webm) | 22.36 |
| [explorer](../review/sprint-04.2/explorer.webm) | 22.04 |
| [flagship](../review/sprint-04.2/flagship.webm) | 20.84 |
| [toolkit](../review/sprint-04.2/toolkit.webm) | 16.72 |
| [mobile](../review/sprint-04.2/mobile.webm) | 34.68 |
| [reduced](../review/sprint-04.2/reduced.webm) | 19.48 |

| Screenshot | Light | Dark |
|---|---|---|
| desktop opening | [Light](../review/sprint-04.2/desktop-light.png) | [Dark](../review/sprint-04.2/desktop-dark.png) |
| desktop full page | [Light](../review/sprint-04.2/desktop-light-full.png) | [Dark](../review/sprint-04.2/desktop-dark-full.png) |
| mobile opening | [Light](../review/sprint-04.2/mobile-light.png) | [Dark](../review/sprint-04.2/mobile-dark.png) |
| mobile full page | [Light](../review/sprint-04.2/mobile-light-full.png) | [Dark](../review/sprint-04.2/mobile-dark-full.png) |

## Changed files

**Created (8)**

- `docs/SPRINT_04_2.md`
- `playwright.creative.config.ts`
- `src/features/home/AmbientControl.tsx`
- `src/features/home/ScrollEffects.ts`
- `src/features/home/Toolkit.tsx`
- `tests/e2e/creative.spec.ts`
- `tests/review/creative.spec.ts`
- `tests/review/performance.spec.ts`

**Modified (15)**

- `.gitignore`, `docs/DESIGN_SYSTEM.md`, `docs/HOMEPAGE_BLUEPRINT.md`
- `src/app/page.tsx`, `src/components/layout/Header.tsx`, `src/components/ui/index.tsx`, `src/content/home.ts`
- `src/features/ContactEmail.tsx`, `src/features/home/FeaturedWork.tsx`, `src/features/home/HomeMotion.tsx`, `src/features/home/SystemExplorer.tsx`, `src/features/projects/FilterList.tsx`
- `src/styles/components.css`, `src/styles/home.css`, `src/styles/motion.css`

No files removed. The pending `AGENTS.md` change is outside the sprint inventory. The 16 review files are local and Git-ignored.

## Limitations and readiness

Validation used local production Chromium on Windows with simulated viewports. Physical devices, additional engines, a full assistive-technology audit, field performance and hosted CI remain unverified. Browsers without intrinsic disclosure transitions retain native opening and closing. The original social preview, résumé and pending project verification remain unchanged. Motion timing is ready for owner review. Sprint 05 has not begun.

