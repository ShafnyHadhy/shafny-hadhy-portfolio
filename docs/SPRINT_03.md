# Sprint 03 — Visual design system

## 1. Executive summary

The five migrated pages and 404 recovery page now use shared Studio Light and Studio Dark styles, locally hosted Geist fonts and responsive navigation. Server content, the typed records, URLs and public assets remain intact. This is the foundation for visual review. The final homepage, map, flagship compositions and Lab remain deferred.

## 2. Repository and checkpoint

The initial branch was `portfolio-v2` at `c40b5ec`. The index was empty and the 18 created, 9 modified and 30 deleted paths exactly matched the Sprint 02 report. The reviewed migration was committed locally as `02cfa40 feat: migrate portfolio content and public routes`. The tree was clean immediately afterward. Sprint 03 is unstaged for review. Local `v5` remains at `cb765be`. No push or deployment took place.

## 3. Design tokens

The complete token table, usage and contrast results are in [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md). Tailwind references [CSS variables](../src/styles/tokens.css) for the supplied seven colors in each palette plus interactive states, focus, feedback, selection and code. The original light accent measures 4.25 to 1 against elevated light. The darker small-text accent achieves 5.35 to 1 there. The structural hairline stays decorative. A stronger outline identifies controls.

| Foreground / ground | Light | Dark |
|---|---:|---:|
| foreground / background | 15.80 | 16.61 |
| muted / background | 5.28 | 7.77 |
| muted / elevated | 4.83 | 6.18 |
| on-accent / accent | 5.07 | 7.51 |
| accent-ink / elevated | 5.35 | 6.71 |
| interactive / elevated | 3.65 | 4.36 |
| focus / background | 5.85 | 8.90 |
| code-ink / code | 12.22 | 15.31 |
| foreground / selection | 13.04 | 9.01 |

## 4. Typography

Replaced the two unused Inter dependencies with `geist@1.10.0`. Its Next.js integration bundles both variable WOFF2 files locally. No font CDN or build-time font download is needed. Geist Sans handles reading, headings and interface text. Geist Mono handles tags, labels and code. Display sizes span 38–80px, section headings 28–44px, body 16–18px and labels 11–13px.

## 5. Layout

The migration stylesheet constrained the whole body to 76ch and applied global underlines and borders. It was replaced by centered containers, a 1280px maximum, fluid 16–80px gutters, four mobile columns and twelve desktop columns. Long-form content has a 760px maximum. The case-study index moves from inline links to a sticky sidebar at 960px. Project grids become two columns at 768px. Sections use content-driven height. The homepage introduction is provisional.

## 6. Component inventory

- Layout uses Container, Section, SectionHeading, Header and Footer.
- Controls use Button, LinkButton, ThemeToggle and the mobile disclosure.
- Content uses Card, ProjectCard, TechnologyTag, StatusIndicator and native details.
- CodePanel and DiagramFrame provide accessible reference examples in the development showcase.

Run `npm run dev` and open [the showcase](http://localhost:3000/#design-system). The fragment selects a development-only portion of the home server component. The public build contains no showcase markup, `/design-system` returns 404, and the sitemap excludes it.

## 7. Themes

The existing next-themes provider uses class selection and system preference by default. The native selector persists manual choices and System via next-themes. Native controls adapt through color-scheme. Tests verified system changes, persisted manual overrides and reloads. Before and after theme changes, the sampled header, heading, portrait, actions, sections and footer had identical bounding boxes on desktop and mobile. Field CLS remains unmeasured.

## 8. Motion

CSS handles button feedback (140ms), card feedback (200ms), manual themes (200ms), menu opening (240ms), fragment target markers (420ms) and diagram frames (400ms). No content waits for animation. Reduced motion removes transitions and keyframes. The existing Motion dependency remains available without being added to the page runtime.

## 9. Accessibility

Native controls, focus outlines, a first-tab skip link, text-labelled statuses, image alternatives and keyboard-scrollable code support accessible use. The menu moves focus to its first destination and restores trigger focus on Escape. Outside clicks dismiss it. Mobile navigation and project details remain usable with JavaScript disabled. The contrast tests cover 33 pairs per mode using WCAG relative luminance. They do not constitute a comprehensive accessibility audit.

## 10. Responsive validation

Chromium checked all five public pages at 320, 390, 768, 1024 and 1440px in each color mode. All 50 combinations passed the document width, visible element bounds, text overflow, image proportion and responsive trigger checks. Visual review included homepage typography, portrait sizing, action wrapping, the project grid, study reading layout and the showcase. The mobile opening was tightened to give the portrait and location more room.

## 11. Screenshots

The ignored local directory `review/sprint-03/` contains 56 browser PNGs. Reproduce with `npm run test:e2e -- --config playwright.review.config.ts` after installing Chromium. The separate review server runs on port 3211. Names follow `{home,archive,case,showcase}-{light,dark}-{width}.png`. The 1440 and 390 captures also have `-full.png` versions.

| Review | Light | Dark |
|---|---|---|
| Desktop home | [Light](../review/sprint-03/home-light-1440.png) | [Dark](../review/sprint-03/home-dark-1440.png) |
| Mobile home | [Light](../review/sprint-03/home-light-390.png) | [Dark](../review/sprint-03/home-dark-390.png) |
| Archive | [Light](../review/sprint-03/archive-light-1440-full.png) | [Dark](../review/sprint-03/archive-dark-1440-full.png) |
| Job Board study | [Light](../review/sprint-03/case-light-1440-full.png) | [Dark](../review/sprint-03/case-dark-1440-full.png) |
| Showcase | [Light](../review/sprint-03/showcase-light-1440-full.png) | [Dark](../review/sprint-03/showcase-dark-1440-full.png) |

## 12. Automated checks

| Command | Result |
|---|---|
| `npm run lint` | Passed without diagnostics |
| `npm run typecheck` | Passed under strict TypeScript |
| `npm test` | 11 passed in 3 files, 2.43s |
| `npm run build` | Compiled in 7.3s, generated 9/9 outputs |
| `npm run test:e2e` | 20 passed in 46.6s, no unexpected browser console errors |
| `git diff --check` | Passed with Windows line-ending notices |
| Development capture | 1 passed in 43.9s, 56 PNGs |

Intermediate failures and corrections

- Tailwind processed each imported layer separately. Loading component styles after the global Tailwind entry fixed the missing layer directive error.
- The initial capture mutated image loading attributes before hydration. It now scrolls to visible images and waits for decoding. Strict TypeScript caught and prompted correction of a mixed boolean and promise callback. The overview screenshot loads eagerly following a development LCP warning.
- Both theme layout checks initially flagged a 1px screen-reader-only heading. The check now verifies that heading in the accessibility tree, retains viewport bounds checks and distinguishes intentional 1px text clipping from visible overflow. All original Sprint 02 scenarios remain, with the keyboard flow opening the mobile menu before using its links.

## 13. Regression verification

All 13 records, six featured IDs, three studies, screenshots, portraits and the existing PDF were preserved. The five direct page URLs returned 200. Invalid pages and unsupported slugs returned 404. Tests verified metadata and essential content without JavaScript. Category counts remained 13, 2, 8 and 3. The following CSS pixel measurements include restoring the filtered archive with Revolve details open and focus on the CocoSmart study link.

| Viewport | Return | Before | After | Drift |
|---|---|---:|---:|---:|
| 1440 × 900 | Explicit | 2068 | 2068 | 0 |
| 1440 × 900 | Browser Back | 2068 | 2068 | 0 |
| 390 × 844 | Explicit | 3103 | 3103 | 0 |
| 390 × 844 | Browser Back | 3103 | 3103 | 0 |

Both filtered homepage returns also passed the existing 2px tolerance.

## 14. Files

### Created (15)

- `docs/SPRINT_03.md`
- `next.config.ts`
- `playwright.review.config.ts`
- `src/components/layout/Footer.tsx`
- `src/components/layout/Header.tsx`
- `src/components/layout/ThemeToggle.tsx`
- `src/components/ui/index.tsx`
- `src/features/Showcase.tsx`
- `src/styles/components.css`
- `src/styles/pages.css`
- `src/styles/tokens.css`
- `tests/e2e/design.spec.ts`
- `tests/e2e/fixture.ts`
- `tests/review/capture.spec.ts`
- `tests/unit/contrast.test.ts`

### Modified (17)

- `.gitignore`
- `docs/DESIGN_SYSTEM.md`
- `package-lock.json`
- `package.json`
- `src/app/globals.css`
- `src/app/layout.tsx`
- `src/app/not-found.tsx`
- `src/app/page.tsx`
- `src/app/projects/[slug]/page.tsx`
- `src/app/projects/page.tsx`
- `src/features/ContactEmail.tsx`
- `src/features/projects/FilterList.tsx`
- `src/features/projects/ProjectList.tsx`
- `src/features/projects/ProjectMedia.tsx`
- `src/features/projects/ReturnLink.tsx`
- `tailwind.config.js`
- `tests/e2e/foundation.spec.ts`

No tracked files were removed. Next development added managed text to AGENTS.md. Only that generated addition was removed after review. Images in the review directory remain local.

## 15. Limitations and owner review

Please review the provisional shafny. wordmark, portrait treatment, navigation density and accent before final homepage work. The existing social preview still displays Full-Stack Developer. Replace it with a reviewed Software Engineer version during final branding. The résumé was not changed.

Chromium used simulated viewports on Windows. Physical devices, other engines, screen readers, real-user performance, remote CI and deployment remain unverified. The design-taste-frontend landing-page gate reported `GATE: OFF (no build active)`. This sprint used the existing Next application and Playwright checks. No template gate pass is claimed. Windows reported line-ending and terminal-color notices.

## 16. Sprint 04 readiness

Ready for visual review and acceptance. Sprint 04 has not started.
