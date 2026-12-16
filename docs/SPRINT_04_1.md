# Sprint 04.1 — Motion and navigation

## Executive summary

The approved homepage now has a coordinated introduction and one-time entrances throughout ordinary scrolling. A single button switches themes. The sticky navigation follows the current section, and the request model remains available during its entrance. Hero copy, artwork, palette, type, project order, records, public URLs and assets are unchanged. The only portrait remains in About.

## Repository checkpoint

On `portfolio-v2` at `f3efd21`, all 23 paths from the Sprint 04 report were present. The only extra file was `AGENTS.md`, with 18 Next.js-generated lines. After owner approval, the 23 reviewed files were committed locally as `b140f12 feat: redesign homepage engineering experience`. The pre-existing `AGENTS.md` working copy was excluded and preserved at blob `f30380b452c21d36d42bc72eba672f7dd0aff010`. No changes were made to local `v5` at `cb765be`. Sprint 04.1 is uncommitted and unstaged. Nothing was pushed or deployed.

## Motion architecture

[HomeMotion](../src/features/home/HomeMotion.tsx) is a small client component beside the server-rendered homepage content. One shared IntersectionObserver marks targets at first intersection and immediately unobserves them. CSS in [motion.css](../src/styles/motion.css) defines reusable arrival, image and rule animations. Data attributes assign roles to existing semantic elements, preserving the server component tree. A section heading and its rule share a trigger. Independent translate and scale properties keep pointer transforms available.

The current effects need a single entry event, stagger intervals and finite keyframes. Native CSS and IntersectionObserver handle this without per-item React state, animation frames driven by application scroll listeners or a new dependency. Framer Motion remains installed and available. No dependency was added or removed. The experience rule communicates progression without a separate persistent progress display.

## Section choreography

| Area | Behavior |
|---|---|
| Hero | Identity, two headline lines, description, actions and availability rise in 70ms steps. The final item settles at 960ms. |
| System Explorer | The four existing SVG planes assemble at 80ms intervals. The two synchronous connections draw in. A single request and return pulse ends after 2.46s. It makes no network calls, changes no selection and reports no live metrics. |
| Explorer controls | Pointer, focus or keyboard input cancels introductory motion. Selection changes the inspector over 220ms. The manual simulation still supports stopping and highlights each hop with a directional packet. Infrastructure remains dashed and excluded. |
| Capabilities | Four groups arrive at 80ms intervals with a small secondary icon movement. |
| Work | Section rule, filter bar, project text, screenshots and service figure enter at their own viewport boundaries. Images settle over 740ms. The two secondary studies have offset entrances. Supporting rows reveal individually, with a short entrance on native detail expansion. |
| Lab | The question, supporting line and planned experiments arrive in sequence. No experiments launch. |
| Experience | A vertical rule grows next to the role and dates. The two engineering examples follow in sequence. |
| Toolkit | Groups enter individually with staggered evidence links. |
| About | The portrait, introduction, degree, education details and ongoing research enter independently. |
| Contact | The closing headline leads into the email actions and external links. |

## Navigation and theme

A first visit follows the operating system. The action button shows a moon in light mode and a sun in dark mode. Its accessible name describes the destination mode. A click stores the explicit choice with next-themes. The button is disabled until hydration. No dropdown or System option appears.

A document-start marker controls the header blur and border. A narrow IntersectionObserver band tracks sections below the header. Experience and Toolkit belong to About, the archive and studies belong to Work, and the page-end marker selects Contact when the short section cannot reach the band. The active link has an animated underline and `aria-current="location"`. Content targets reserve the header height plus 16px. Mobile navigation retains first-link focus and Escape return, with an opening and closing transition. Native fragment scrolling uses smooth behavior under normal motion. List restoration explicitly uses instant positioning.

## Accessibility and performance

Content has readable resting styles and server HTML. There are no opacity-zero entrance gates for links, no typing, infinite loops, custom scrolling or scroll-linked application rendering. The viewport observer is skipped under reduced motion and disconnects when that preference changes. CSS also disables transitions, animations and smooth scrolling. Reduced-motion simulation shows the full path immediately. The mobile menu remains usable without scripting. A narrow layout probe checks the preview height and document height before and after entrance. Field CLS remains unmeasured.

## Validation

| Command | Final local result |
|---|---|
| `npm run lint` | Passed without diagnostics |
| `npm run typecheck` | Passed under strict TypeScript |
| `npm test` | 13 tests passed across four files in 3.48s |
| `npm run build` | Compiled in 6.4s, generated 9/9 static outputs |
| `npm run test:e2e` | 30 passed in 1.1 minutes, no unexpected browser errors |
| `git diff --check` | Passed with Windows line-ending notices |
| Motion review configuration | 7 passed in 3.1 minutes, six recordings and eight screenshots |

Both themes passed the existing bounds checks on all five pages at 320, 390, 768, 1024, 1440 and 1920px. The suite verifies server-rendered content and metadata, 404s, project filters and details, keyboard and touch, theme persistence, sticky navigation, reduced motion, single-entry reveals and interruption of the Explorer introduction. Normal-motion checks now allow finite entrances to finish before asserting zero running animations. Reduced-motion checks still require an immediate resting state.

The first full run passed 28/30. Global scroll padding caused a 422px mobile scroll jump on theme activation. Requiring full footer visibility also left About active at Contact on mobile. Moving offsets to content targets and observing a small page-end marker fixed both failures. All three focused checks passed, followed by the full suite. Node reported terminal color notices.

| Filtered return | 1440 × 900 before → after | 390 × 844 before → after |
|---|---|---|
| Homepage via CareBridge | 1772 → 1772 | 2238 → 2238 |
| Archive via explicit link | 2017 → 2017 | 3059 → 3059 |
| Archive via browser Back | 2017 → 2017 | 3059 → 3059 |

The six reduced-motion comparisons measured zero CSS pixels of drift. Filter and focus matched, and the expanded archive details reopened.

## Visual review

Run `npm run test:e2e -- --config playwright.motion.config.ts` after a build to reproduce the review on loopback port 3213. Use a separate run from the standard suite because Playwright cleans its output folder. Local PNG and WebM files in `review/sprint-04.1/` are Git-ignored. The pacing code is confined to the review script. The desktop and mobile scroll tours advance at 235 and 260 CSS pixels per second respectively, with pauses for interactions.

| Screenshots | Light | Dark |
|---|---|---|
| desktop opening | [Light](../review/sprint-04.1/desktop-light.png) | [Dark](../review/sprint-04.1/desktop-dark.png) |
| desktop full page | [Light](../review/sprint-04.1/desktop-light-full.png) | [Dark](../review/sprint-04.1/desktop-dark-full.png) |
| mobile opening | [Light](../review/sprint-04.1/mobile-light.png) | [Dark](../review/sprint-04.1/mobile-dark.png) |
| mobile full page | [Light](../review/sprint-04.1/mobile-light-full.png) | [Dark](../review/sprint-04.1/mobile-dark-full.png) |

| Browser recording | Viewport | Duration |
|---|---|---:|
| [Hero entrance](../review/sprint-04.1/hero.webm) | 1440 × 900 | 4.32s |
| [Full light scroll](../review/sprint-04.1/scroll-light.webm) | 1440 × 900 | 25.84s |
| [Full dark scroll](../review/sprint-04.1/scroll-dark.webm) | 1440 × 900 | 25.36s |
| [System Explorer](../review/sprint-04.1/explorer.webm) | 1440 × 900 | 16.52s |
| [Theme changes](../review/sprint-04.1/theme.webm) | 1440 × 900 | 9.96s |
| [Mobile scroll and navigation](../review/sprint-04.1/mobile.webm) | 390 × 844 | 44.92s |

Chromium decoded all six videos. A first attempt to export frames through a canvas was blocked by the browser’s local-file origin policy. Playwright then sampled browser screenshots at 16%, 50% and 92% of each recording. All three frames differed in each video. Visual inspection included the assembling SVG, final hero, study transitions, sticky Work indicator, mobile About section, theme switch and layer selection.

## File inventory

**Created (7)**

- `docs/SPRINT_04_1.md`
- `playwright.motion.config.ts`
- `src/components/layout/useNavigation.ts`
- `src/features/home/HomeMotion.tsx`
- `src/styles/motion.css`
- `tests/e2e/motion.spec.ts`
- `tests/review/motion.spec.ts`

**Modified (19)**

- `.gitignore`, `docs/DESIGN_SYSTEM.md`
- `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`
- `src/components/layout/Footer.tsx`, `src/components/layout/Header.tsx`, `src/components/layout/ThemeToggle.tsx`
- `src/features/ContactEmail.tsx`, `src/features/home/FeaturedWork.tsx`, `src/features/home/StackDrawing.tsx`, `src/features/home/SystemExplorer.tsx`, `src/features/projects/FilterList.tsx`
- `src/styles/components.css`, `src/styles/pages.css`
- `tests/e2e/design.spec.ts`, `tests/e2e/foundation.spec.ts`, `tests/e2e/home.spec.ts`, `tests/review/homepage.spec.ts`

No files removed. The pre-existing working-tree change to `AGENTS.md` is outside this inventory.

## Limitations and Sprint 05 readiness

Testing used Chromium on Windows with emulated viewport, touch, system theme and motion settings. Physical devices, other engines, screen-reader behavior, field performance and remote CI remain unverified. Visual pacing requires owner review. The existing social preview and résumé are unchanged. No Lab experiments, project redesign or deployment were included. Sprint 05 has not started.
