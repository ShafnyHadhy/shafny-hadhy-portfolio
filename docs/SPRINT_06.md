# Sprint 06 · Interactive Engineering Lab

## Executive summary

Two independently loaded experiments let visitors change a request or the state of a cache and inspect the consequences. All records are fictional. Nothing in the Lab connects to a production service. The project archive, 13 records, case studies, hero artwork and existing public anchors remain intact.

## Checkpoint and scope

On portfolio-v2, the 22 reviewed Sprint 05 paths were committed locally as `d82e289 feat: introduce engineering case studies and project archive`. The owner’s pending AGENTS.md edit retained its working-copy hash f30380b452c21d36d42bc72eba672f7dd0aff010. Local v5 already pointed at cb765be, differing from the baseline in the standing instructions. It was left untouched. Sprint 06 changes remain unstaged and uncommitted. No push, deployment or external project modification occurred.

## Routes and architecture

| Route | Experience |
|---|---|
| /#lab | Preserved homepage section with direct links and a Lab introduction |
| /lab | Server-rendered experiment index with interactive disclosures and Job Board links |
| /lab/api-explorer | Request builder, executed stages, response inspector and resettable local records |
| /lab/caching-simulator | Virtual clock, cache diagram, key inspector and derived event counters |

The main Lab link opens /lab. More sections in About still reaches the original fragment. The three new static routes use the common metadata builder and sitemap. Server components render page structure, context and links. ApiExplorer and CacheLab own independent client state. Their typed engines accept plain inputs and return results without timers or network requests. No new dependency, service worker, API route or persistent browser storage was introduced. Theme persistence continues through the existing provider.

## API contract and evidence

The [Job Board audit](PROJECT_EVIDENCE_AUDIT.md) at ca760747e66dafc19d2804c2b94b27e1d7d10fca supports route shapes, public reads, role-specific access, employer ownership and duplicate prevention. The following are deliberately local contracts.

| Simulated route | Behavior |
|---|---|
| GET /api/jobs | Filter open jobs by case-insensitive title substring and a strict limit of 1–50 |
| GET /api/jobs/:id | Find a job by its numeric identifier |
| POST /api/applications/:jobId | Check the mock seeker, optional cover letter and open state, then enforce one application per job for that seeker |
| PATCH /api/jobs/:id | Check employer role and title input, load the job and verify its owner before saving |

Ten presets cover the list, search, detail, successful application, invalid body, missing token, wrong role, permitted edit, wrong owner and missing record. Presets change the draft while keeping existing local writes. Sending the same application twice produces a 409 conflict. Other responses cover 200, 201, 400, 401, 403 and 404. Rejection records the failing step and returns a response immediately. Copy JSON uses the browser clipboard with a manual fallback.

The actor selector models identity using fictional bearer labels. No token is signed, accepted from a visitor or transmitted. The example checks the content type on writes, supports only the displayed fields, and limits supplied text to 200 characters. Query validation, mock IDs and simplified search are teaching choices. The model omits real JWT verification, password handling, the application rate limiter, SQL ranking and feed caching. The cache experiment is separate.

## Cache model

Cold cache starts empty. Repeated request warms key 1. TTL expiration warms key 1 then advances 30 seconds. Stale data warms it and edits the database. Explicit invalidation adds eviction to that sequence. Independent keys warms key 1 and selects key 2. Every preset starts a fresh run and includes its setup events in the displayed counts.

One read increments either hits or misses. A miss adds one database read and cache write. Hits preserve the original deadline and may return an older title. Updating the database toggles a title without changing the cache. Advancing the clock expires all entries at or past their deadlines. Invalidations count removed entries, including those removed by clearing. Clearing retains clock, history and database changes. Reset restores the initial state. Hit rate is rounded to a whole percent and remains undefined before the first request.

The diagram represents operations coordinated by the application. The miss path between Redis and PostgreSQL expresses lookup, database read and cache population. It implies no direct connection between those services. The real Job Board caches listing URLs for 300 seconds and scans matching keys on job writes. Here two title keys, manual invalidation and a default 30-second TTL isolate the trade-off. Configurable TTL and clock jumps accept whole seconds from 1 through 3600. No wall-clock playback, benchmark or latency claim is included.

## Design and accessibility

The landing page pairs editorial introductions with dotted preview diagrams. Both workspaces separate input from output with a single rule. Native selects, labels, buttons, disclosures, announced status, visible keyboard focus and text equivalents supplement highlighted JSON and SVG paths. Keyed output replaces previous animation on repeat actions. CSS controls finite packet movement and trace highlights. Reduced motion exposes the same final state immediately.

The first mobile pass showed controls separated from their results by a long scroll. A compact result link now jumps to the inspector without forcing scroll or moving focus on every operation. The screenshot harness returns to the top after sending requests so the sticky header is captured at its proper position. A measured navigation-marker check waits for the correct active link before desktop capture.

Final screenshot and recording review showed distinct themes, the request and response together, the 403 path stopping at the role check, and an inactive PostgreSQL node on the warm path. The desktop API videos were recaptured at 1440 × 1280 to keep the send action and full trace in view. Both replacement recordings passed their focused run. The final test-only edits passed targeted ESLint and the project typecheck. All eight videos decoded in Chromium.

## Validation

| Command | Final result |
|---|---|
| npm run lint | Exit 0 |
| npm run typecheck | Exit 0 |
| npm test | 19 passed across 5 files, including 6 domain tests |
| npm run build | Compiled in 9.1s, TypeScript 18.5s, 12/12 outputs generated |
| npm run test:e2e | 44 passed in 3.1 minutes on the final run with a separate output folder |
| git diff --check | Exit 0 with Windows line-ending notices |
| Lab review configuration | 20 passed in 5.3 minutes, covering screenshots, recordings and 9 measurement visits |

The initial lint run rejected four raw internal links, now Next links. Initial browser checks found the short active Lab underline extended beyond its link on mobile. Its width now respects the available space. A test using programmatic focus after pointer input now uses Tab and checks both focus and outline. A later run passed 43/44 because a loose Search locator matched both a preset and the field. The final test selects the exact textbox. The previous planned-only assertions were replaced by checks for real links and active experiments. No validation rule was disabled.

Browser coverage includes light and dark layouts at 320, 390, 768, 1024, 1440 and 1920px, the 8 direct page URLs and metadata, missing pages, keyboard and touch interaction, theme persistence, simulation outcomes, case studies and reduced motion. Archive return at 1440 and 390 measured 2,039px and 3,217px respectively before and after both explicit return and browser Back. The filtered homepage returned to 1,821px and 2,324px respectively. All measured deltas were 0px.

## Production measurements

The existing [production probe](../tests/review/study-metrics.spec.ts) used fresh 1440 × 900 Chromium contexts, waited for font readiness plus 2.2 seconds and measured initial load. It sums gzipped decoded JS and CSS responses once per successful URL. HTML, data responses, fonts and media are excluded. CLS uses the largest layout-shift session window excluding recent user input. These single-machine results do not measure field performance or simulated server speed.

| Route | JS gzip bytes | CSS gzip bytes | Load CLS |
|---|---:|---:|---:|
| / (two loads) | 163200 | 12386 | 0.000124 both |
| /projects | 163200 | 12386 | 0.000022 |
| Each of three case studies | 162406 | 14526 | 0.000022 each |
| /lab | 156194 | 14776 | 0.003355 |
| /lab/api-explorer | 160616 | 14776 | 0 |
| /lab/caching-simulator | 159888 | 14776 | 0.001607 |

Compared with [Sprint 05](SPRINT_05.md), the observed existing routes each added 50 bytes of compressed JS and 70 bytes of compressed CSS. The experiments loaded 4,422 and 3,694 additional compressed JS bytes respectively over the Lab index. Small shifts occurred near font readiness on the index and cache page. The probe does not establish their exact cause or cover all interactions.

## Local review assets

The ignored [Sprint 06 directory](../review/sprint-06/) can be regenerated after a production build with `npm run test:e2e -- --config playwright.lab.config.ts`. The review configuration runs independently of the CI browser suite.

| Full-page PNG | Desktop light | Desktop dark | Mobile light | Mobile dark |
|---|---|---|---|---|
| landing | [View](../review/sprint-06/landing-1440-light.png) | [View](../review/sprint-06/landing-1440-dark.png) | [View](../review/sprint-06/landing-390-light.png) | [View](../review/sprint-06/landing-390-dark.png) |
| api | [View](../review/sprint-06/api-1440-light.png) | [View](../review/sprint-06/api-1440-dark.png) | [View](../review/sprint-06/api-390-light.png) | [View](../review/sprint-06/api-390-dark.png) |
| cache | [View](../review/sprint-06/cache-1440-light.png) | [View](../review/sprint-06/cache-1440-dark.png) | [View](../review/sprint-06/cache-390-light.png) | [View](../review/sprint-06/cache-390-dark.png) |

Additional captures include [home-light](../review/sprint-06/home-light.png), [home-dark](../review/sprint-06/home-dark.png), [response-201](../review/sprint-06/response-201.png), [response-401](../review/sprint-06/response-401.png), [response-400](../review/sprint-06/response-400.png), [miss](../review/sprint-06/miss.png), [hit](../review/sprint-06/hit.png), [expired](../review/sprint-06/expired.png), [refill](../review/sprint-06/refill.png), [stale](../review/sprint-06/stale.png), [invalidated](../review/sprint-06/invalidated.png).

Recordings include [landing](../review/sprint-06/landing.webm), [success](../review/sprint-06/success.webm), [failure](../review/sprint-06/failure.webm), [miss-hit](../review/sprint-06/miss-hit.webm), [expiration](../review/sprint-06/expiration.webm), [invalidation](../review/sprint-06/invalidation.webm), [mobile](../review/sprint-06/mobile.webm), [reduced](../review/sprint-06/reduced.webm).

## Changed files

**Created**

- `playwright.lab.config.ts`
- `src/app/lab/api-explorer/page.tsx`
- `src/app/lab/caching-simulator/page.tsx`
- `src/app/lab/layout.tsx`
- `src/app/lab/page.tsx`
- `src/content/lab.ts`
- `src/features/lab/ApiExplorer.tsx`
- `src/features/lab/CacheLab.tsx`
- `src/features/lab/Shell.tsx`
- `src/features/lab/api.ts`
- `src/features/lab/cache.ts`
- `src/styles/lab.css`
- `tests/e2e/lab.spec.ts`
- `tests/review/lab.spec.ts`
- `tests/unit/lab.test.ts`
- `docs/SPRINT_06.md`

**Modified**

- `.gitignore`
- `docs/ARCHITECTURE.md`
- `docs/DESIGN_SYSTEM.md`
- `docs/HOMEPAGE_BLUEPRINT.md`
- `src/app/page.tsx`
- `src/components/layout/Header.tsx`
- `src/components/layout/useNavigation.ts`
- `src/content/home.ts`
- `src/content/seo.ts`
- `src/styles/components.css`
- `tests/e2e/creative.spec.ts`
- `tests/e2e/foundation.spec.ts`
- `tests/e2e/home.spec.ts`
- `tests/e2e/motion.spec.ts`
- `tests/review/study-metrics.spec.ts`
- `tests/unit/content.test.ts`

No files removed. AGENTS.md remains outside this inventory.

## Limitations and readiness

The experiments need JavaScript for execution. Introductory text, navigation, disclosures and case-study evidence work independently of the simulation engines. Testing used local production Chromium with emulated viewports. Physical devices, additional browser engines, assistive technology combinations, field performance and hosted CI remain unverified.

The optional deployment simulator is deferred to keep the sprint focused on the two stateful experiments. The existing Job Board workflow inspector remains available and no unfinished experiment appears in the sitemap. Ready for owner review before Sprint 07. No Sprint 07 work has started.
