# Sprint 06.1 — Engineering Lab refinement

## Scope and repository

Local Sprint 06 checkpoint `d723216` on `portfolio-v2` contains the accepted Lab implementation. The owner's pending AGENTS.md edit remains separate. Sprint 06.1 is unstaged for review. No dependency, public route, deployment, project data or homepage composition changes. The optional CI/CD experiment remains out of scope.

## Request processing

The API Explorer now pairs a compact stage map with the detailed execution trace and JSON inspector. One call to the existing engine produces both views. The map renders every recorded step in order. A vocabulary of possible stages provides only the skipped list. A failed check leads directly to the error response. The endpoint menu limits choices to the selected method. The first-use prompt suggests changing identity or data after sending.

CSS replays the trace at 160 ms per stage, including the active label, in sync with the expanded trace. These intervals illustrate sequence and have no relationship to server timing. A new run replaces the previous animation subtree. Reduced motion shows the final state immediately. The status region announces the result once instead of reading each animated change.

## Cache aside

The old miss trace implied a direct Redis to PostgreSQL link. Counters and storage transitions were already correct. Every directed transfer now has Application at one end by construction. The same transfer list drives arrows, packets, node emphasis and the ordered text explanation.

- A miss carries a request, lookup, miss reply, database query, record, cache fill and response.
- A hit carries a request, lookup, cached record and response. Both PostgreSQL lanes remain dashed and idle.
- Each packet takes 340 ms. A reset or new action removes the previous sequence. Neither the clock nor metrics depend on animation timing.
- The last removal reason persists per key until refill. Text and semantic colours identify hit, miss, freshness, staleness, expiration and invalidation. Metric changes animate at the displayed value.
- The labelled progress element uses the original expiration minus creation as its maximum and expiration minus virtual time as its value. An empty key has no active TTL. Editing the next TTL leaves existing deadlines alone.

## Previews and navigation

The index renders pairs of real simulation results on the server. Native grouped radio inputs switch between a job seeker and missing token, or a cold and repeated read. Each option references its description. The alternatives share a grid area to reserve height. These examples run independently of the full workspaces.

On a direct desktop API load the original shared marker painted at 0 px before moving to the Lab offset of 70 px. The active link now supplies its own underline before measurement. A layout effect measures the active link and observes size changes on both the navigation and its links. The Lab marker switches without a slide. A repeat Chromium probe observed the fallback with shared opacity zero, then the visible shared marker at 70 px with width 26 px. A theme switch produced no displacement. The homepage keeps its moving section marker.

## Validation and visual review

Initial production compilation succeeded. The first Playwright run passed 47 of 48 tests. At 390 px the homepage wordmark test observed scrollY 3860 instead of zero after five seconds. The unchanged check passed three consecutive isolated runs. The cause of that timeout remains unconfirmed.

Screenshots exposed a selector specificity issue on the cache result and a platform default green progress bar. The refined CSS gives the semantic status tokens precedence, styles the native progress track, and puts a solid backing behind transfer descriptions. A new assertion compares rendered text colours against the active theme tokens.

The responsive suite covers 320, 390, 768, 1024, 1440 and 1920 px in both Studio themes. Other checks include direct Lab loads, navigation history, theme changes, keyboard preview selection, matching map and trace order, terminating failures, method compatibility, cache lanes, TTL edits, resets and reduced motion.

### Final checks

| Check | Result |
| --- | --- |
| npm run lint | Passed |
| npm run typecheck | Passed |
| npm test | 19 passed in 5 files |
| npm run build | Passed, 12 static outputs |
| npm run test:e2e | 48 passed in 1.8 minutes including the unchanged mobile wordmark test |
| git diff --check | Passed with Windows line ending warnings |
| Playwright review | 20 passed, including captures and measurement probes |

Explicit and browser Back archive returns measured 0 px difference at both 390 and 1440 px in the initial suite. The same restoration tests passed in the final suite.

### Production measurements

Fresh 1440 × 900 Chromium contexts, font readiness plus 2.2 seconds. As in [Sprint 06](SPRINT_06.md), sizes sum gzip bytes for unique successful script and stylesheet URLs. HTML, media, fonts and data are excluded. CLS uses the largest initial-load session window excluding shifts after recent input.

| Page | JS bytes | JS change | CSS bytes | CSS change | Prior CLS | Final CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| /lab | 156235 | +41 | 15373 | +597 | 0.003355 | 0.002952 |
| /lab/api-explorer | 160953 | +337 | 15373 | +597 | 0 | 0.000210 |
| /lab/caching-simulator | 160391 | +503 | 15373 | +597 | 0.001607 | 0.000183 |

All three recorded small shifts while fonts were loading. The probe does not establish causality. These local measurements exclude later interactions and field conditions. Physical devices, other browser engines and assistive technology combinations remain unverified. Experiments still require JavaScript for execution. The landing comparisons work through native inputs and CSS. No material scope deviations.

## Review files

Run `node node_modules/@playwright/test/cli.js test --config playwright.lab.config.ts` after building to reproduce the review. Generated assets remain ignored in `review/sprint-06.1/`.

- Full-page PNGs use `landing`, `api` or `cache` followed by width (1440 or 390) and theme (light or dark). Desktop captures include the active navigation marker.
- State PNGs include `response-201`, `response-401`, `response-400`, `miss`, `hit`, `ttl`, `expired`, `refill`, `stale` and `invalidated`. Two homepage Lab crops provide a continuity check.
- WebM recordings cover landing comparisons, success, failure, miss-hit, expiration, invalidation, mobile and reduced motion.

## File inventory

- Added `src/features/lab/{Network,Preview,RouteMap}.tsx`, `tests/e2e/refinement.spec.ts` and `docs/SPRINT_06_1.md`.
- Updated `.gitignore`, `src/app/lab/page.tsx`, `src/components/layout/{Header.tsx,useNavigation.ts}`, `src/features/lab/{ApiExplorer.tsx,CacheLab.tsx,cache.ts}`, `src/styles/{components,lab}.css`, `tests/unit/lab.test.ts` and `tests/review/lab.spec.ts`.
- No removals. No Sprint 07 work started.
