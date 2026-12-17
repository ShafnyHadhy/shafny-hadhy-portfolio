# Sprint 05 · Engineering project experience

## Summary

Three static studies now let readers follow decisions from the application interface to storage, service calls or release tooling. The archive retains all 13 records, the six featured references, category filters and restoration code. Atlas remains in development and has no new route. There are no new dependencies, backend calls or client components.

## Checkpoint and scope

On portfolio-v2, the prior 23 paths matched Sprint 04.2. Local checkpoint `7810377 feat: introduce advanced portfolio motion and creative interactions` contains only those paths. AGENTS.md remained outside that commit and outside Sprint 05, with working-copy hash f30380b452c21d36d42bc72eba672f7dd0aff010. No changes to v5, external repositories, public assets, résumé or deployment. Sprint 05 remains uncommitted.

## Evidence and attribution

[The project evidence audit](PROJECT_EVIDENCE_AUDIT.md) links claims to pinned lines and distinguishes code, owner disclosures, runtime observations and future plans. Read-only GitHub main snapshots on 16 December 2026 follow.

| Repository | Commit |
|---|---|
| [jobboard-api](https://github.com/ShafnyHadhy/jobboard-api/tree/ca760747e66dafc19d2804c2b94b27e1d7d10fca) | `ca760747e66dafc19d2804c2b94b27e1d7d10fca` |
| [health_care_appointment-microservices](https://github.com/ShafnyHadhy/health_care_appointment-microservices/tree/8874ff7a74498767ebb333059eaf430f6608784f) | `8874ff7a74498767ebb333059eaf430f6608784f` |
| [cocosmart-frontend](https://github.com/ShafnyHadhy/cocosmart-frontend/tree/772d4dbe4c722cc1494c2a99889814169fe07b53) | `772d4dbe4c722cc1494c2a99889814169fe07b53` |
| [cocosmart-backend](https://github.com/ShafnyHadhy/cocosmart-backend/tree/18b37d1da10b74956a8ca5c0b6a4992031b442e6) | `18b37d1da10b74956a8ca5c0b6a4992031b442e6` |
| [atlas-workflow-automation](https://github.com/ShafnyHadhy/atlas-workflow-automation/tree/ffaf51ff414ff7facdc67e2598d167c34c2cf3c2) | `ffaf51ff414ff7facdc67e2598d167c34c2cf3c2` |

- **Job Board.** The solo study traces React, Axios, Express, resource routers, Redis, controller decisions, Prisma and PostgreSQL. A public feed hit bypasses the controller. A miss reaches it. An application checks identity, role and a per-user counter before the controller verifies job state. A relational view and Prisma excerpt explain why duplicate submissions conflict. Ranked search and simple filter queries take different branches. Job cache invalidation finishes asynchronously.
- **Delivery.** The six-stage inspector follows Node 24 schema and syntax validation, workflow gating, SHA checks, packaging, private transfer and remote handoff. GitHub reported success for CI and deployment. The API test script is a placeholder. The container entry point starts Node. The README documents migration separately. The previous automatic migration claim was removed. A successful workflow cannot establish live topology, rollback, readiness or the active release version.
- **CareBridge.** The service view separates the gateway from the owner’s Jitsi session work and shared booking controller. Direct HTTP dependencies are visible. The Compose file defines a Mongo service. No independent database, event broker or failure isolation is inferred.
- **CocoSmart.** The checkout view follows local cart data through server pricing, stock reduction and separate income recording. The finance module and integration responsibilities remain scoped to the team lead. Most current authentication belongs to a teammate. Team review and conflict resolution are owner-reported.
- **Atlas.** Source includes React Flow editing, draft saving and publishing beyond the README summary. The documented execution design, workers and integrations remain future work.

The two public frontend pages returned matching titles and HTTP 200. Job Board health returned 200 with status ok. No authenticated actions or data mutations were attempted. The availability labels retain the distinction between a responding page and a verified business transaction.

## Architecture and visual review

Typed server data in engineering.ts drives Architecture, RequestFlow, Steps, DataModel and Delivery. HTML radio groups sit on the same grid as the SVG paths. Arrow keys, touch and pointer selection update the adjoining explanation without hydration. The native selected state controls a short reveal and progress track. The diagrams contain no simulated traffic metrics. Reduced motion removes animation. Section navigation retains the original anchors. The archive highlights studies and displays ownership and implementation separately.

The first desktop and 320px captures exposed connectors displaced by the shared diagram gap and alignment. Explicit grid alignment, zero internal gap and a top-left SVG origin put the wires back on the node centers. The inspector now fills its row, with the selected name on a separate line. A stage progress track clarifies where the reader is in each path. Browser checks compare node centers with the SVG coordinate system at 320, 390, 768, 1024, 1440 and 1920px.

A second pass removed a persistent dash pattern that cut off the Redis connection at desktop width and scoped the paragraph measure to the introduction. Final captures show the Redis branch, booking fan-out and checkout split with full-width descriptions. I inspected decoded frames of all four recordings. The pipeline and request paths show the current step and matching text, while the mobile view keeps schema and search notes in one column.

## CLS investigation and bundle comparison

The production Playwright probe used fresh 1440 × 900 Chromium contexts. It tracks layout-shift entries without recent input and takes the largest window sum with gaps under one second and a maximum five-second window. Samples cover load through font readiness plus 2.2 seconds. This is local load CLS, without a full-session field population.

The two checkpoint homepage visits recorded 0 and 0.021069. The second shift occurred about 967ms into load with fonts still loading. A controlled 1.8s font delay reproduced 0.020630 with motion both enabled and reduced. The 48ch paragraph changed from 567 × 93px to 636 × 62px when Geist loaded. Centering the shorter introduction moved its top down 15.5px. Changing the measure to 32em removes dependence on the current zero glyph while preserving the composition.
With the same forced delay, the paragraph remained 640 × 62px and the introduction stayed at y=204.19px. The residual shift was 0.000408 in both modes. The availability transform ran only in normal mode. No animation-specific layout change was identified. A pilot archive sample reached 0.011494 while fonts loaded. Its paragraph now also uses an em measure.

| Page | Load CLS before | Load CLS final | Gzip JS before → final (bytes) | Gzip CSS before → final (bytes) |
|---|---:|---:|---:|---:|
| Home (two runs) | 0 / 0.021069 | 0.000124 / 0.000124 | 156144 or 163150 → 163150 | 12108 → 12316 |
| Archive | 0 | 0 | 163150 → 163150 | 12108 → 12316 |
| Job Board | 0.000038 | 0.000022 | 162356 → 162356 | 12108 → 14456 |
| CareBridge | 0.000022 | 0.000022 | 162356 → 162356 | 12108 → 14456 |
| CocoSmart | 0 | 0 | 162356 → 162356 | 12108 → 14456 |

The probe sums locally gzipped bodies of unique successful JS and CSS requests. Observed homepage script totals varied in the baseline. The larger sample matched the Sprint 04.2 report. Case studies added 2,348 compressed stylesheet bytes per visit and no measured JS delta. Home and archive CSS grew by 208 bytes. HTML, RSC responses, media, fonts and network overhead are outside those estimates. Concurrency and font timing affect the measurements.

## Validation

| Check | Result |
|---|---|
| npm run lint | Exit 0 |
| npm run typecheck | Exit 0 |
| npm test | 13 passed across four files, 11.19s |
| npm run build | Next.js production compiled in 6.6s, TypeScript 15.3s, 9/9 generated outputs in 2.5s |
| npm run test:e2e | 41 passed in 2.9 minutes. Final rerun with separate output folder also passed 41/41 in 3.0 minutes |
| git diff --check | Exit 0, Windows line-ending notices |
| Playwright study review | 14 passed in 3.8 minutes, including captures and measurement runs |

One unit test initially failed because revised status text omitted the explicit CI/CD label. Restoring that claim fixed it without changing the test. The first capture timed out waiting for lazy images inside closed archive details. That run was stopped and the capture harness now waits for fonts and decodes images outside closed disclosures. Existing asset checks remained intact.

Checks cover five public pages, direct static content and metadata, 404s, keyboard and touch controls, filters, theme persistence, no-script architecture controls and reduced motion. The final reduced-motion archive tests measured 2,039px before and after desktop navigation and 3,217px at mobile width for both explicit return and browser Back. Homepage returns measured 1,821px and 2,324px respectively. All measured differences were 0px. Existing focus checks passed.

## Local review

[Review directory](../review/sprint-05/) is ignored by Git. Reproduce after building with `npm run test:e2e -- --config playwright.study.config.ts`.
| Full page | Desktop light | Desktop dark | Mobile light | Mobile dark |
|---|---|---|---|---|
| job-board | [PNG](../review/sprint-05/job-board-1440-light.png) | [PNG](../review/sprint-05/job-board-1440-dark.png) | [PNG](../review/sprint-05/job-board-390-light.png) | [PNG](../review/sprint-05/job-board-390-dark.png) |
| carebridge | [PNG](../review/sprint-05/carebridge-1440-light.png) | [PNG](../review/sprint-05/carebridge-1440-dark.png) | [PNG](../review/sprint-05/carebridge-390-light.png) | [PNG](../review/sprint-05/carebridge-390-dark.png) |
| cocosmart | [PNG](../review/sprint-05/cocosmart-1440-light.png) | [PNG](../review/sprint-05/cocosmart-1440-dark.png) | [PNG](../review/sprint-05/cocosmart-390-light.png) | [PNG](../review/sprint-05/cocosmart-390-dark.png) |
| archive | [PNG](../review/sprint-05/archive-1440-light.png) | [PNG](../review/sprint-05/archive-1440-dark.png) | [PNG](../review/sprint-05/archive-390-light.png) | [PNG](../review/sprint-05/archive-390-dark.png) |

[architecture](../review/sprint-05/architecture.webm) · [request](../review/sprint-05/request.webm) · [pipeline](../review/sprint-05/pipeline.webm) · [mobile](../review/sprint-05/mobile.webm)

Chromium decoded all four recordings at 20.80s, 28.72s, 14.04s and 29.40s respectively. Each of the eight light and dark screenshot pairs has distinct files.

## File inventory

**Created**

- `docs/PROJECT_EVIDENCE_AUDIT.md`
- `playwright.study.config.ts`
- `src/content/engineering.ts`
- `src/features/projects/Engineering.tsx`
- `src/styles/studies.css`
- `tests/e2e/studies.spec.ts`
- `tests/review/study-font.spec.ts`
- `tests/review/study-metrics.spec.ts`
- `tests/review/study.spec.ts`
- `docs/SPRINT_05.md`

**Modified**

- `.gitignore`
- `docs/ARCHITECTURE.md`
- `docs/CONTENT_GUIDELINES.md`
- `docs/DESIGN_SYSTEM.md`
- `src/app/projects/[slug]/page.tsx`
- `src/content/caseStudies.ts`
- `src/content/models.ts`
- `src/content/projects.ts`
- `src/features/projects/ProjectList.tsx`
- `src/features/projects/ProjectMedia.tsx`
- `src/styles/home.css`
- `src/styles/pages.css`

No files removed. The pending AGENTS.md edit belongs to the owner.

## Limits and handoff

Local Chromium checks do not cover physical devices, every rendering engine, screen-reader combinations or hosted CI. CSS relies on modern grid and :has support. External checks cover the audit date only. Attribution of shared work follows existing disclosures.

No owner answer is required for the published scope. Before describing server internals, can the owner confirm which deployment steps handle migrations, health validation and rollback, and what details may be disclosed? Before connecting future experiments to any service, confirm the permitted sandbox and data policy. The tested foundation is ready for owner review ahead of Sprint 06. No Lab implementation has started.
