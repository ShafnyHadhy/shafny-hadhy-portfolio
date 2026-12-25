# Sprint 10 — Mechanical keys hero

## Local review

The homepage now uses the supplied Bodoni Moda name and three original keycaps. Start at [the local production build](http://127.0.0.1:3100/). Select a key, pick its alternate scenario, then try **Open System Explorer**. Escape returns focus to the control that opened the dialog.

The branch `feature/sprint-10-mechanical-hero` started at the fetched `origin/main` commit `647b30601d5a1e2f7056c4d9d1f3dccd1adb30ee`. No commit, push, merge, deployment, dependency or hosting configuration change was made. The existing Next.js agent instructions remain in the working copy of AGENTS.md.

## Design and interaction

The supplied Shafny-Hero.html was opened locally in Chromium and compared with the integrated page. The live site header, theme preference, professional links, availability, work anchor, résumé and all sections below the introduction are retained. Hero-specific rules are scoped to the new component. The heading is server-rendered, selectable SVG text inside one named H1. It wraps at 520 CSS pixels. The layout uses the site's semantic colors, Geist supporting text and the profile location. The Colombo clock is hidden on phones as in the reference.

At 1440 × 900 the heading measures 1339 × 175. The keys start at x = 310, 523 and 949, with widths 273, 453 and 268 pixels, matching the reference. At 390 × 844 the widths are 105, 176 and 109 pixels. Small vertical differences accommodate the retained navigation and availability line. The entrance uses a stagger, vertical travel and slight scale, with tilt on hover. The site retains its reduced-motion behavior.

| Control | Initial example | Alternate example | Destination |
| --- | --- | --- | --- |
| Braces | Cache miss, one PostgreSQL read and population | Redis returns the cached result to Express, PostgreSQL skipped | Redis Caching Simulator |
| Enter | Validated commit still current, release completes | Newer commit blocks packaging and deployment | CI/CD Pipeline Simulator |
| Code | Two matching sample jobs | Successful search with no matches | Job Board case study |

The server supplies the introduction. A small client component handles the buttons, clock and native modal. The walkthrough and existing System Explorer load on demand. The cache and release examples use the Lab's pure transition and release logic. The deployment view condenses the six Lab stages into four decisions. The interface filters fictional listings locally. None of these actions contact project services or run deployment commands. The original Explorer retains layer selection, keyboard navigation, request playback and its ambient motion control. A no-script link leads to the Lab.

Controls support keyboard activation, touch, close, replay, focus return and an atomic status summary. The page Enter shortcut requires a visible Enter key and body focus. It ignores overlays, editing, modifiers, repeats and composition events. Playback timers cancel on scenario change or unmount. Reduced motion shows outcomes immediately.

## Corrections found during verification

- The initial browser run passed 61 of 64. Three checks saw completed key animations because of the prototype's persistent fill. Backwards fill keeps the stagger and releases the animations.
- The following run passed 63 of 64. A delayed native close event could clear a newly opened simulation. Cleanup now runs synchronously on dismissal. An additional same-task close and reopen assertion reproduces the timing.
- A narrow-screen check exposed a transient 93px scroll width on the 89px code key at 320px. The entrance now scales from 96% without rotation. The original asymmetry, shadow, hover tilt and pressed state remain. No overflow suppression or timeout increase was used.

## Changes

| Area | Files |
| --- | --- |
| Hero markup and introduction | `src/app/page.tsx`, `src/content/home.ts` |
| Client controls, playback and Explorer mounting | `src/features/home/MechanicalKeys.tsx`, `Walkthrough.tsx`, `SystemExplorer.tsx` |
| Scoped layout and retirement of obsolete hero rules | `src/styles/mechanical.css`, `home.css`, `motion.css` |
| Original assets | `public/keys/a.webp`, `b.webp`, `c.webp`, `name.woff`, `OFL.txt` |
| Browser coverage | `tests/e2e/mechanical.spec.ts`, `creative.spec.ts`, `design.spec.ts`, `home.spec.ts`, `motion.spec.ts` |
| Report | `docs/SPRINT_10.md` |

All five supplied files match their originals byte for byte. The résumé SHA-256 remains `9A099268775C3D225A51DB8EEA230E3A6EDCD34D253274F2F4E532B2E509644C`. The reference package and review captures are excluded locally through `.git/info/exclude`.

## Local performance

Three homepage runs per build used Lighthouse 13.0.1 with its default mobile simulation, Playwright Chromium and Next.js production builds on the same loopback address. Lighthouse was installed separately in the temporary tools directory. These results are lab measurements on the development computer.

| Metric | Original | Sprint 10 | Change |
| --- | ---: | ---: | ---: |
| Median performance | 67 | 70 | +3 |
| Median LCP | 2,975 ms | 3,212 ms | +237 ms |
| Median CLS | 0 | 0 | 0 |
| Median TBT | 1,725 ms | 1,062 ms | −663 ms |
| Median FCP | 1,083 ms | 1,094 ms | +11 ms |
| Total transfer | 310,538 B | 335,113 B | +24,575 B |
| JavaScript | 160,970 B | 159,895 B | −1,075 B |
| CSS | 13,630 B | 16,315 B | +2,685 B |
| Images | 36,200 B | 57,625 B | +21,425 B |
| Fonts | 74,886 B | 77,316 B | +2,430 B |

| Build | LCP samples in ms | TBT samples in ms | Performance samples |
| --- | --- | --- | --- |
| Original | 3150, 2888, 2975 | 1725, 1846, 734 | 66, 67, 77 |
| Final | 3171, 3361, 3212 | 1042, 1586, 1062 | 71, 65, 70 |

The initial full-size image implementation had a 3,941 ms median LCP. Lighthouse identified oversized keycaps. Next Image now selects widths from the rendered proportions using the supplied originals. The three transfer sizes together fell from 224,143 to 21,425 bytes in mobile simulation. The name font is preloaded locally and the key images use normal eager loading. The LCP element moved from a supporting text span to the name. Measured LCP is still slower than the old page. Script transfer is slightly smaller and CLS stayed at zero. Blocking time varied substantially across runs. The measurements cannot isolate the cost of the name or predict field performance. Check on representative mobile hardware before drawing a production conclusion.

## Verification and review evidence

- `npm run lint` and `npm run typecheck` exited 0. `npm test` passed 27 tests in seven files. `npm run build` completed with 13 static outputs including the three case studies and all three Lab experiments.
- `npm run test:e2e -- --workers=2` passed all 64 Chromium tests in 1.9 minutes on the final build. See `review/sprint-10/settled.log`. `git diff --check` passed with Windows line-ending notices only.
- Chromium captures in both themes at 320, 390, 520, 768, 1024, 1440 and 1920px showed no page overflow. Eight samples of the final entrance at each width also showed zero key overhang. In emulated 200% reflow at five viewport sizes, the name stayed inside the viewport, all dialogs fit horizontally and the smallest key dimension was 79 CSS pixels. This models half-width layout and double pixel density. Native browser zoom, physical devices and assistive technology remain manual checks.
- Browser tests cover focus return, immediate reopening, shortcut guards, six outcomes, replay, reduced motion, fallback fonts, touch, theme persistence, Lab interactions, project filters, case studies and scroll restoration.

Under `review/sprint-10/` the two comparison sheets `compare-1440.png` and `compare-390.png` show the baseline, reference and implementation from left to right. Light is above dark. Individual screenshots use `before-`, `ref-`, `after-` and `mobile-` prefixes. Lighthouse reports are `before1.json` through `before3.json` and `settled1.json` through `settled3.json`. Intermediate audits use `after` and `responsive` prefixes. [Watch the three-key walkthrough](../review/sprint-10/mechanical-hero.webm) for both scenarios on each key and a request through the full System Explorer. This file is local to the review directory.

Local review only. No release action is requested or scheduled.
