# Sprint 04 — Homepage experience

## 1. Executive summary

The homepage now opens with a selectable engineering model and leads visitors from the work Shafny does to the projects where he has done it. The only personal image on the page sits in About. Project records, metadata, screenshots, résumé and existing routes are intact. The Lab introduces two planned experiments. Neither has a launch control or a new route.

## 2. Git status and Sprint 03 checkpoint

The starting branch was `portfolio-v2` at `02cfa40`. The 32 paths matched the 15 creations and 17 modifications recorded in Sprint 03. The index contained no unrelated work. The local checkpoint `f3efd21 feat: establish portfolio visual design system` left a clean working tree. Sprint 04 is unstaged for review. Local `v5` remains at `cb765be`. No push or deployment occurred.

## 3. Concept

The [homepage blueprint](HOMEPAGE_BLUEPRINT.md) preceded implementation. The first screen pairs a short engineering statement with an exploded axonometric drawing. Its highlighted plane explains a capability, then links to evidence. The same fine rules and technical labels recur in the project stories and work examples. The [design system](DESIGN_SYSTEM.md) records these decisions.

## 4. Desktop and mobile composition

At 960px and wider, the introduction takes seven of twelve columns and the Explorer takes five. At 640–959px the drawing and inspector share a row beneath the introduction. Phones put the drawing directly after the actions and availability, with the inspector underneath. The primary navigation is Work, Lab, About and Contact. About links to Experience and Toolkit. The Work section opens the complete archive. Theme and résumé controls remain in the header.

## 5. Before and after

The [previous opening](../review/sprint-03/home-light-1440.png) gave the owner’s picture as much space as the introduction. The [new opening](../review/sprint-04/light-1440-hero.png) gives that space to a runnable request example. A row of evidence links bridges the hero and Work. The former six identical project cards become one large story, two complementary studies and three expandable rows. The second half uses a full-width Lab introduction, role-specific engineering examples, a grouped toolkit, a brief personal and academic section and direct contact links.

## 6. System Explorer

The client component owns selection and a single cancellable step timer. The inline SVG includes a browser surface, processor, database cylinders and infrastructure plane. Native buttons provide the same selection as tapping the drawing. Selecting a layer cancels playback. The live inspector pairs technology examples with one relevant project capability. The tools are alternatives drawn from different contexts. For example, a link to Job Board delivery does not establish which CI provider that repository uses.

The conceptual search simulation spends 900ms on each step. Interface sends a search, application checks filters, data returns matches, application prepares a response and interface displays it. These are presentation intervals. No live requests, latency or operational metrics are simulated as measured facts. Deployment stays separate on a dashed connection. Reduced motion displays the whole sequence immediately.

## 7. Project hierarchy

The original featured array remains `[10, 4, 1, 12, 13, 11]`. The explicit homepage order is `[10, 1, 4, 11, 13, 12]`, following the owner’s current brief. The archive still lists all 13 original records in source order.

| Presentation | Evidence |
|---|---|
| Job Board SaaS Platform | Real search screenshot, solo REST API, PostgreSQL full-text search, Redis caching, JWT and permissions, Docker and high-level delivery |
| CareBridge | Service responsibilities from the team record, including the teammate’s contribution to the appointment controller |
| CocoSmart | Actual landing screenshot, team coordination, integration, marketplace, finance and shared authentication scope |
| Atlas, Invoice Reader and Solar Link | Native disclosures with the existing implementation details, links and contribution boundaries. Atlas is in development |

## 8. Content and evidence

The project and case-study records support the technical summaries. CI/CD and automated OCI deployments are owner-confirmed. Detailed verification remains pending. No CareBridge screenshot was supplied, so a contribution figure shows the two services without inventing a product view or deployment topology. Both employment titles, dates, employer, education and all 21 technologies are retained. The six toolkit areas link to examples. Employment copy draws on existing document extraction, access control, receipt and transaction workflows. The exact research topic and individual focus come from the owner’s brief and are marked ongoing. No results or additional employer materials were published.

## 9. Motion and accessibility

The layer buttons support Tab, Enter, Space and arrow selection. The inspector announces changes. A single directional trace shows each request hop. The existing mobile disclosure, Escape return, first-tab skip link and fragment targets remain. Project previews lift slightly and the target marker introduces a section on anchor navigation. Reduced motion removes transitions and animated traces. The default HTML includes the professional copy, links, disclosures and a text alternative to the Explorer.

## 10. Responsive validation

The browser matrix covers all five public pages at 320, 390, 768, 1024, 1440 and 1920px in Studio Light and Studio Dark. All 60 layouts passed the overflow, text bounds, image proportions and navigation checks. The homepage test checks for media elements and image URLs in the hero at each width and verifies the portrait in About. At 320px the four native layer controls have at least 44px of height.

| Filtered return | 1440 × 900 before → after | 390 × 844 before → after |
|---|---|---|
| Homepage via CareBridge | 1823 → 1823 | 2282 → 2282 |
| Archive via explicit link | 2068 → 2068 | 3103 → 3103 |
| Archive via browser Back | 2068 → 2068 | 3103 → 3103 |

All six measurements had 0 CSS pixels of drift. The Web App filter and focus returned with the list. Both archive paths also reopened Revolve details.

## 11. Automated results

| Command | Final local result |
|---|---|
| `npm run lint` | Passed, no diagnostics |
| `npm run typecheck` | Passed, strict TypeScript |
| `npm test` | 13 passed in four files in 4.95s |
| `npm run build` | Next.js compiled in 8.6s and generated 9/9 static outputs |
| `npm run test:e2e` | 25 passed in 58.6s, no unexpected browser errors |
| `git diff --check` | Passed, Windows line-ending notices |
| Production review capture | One passed in 50.3s, 28 PNG files |

The original 20 browser scenarios remain. Navigation checks follow Work to the archive and use the relocated links for Toolkit and Experience. Five additional scenarios exercise hero media exclusion, Explorer controls and evidence, simulation order and cancellation, touch with reduced motion, and project hierarchy with disclosures. Existing route checks passed for all five 200 responses, unknown-route 404s, canonical and social metadata, essential server HTML, anchors, filters, focus, local assets and résumé access.

An intermediate unit run caught a missing JSX brace during SVG refinement. After correction the full unit suite passed. An expanded browser run initially passed 24/25. Changing the theme immediately on load and reloading left the page in light mode. The selector now stays disabled until hydration, and the test checks the applied theme and persisted preference before reload as well as the result afterward. The full suite passed on rerun. Node emitted terminal color notices.

## 12. Performance

The homepage remains static. Server components render content and project summaries. New interactive code is limited to the Explorer. It uses inline SVG and CSS without an animation library, background loop or remote API. Layer data lives separately from the server-side homepage content. The two large project images use Next Image with intrinsic dimensions and responsive sizes. The small About image reuses the existing WebP. No dependencies changed. No Lighthouse or field-performance score was measured.

## 13. Screenshots

Reproduce with `npm run build` followed by `npm run test:e2e -- --config playwright.home.config.ts`. The isolated production review server uses loopback port 3212. The capture test interacts with two layer controls to verify hydration, waits for local fonts and image decoding, and checks the computed theme backgrounds. The 28 local PNGs under `review/sprint-04/` are ignored by Git.

| View | Light | Dark |
|---|---|---|
| Desktop hero | [Light](../review/sprint-04/light-1440-hero.png) | [Dark](../review/sprint-04/dark-1440-hero.png) |
| Desktop full | [Light](../review/sprint-04/light-1440-full.png) | [Dark](../review/sprint-04/dark-1440-full.png) |
| Mobile hero | [Light](../review/sprint-04/light-390-hero.png) | [Dark](../review/sprint-04/dark-390-hero.png) |
| Mobile full | [Light](../review/sprint-04/light-390-full.png) | [Dark](../review/sprint-04/dark-390-full.png) |
| Infrastructure selected | [Light](../review/sprint-04/light-1440-layer.png) | [Dark](../review/sprint-04/dark-1440-layer.png) |
| Simulation at data access | [Light](../review/sprint-04/light-1440-simulation.png) | [Dark](../review/sprint-04/dark-1440-simulation.png) |
| Flagship | [Light](../review/sprint-04/light-1440-flagship.png) | [Dark](../review/sprint-04/dark-1440-flagship.png) |
| Engineering Lab | [Light](../review/sprint-04/light-1440-lab.png) | [Dark](../review/sprint-04/dark-1440-lab.png) |

Additional hero captures cover 320, 768, 1024 and 1920px. Mobile flagship and Lab captures use the 390px prefix.

## 14. File inventory

**Created (12)**

- `docs/HOMEPAGE_BLUEPRINT.md`, `docs/SPRINT_04.md`
- `playwright.home.config.ts`
- `src/content/explorer.ts`, `src/content/home.ts`
- `src/features/home/FeaturedWork.tsx`, `src/features/home/StackDrawing.tsx`, `src/features/home/SystemExplorer.tsx`
- `src/styles/home.css`
- `tests/e2e/home.spec.ts`, `tests/review/homepage.spec.ts`, `tests/unit/home.test.ts`

**Modified (11)**

- `.gitignore`, `docs/DESIGN_SYSTEM.md`, `playwright.review.config.ts`
- `src/app/page.tsx`, `src/components/layout/Header.tsx`, `src/components/layout/ThemeToggle.tsx`
- `src/features/projects/FilterList.tsx`, `src/features/projects/ProjectList.tsx`
- `src/styles/pages.css`, `tests/e2e/design.spec.ts`, `tests/e2e/foundation.spec.ts`

No files removed. The earlier capture configuration now targets its original spec explicitly. Generated screenshots are excluded from this inventory.

## 15. Limitations

Validation used simulated Chromium viewports on Windows. Physical devices, other engines, assistive technology, hosted CI, external availability and production behavior remain unverified. The design-taste-frontend template gate reported `GATE: OFF (no build active)`. The project uses its own Next.js and Playwright checks. The social preview still carries the older headline. An approved replacement and updated résumé remain release work.

## 16. Visual review and refinement

The new opening leads with engineering work and the portrait is confined to About. Both themes use the same study hierarchy and keep the active layer distinct by shape, emphasis and color. The interface provides technical context before scrolling. Mobile places the actions before the drawing. The large Job Board screenshot and story have priority over the paired studies and ruled supporting entries. The employment and research sections use the owner’s records without invented outcomes.

The first captures showed a tightly tracked headline, partial overlap of the processor symbol and highlighting of the dashed deployment link during the data step. The refinement pass relaxed tracking, enlarged narrow-screen text, reduced plane depth, reserved space for the inspector and added a directional trace to each synchronous hop. The dashed link stays neutral during playback. Narrow screens have extra clearance for touch. Toolkit and Experience shortcuts moved into About to keep Contact focused on reaching Shafny.

## 17. Sprint 05 readiness

Ready for owner visual review. The project archive and detailed study redesign, repository-level delivery verification and interactive Lab experiments remain outside this implementation. Sprint 05 has not started.
