# Sprint 10.3 — Local production performance

## Scope and reproducibility

The working branch is `feature/sprint-10-mechanical-hero`. The baseline includes the uncommitted, approved Sprint 10–10.2 work. No release operation or configuration change was made. The local production server uses http://127.0.0.1:3100/ and Next.js 16.5.2. Both passes used a fresh production build, the same port, sequential runs and Chromium 160.0.8195.19 on Windows. No development server was measured.

Lighthouse 13.0.1 ran from the existing temporary tools installation. Three runs per device and route, six routes and two builds yielded 72 reports used in the comparison. Each metric is the median of its three observations. The runner uses the standard mobile simulation (150 ms RTT, 1,638.4 Kbps and 4× CPU slowdown) and bundled desktop config with storage reset enabled. Server image caches and host load are uncontrolled. The first home request on each build may include Next image generation. These are local lab samples, not production Core Web Vitals.

See `review/sprint-10-3/` for bench.cjs, visual.cjs, summary.cjs, inspect.cjs, before/ and after/ reports, first-run compressed traces for every configuration, *-diagnostics.json waterfalls and JS coverage estimates, compare.json, recordings and screenshots. Each LHR includes configSettings. The trial/ folder is a rejected intermediate build. Its 256px cream keys lost visible texture at 1366px. The final version retains 384px sources there.

## Findings ranked by impact and risk

1. **Layout and style are expensive, with high risk from layout shortcuts.** Baseline mobile homepage style/layout ranged from 397 to 1,962 ms across runs. One initial layout involved 695 dirty objects. The desktop forced reflow report included unattributed work. It cannot establish a specific React component as the cause. The final homepage mobile performance range was 70–84 against 73–96 before. In two final mobile runs the font finished within 78 ms and the images within 105 ms of observed navigation, yet simulated style/layout was 1,640–1,727 ms. The first run took roughly 1.2s to finish the images. Raw network times and simulated timings use different clocks. The mobile LCP was the SVG name throughout. The desktop LCP varied between Enter and the name. The initial CSS is render-blocking and small relative to JS. The name font already has a preload. No third-party service is required by the hero.
2. **First interaction had a reproducible delay, low risk to address.** The previous lazy component suspended behind a null fallback. Instead of adding the modal to initial hydration, import its module on pointer intent, focus or touch and await it on activation. The latest connected trigger wins. The modal still mounts only on demand. Keep the 570/330ms animation and existing scenarios. No idle preloads.
3. **Shared JS dominates transfer.** The two shared Next/React chunks had about 54 KB estimated unused JS on a single homepage navigation. This does not mean those bytes can safely be deleted. Coverage excludes later navigation and interaction. Script evaluation and parsing include framework work. No React profiler was injected, so exact hydration time is unknown. The toolkit already uses native details, the homepage Lab links are server-rendered, the Explorer is in the optional panel and project cards rely on filter and history restoration. Preserve these boundaries. Use an empty server search snapshot to avoid an extra filter render on ordinary visits and guard restoration until the URL matches.
4. **Low-risk work removed.** Read both marker measurements before changing styles. Update the isolated clock at minute boundaries and stop it in hidden tabs. Existing scroll effects already batch reads and writes, observe visibility and use passive scrolling. Explorer pulses stop while hidden. No new frame loop, persistent layers or animation removal.
5. **Load order.** The original shadows are pseudo-elements independent of image readiness, and the callout was visible even before the orange image loaded. Existing Next Image load callbacks now mark each decoded key independently. CSS fades in its shadow and gates the callout on Enter. Actual images remain eager, with high priority for Enter. The responsive size hints cap at the shared container's key widths. No source artwork or quality parameter changed.

## Performance tables

Times in ms except unitless CLS. Main is main-thread work and Long is the reported long-task count. JS, Total, Image, Font and CSS are transferred bytes from the navigation resource summary. BP means Best Practices. Accessibility is Lighthouse automation only.

### before

Route/device |Perf|A11y|BP|SEO|FCP|LCP|TBT|CLS|SI|Main|Long|JS|Total|Image|Font|CSS
---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
api-explorer-desktop|100|100|100|100|318|609|20|0.0009|449|614|2|154336|247447|0|74886|10958
api-explorer-mobile|89|100|100|100|931|2699|331|0.00032|931|1833|6|154336|247447|0|74886|10958
caching-simulator-desktop|100|100|100|100|280|601|26|0.00152|407|593|2|153839|247550|0|74886|10958
caching-simulator-mobile|80|100|100|100|929|2779|638|0.00094|1154|2813|8|153839|247550|0|74886|10958
home-desktop|98|100|100|100|576|761|100|0.00026|1009|1442|4|159895|361250|83209|77316|16984
home-mobile|75|100|100|100|1080|3091|724|0|1382|2987|7|159895|335666|57625|77316|16984
job-board-desktop|100|100|100|100|324|682|37|0.00068|588|772|3|155824|281623|20413|74886|10052
job-board-mobile|74|100|100|100|1086|2918|978|0|2406|4077|10|155824|278607|17397|74886|10052
lab-desktop|100|100|100|100|290|579|6|0|481|370|1|148956|244780|0|74886|10958
lab-mobile|82|100|100|100|933|2600|585|0|1419|2076|7|148956|244780|0|74886|10958
pipeline-simulator-desktop|100|100|100|100|288|599|28|0.00514|459|609|2|151858|246513|0|74886|12992
pipeline-simulator-mobile|87|100|100|100|933|2562|410|0.00494|986|2152|7|151858|246513|0|74886|12992

### after

Route/device |Perf|A11y|BP|SEO|FCP|LCP|TBT|CLS|SI|Main|Long|JS|Total|Image|Font|CSS
---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
api-explorer-desktop|100|100|100|100|268|593|15|0.0009|324|506|2|154343|247455|0|74886|10958
api-explorer-mobile|90|100|100|100|927|2694|380|0.00032|928|1983|7|154343|247455|0|74886|10958
caching-simulator-desktop|100|100|100|100|277|587|15|0.00152|351|528|2|153846|247561|0|74886|10958
caching-simulator-mobile|89|100|100|100|929|2670|318|0.00094|1028|2116|7|153846|247561|0|74886|10958
home-desktop|100|100|100|100|389|780|22|0.00026|620|868|3|160028|361487|83209|77316|17064
home-mobile|72|100|100|100|1088|3236|850|0|1707|3383|7|160028|335903|57625|77316|17064
job-board-desktop|100|100|100|100|315|672|13|0|494|566|2|155831|281633|20413|74886|10052
job-board-mobile|74|100|100|100|1082|2837|940|0|1556|3423|8|155831|278617|17397|74886|10052
lab-desktop|100|100|100|100|268|592|17|0|368|373|1|148963|244785|0|74886|10958
lab-mobile|86|100|100|100|928|2706|419|0|1377|1863|6|148963|244785|0|74886|10958
pipeline-simulator-desktop|100|100|100|100|274|605|29|0.00514|360|494|2|151865|246521|0|74886|12992
pipeline-simulator-mobile|90|100|100|100|932|2655|316|0.00494|932|1855|6|151865|246521|0|74886|12992


## Interpretation

Desktop performance reached 100 across all routes. Homepage desktop TBT fell from 100 to 22 ms while LCP rose 19 ms. Mobile homepage performance declined 75 to 72, LCP 3091 to 3236 ms and TBT 724 to 850 ms. The raw run ranges overlap. No mobile load improvement is established. JS rose 133 bytes and CSS 80 bytes on the homepage, total transfer rose 237 bytes. No material JS reduction was achieved. Image and font transfers stayed unchanged in the final home measurements. The cap prevents unnecessary candidates at much wider widths. No project assets were recompressed.

Job Board mobile still spends 940 ms blocked, despite LCP improving by 81 ms. Lab mobile LCP rose 106 ms while blocking fell 166 ms. Pipeline mobile LCP rose 93 ms while blocking fell 94 ms. API mobile TBT rose 49 ms with 150 ms more main-thread work, without a meaningful payload increase. Redis mobile blocking fell 320 ms. Lab and experiment metrics moved even though their domain and presentation code was unchanged. Their representative LCP elements were the Lab heading and experiment headings or paragraphs. Job Board used the intro text or heading. No secondary route showed a large score loss. Only API and pipeline met the mobile performance target. Every mobile route missed the LCP and TBT goals. FCP and CLS met their targets. The high risk of changing document heights, fragment navigation and exact scroll return makes speculative offscreen containment unsuitable without a separate controlled trial.

## Interaction and visual results

Three fresh Chromium contexts per width, same 1400 ms settling period then 250 ms hover before clicking Enter. Median click to dialog insertion dropped from 374.2 to 37.3 ms at 390px and from 389.9 to 39.1 ms at 1440px. This measures DOM opening after pointer intent, excluding the animation and prefetch time. It does not measure INP or a first touch over a slow network. The two WebMs per build show cold navigation, first open, outcome and dismissal.

The 46 PNG pairs used matching light and dark conditions, reduced motion for settled frames, and ordinary motion for scrolling. All ten specified widths were included. Differences were confined to live clock digits and 16 corner pixels on an About scroll capture. Both scroll captures showed loaded images at full opacity. CocoSmart measured 808px and About 510px in both passes. The old empty areas could not be reproduced after scrolling or direct section navigation. A full-page capture can miss a native lazy image before viewport entry. No spacing was changed. Keyboard and zoom-equivalent checks from 50% through 200% retained the shared container. Native zoom, physical devices and screen readers were not tested.

## Validation and handoff

- npm run lint, npm run typecheck, npm test (27/27), npm run build (13 static outputs), npm run test:e2e -- --workers=2 (69/69), git diff --check passed. Browser results in final.log. Additional keyboard.cjs checks passed for both themes. Lighthouse accessibility, best practices and SEO medians were 100 throughout. This is not a WCAG certification.
- Regression coverage includes a delayed Enter image, six walkthrough results, focus, backdrop, reduced motion, panel sizing, heading accents, navigation, scroll restoration, résumé, case studies and Lab experiments. The original résumé SHA-256 remains 9A099268775C3D225A51DB8EEA230E3A6EDCD34D253274F2F4E532B2E509644C.
- Sprint 10.3 changed src/features/home/MechanicalKeys.tsx, src/styles/mechanical.css, src/features/projects/FilterList.tsx and src/components/layout/Header.tsx. Added tests/e2e/key-loading.spec.ts and this report. Prior uncommitted work remains intact. Review artifacts are locally excluded.
- Recommend protected preview verification after authorization. Repeat the same route matrix on stable hardware, separate cold and warm CDN image requests, and compare traces for homepage and Job Board on a real mid-range phone. Test first touch without hover and inspect server HTML layout and framework startup before considering further changes. Do not treat this as production approval.
