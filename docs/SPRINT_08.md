# Sprint 08 — Release candidate preparation

## Recommendation

**Ready after owner verification.** Hold all distribution, including previews, for the corrected and approved résumé. No push, merge, deployment or production configuration change. Sprint 07 was checkpointed locally as `2925b46` on `portfolio-v2`, excluding AGENTS.md. Sprint 08 remains unstaged. No additional experiment, redesign or app dependency.

Measured all three representative pages before editing the candidate. The two largest avoidable transfers were font coverage beyond the portfolio’s language needs and automatic navigation prefetches. The candidate improves all six median LCP readings. Desktop scores meet the target and mobile scores remain under 90. See the diagnostic tables for trade-offs. Repeat measurements on a controlled hosted preview and real devices before release.

## Supplied résumé and professional accuracy

- The single public résumé at `/resume.pdf` is an exact copy of the supplied Shafny_Hadhy_Resume.pdf. Two pages, 387660 bytes, SHA-256 `9a099268775c3d225a51db8eea230e3a6edcd34d253274f2f4e532b2e509644c`. No rewriting, generation or content editing. The tracked PDF is a local review copy. No other PDF remains in public.
- The header uses the shared profile path and opens a new tab. The contact link downloads the file. Response disposition is inline with the supplied filename and the contact download attribute agrees. Chromium, Firefox and WebKit requested the PDF through the header at 390 and 1440 px, including touch activation with the menu open. Direct responses returned HTTP 200 and application/pdf. Keyboard contact downloads matched the source bytes and filename in all six cases. The header action remained 44 CSS px high. Browser PDF viewer and OS save dialogs vary. No claim about physical viewers.
- Shafny Hadhy, professional headline, Colombo, employer, start month, internship months, email and social destinations align. The PDF uses Europass redirects to LinkedIn and GitHub. Owner confirmed the Associate Software Engineer role continues. The PDF end date of 30 November 2026 is wrong. The owner will correct it. Render was earlier and OCI is current. Retained existing portfolio wording. Confirm the internship title order.
- SLIIT and ongoing software engineering education align. The PDF gives a November 2023 start. It does not confirm the current CGPA, final-year research status, topic or availability. Retained the ongoing research and personal prioritization focus without adding claims. Skills overlap but differ in emphasis. No new skills or administrative and exam features were copied. Job Board personal ownership, Atlas in development, five-person CocoSmart leadership and CareBridge telemedicine align. Retained the more precise shared appointment and authentication disclosures.
- No referee contacts appeared in the visible PDF text. The attached Europass XML has an empty employment reference field, an empty birth date field and no additional email detected. It contains personal contact data. Confirm consent for the phone, email, address information and machine-readable attachment. No private values are needed in review screenshots. Repeat checks after replacement.

## Hosting and release boundary

The current public Vercel site returned 308 for HTTP www and HTTPS apex, both pointing to https://www.shafnyhadhy.me/. HTTPS www returned 200 and HSTS. This verifies domain behavior only. No local Vercel project link, checked-in legacy rewrite or accessible project dashboard was present. Local v5 remained cb765be. The actual production branch, build overrides, runtime, environment, protection, aliases and previous production deployment still need owner confirmation. No hosting or DNS settings changed.

CI uses Node 22.22.0, npm ci, lint, typecheck, Vitest, production build and Chromium on pushes and pull requests. The application has no required external service secrets. Local tests exercise preview noindex metadata and headers including the PDF, and verify ordinary production metadata. Confirm the actual provider behavior in an authorized preview. Follow [release procedure](RELEASE_CANDIDATE.md), [owner verification](OWNER_VERIFICATION.md) and [device and rollback checklist](RELEASE_CHECKLIST.md).


## Reproducible performance comparison

Measured production Next 16.5.2 via next start at 127.0.0.1:3277 on Windows, Node 22.22.0. Lighthouse 12.8.2 with Playwright headless Chromium used standard mobile and desktop configurations, simulated throttling and normal site animations. Three sequential rounds per phase, each visiting Home, Job Board (study) and API Explorer (api), mobile then desktop. All 36 reports retained. Each cell is the median of its own three observations, rounded after aggregation. Metrics may come from different observations. Times are ms and transfers are bytes. Local CPU load varied, including PDF inspection during baseline. These small samples are laboratory comparisons, not field Core Web Vitals or proof of causality.

| Page | Device | Phase | Perf | LCP | CLS | TBT | FCP | Speed Index |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| api | mobile | before | 84 | 2974 | 0.000057 | 414 | 929 | 929 |
| api | mobile | after | 86 | 2580 | 0.000000 | 462 | 1001 | 1107 |
| api | desktop | before | 100 | 659 | 0.000223 | 13 | 269 | 394 |
| api | desktop | after | 100 | 588 | 0.000724 | 12 | 286 | 402 |
| home | mobile | before | 72 | 3304 | 0.000000 | 847 | 1077 | 1875 |
| home | mobile | after | 74 | 2963 | 0.000000 | 855 | 1092 | 2043 |
| home | desktop | before | 100 | 730 | 0.000127 | 60 | 342 | 648 |
| home | desktop | after | 99 | 700 | 0.000426 | 74 | 358 | 675 |
| study | mobile | before | 78 | 3177 | 0.000057 | 596 | 1078 | 1496 |
| study | mobile | after | 76 | 2869 | 0.000000 | 797 | 1088 | 1498 |
| study | desktop | before | 100 | 715 | 0.000024 | 39 | 310 | 541 |
| study | desktop | after | 100 | 665 | 0.000093 | 29 | 314 | 521 |

Accessibility, Best Practices and SEO each scored 100 in every run. Sprint 07's single mobile observations were 69, 71 and 75. The fresh control medians were 72, 78 and 84. Use the fresh control for comparisons.

| Page | Device | Phase | JS | CSS | Fonts | Images | Third party |
| --- | --- | --- | --- | --- | --- | --- | --- |
| api | mobile | before | 166347 | 17298 | 142080 | 0 | 0 |
| api | mobile | after | 154137 | 10904 | 74886 | 0 | 0 |
| api | desktop | before | 166347 | 17298 | 142080 | 0 | 0 |
| api | desktop | after | 154137 | 10904 | 74886 | 0 | 0 |
| home | mobile | before | 160967 | 13708 | 142080 | 36200 | 0 |
| home | mobile | after | 160970 | 13679 | 74886 | 36200 | 0 |
| home | desktop | before | 168629 | 13708 | 142080 | 36200 | 0 |
| home | desktop | after | 160970 | 13679 | 74886 | 36200 | 0 |
| study | mobile | before | 167835 | 16489 | 142080 | 17397 | 0 |
| study | mobile | after | 155625 | 10095 | 74886 | 17397 | 0 |
| study | desktop | before | 167835 | 16489 | 142080 | 20413 | 0 |
| study | desktop | after | 155625 | 10095 | 74886 | 20413 | 0 |

### Diagnostic breakdown

The LCP on Home is introductory copy inside a word-mask span. Job Board and API Explorer use lead paragraphs on mobile and H1s on desktop. All were server-rendered text. The LCP breakdown reports 0 ms resource discovery delay and 0 ms individual resource load for each. Fonts and blocking styles still affect when text can paint. TTFB below is from the simulated LCP breakdown. Server is the separate server-response-time audit. Main, style/layout, paint/rendering, script evaluation and parsing are Lighthouse main-thread diagnostics. Long is the diagnostics count of tasks exceeding 50 ms.

| Page | Device | Phase | TTFB | Render delay | Server | Main | Style | Paint | JS eval | JS parse | Long |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| api | mobile | before | 462 | 2509 | 5 | 2218 | 865 | 96 | 547 | 100 | 3 |
| api | mobile | after | 470 | 2107 | 6 | 2496 | 1127 | 104 | 630 | 101 | 3 |
| api | desktop | before | 133 | 526 | 5 | 544 | 215 | 23 | 167 | 26 | 3 |
| api | desktop | after | 135 | 453 | 5 | 568 | 255 | 24 | 170 | 27 | 3 |
| home | mobile | before | 463 | 2841 | 14 | 5112 | 1714 | 915 | 793 | 138 | 3 |
| home | mobile | after | 471 | 2480 | 12 | 5329 | 1569 | 1100 | 815 | 127 | 3 |
| home | desktop | before | 135 | 595 | 10 | 1103 | 407 | 144 | 204 | 34 | 3 |
| home | desktop | after | 134 | 561 | 10 | 1118 | 452 | 161 | 186 | 37 | 3 |
| study | mobile | before | 464 | 2713 | 7 | 2996 | 1046 | 379 | 732 | 120 | 3 |
| study | mobile | after | 469 | 2400 | 15 | 3362 | 1356 | 414 | 686 | 115 | 4 |
| study | desktop | before | 134 | 580 | 9 | 743 | 311 | 55 | 176 | 29 | 3 |
| study | desktop | after | 136 | 525 | 10 | 683 | 279 | 61 | 166 | 30 | 4 |

### Decisions and remaining limits

- Mobile text render delay outweighed response time on all three pages. Both variable fonts were high priority and together transferred 142080 bytes. Latin subsets kept the existing families, weight ranges, local delivery and above-fold preload. Transfer fell to 74886 bytes, a 47.3% reduction. No remote font service. Revisit coverage before adding languages. User input outside the subset uses browser fallbacks.
- The shared wordmark and homepage links triggered speculative route requests. The 390 px waterfalls showed two extra home server-component responses per route before and none after. Disabled speculative prefetch on the wordmark and two homepage actions. On study and API this also avoided fetching home-only chunks, saving 12210 JS bytes and 6394 CSS bytes each. Navigation may now fetch on demand. Initial homepage mobile JS rose three bytes. Core Next and React chunks still dominate the initial script cost. The two largest baseline API scripts alone transferred 121107 bytes. Redirecting effort to smaller app components would not remove this shared runtime.
- The first screen already contains the Explorer SVG in the HTML. Its React state changes on selection and during an explicit simulation. Ambient timers stop offscreen. Project progress is batched with animation frames and viewport observation. No evidence warranted rebuilding the SVG, adding an extra client boundary or deferring keyboard interaction. The hero's word stagger now animates opacity without a blur pass. Other motion and reduced-motion rules remain. No preload was added for photography or screenshots. They were not the LCP. Existing responsive delivery stayed stable.
- Separate unthrottled CDP captures used a fresh 390 × 844 mobile context per route and a 3.3 s observation period. The enabled theme button is a proxy for header hydration only. Home, study and API readiness shifted from 514/386/375 ms to 709/503/507 ms. Font readiness shifted from 318/317/338 to 514/406/459 ms. Observed long task counts were 1/0/1 then 1/3/1. The slower second sample and mobile TBT increases prevent a claim of faster hydration. Raw traces, request initiators and timings are in the review directory.
- Median mobile LCP improved by 341/308/394 ms. All three remain above 2500 ms and below the score target of 90. TBT increased by 8/201/48 ms. Job Board lost two points despite a smaller payload. Mobile FCP and Speed Index worsened on each route. Desktop Home lost one point. All desktop medians still exceed 95 and CLS stayed below 0.001. Keep the mobile performance gap as a review item. It need not independently block a restricted preview given the stable layout and functional checks. Profile a physical midrange device and a controlled hosting preview before considering larger changes to rendering or React hydration.

### Font regeneration

The checked-in WOFF2 inputs come from geist 1.10.0 under its bundled SIL OFL, copied to public/geist-license.txt. No manifest or runtime dependencies were added. For a deliberate regeneration only, run `npm install --prefix node_modules/.fonts08 --ignore-scripts --no-audit --no-fund subset-font@2.10.0` then save the following as `node_modules/.fonts08/build.cjs` and run it with Node from the repository root. This uses HarfBuzz subsetting with layout features retained. Recheck both themes, symbols and wrapping before accepting new output.

```js
const fs=require('node:fs'),subset=require('subset-font')
const chars=[[32,126],[160,255],[0x2000,0x206f],[0x2190,0x21ff],[0x20a0,0x20cf],[0x2500,0x257f]].map(([a,b])=>Array.from({length:b-a+1},(_,i)=>String.fromCodePoint(a+i)).join('')).join('')+'ŒœŠšŸŽžƒˆ˜−✓✕'
;(async()=>{
 fs.mkdirSync('src/fonts',{recursive:true})
 for(const [family,file] of [['sans','Geist'],['mono','GeistMono']]){
  const src=fs.readFileSync('node_modules/geist/dist/fonts/geist-'+family+'/'+file+'-Variable.woff2')
  const out=await subset(src,chars,{targetFormat:'woff2'})
  console.log(family,src.length,out.length)
  fs.writeFileSync('src/fonts/'+file+'-Latin.woff2',out)
 }
 fs.copyFileSync('node_modules/geist/LICENSE.txt','public/geist-license.txt')
})()
```


## Regression and accessibility evidence

- Passed `npm run lint`, `npm run typecheck`, `npm test` (20 tests across six files), `npm run build` (12 static outputs), `npm run test:e2e` (53 Chromium tests), `npm audit` and `npm audit --omit=dev` (zero known vulnerabilities), and `git diff --check` (Windows line-ending warnings only). Existing assertions remain intact. Coverage includes 13 projects, three studies, both simulations, reduced motion, themes, keyboard focus and history restoration. At 390 px explicit and Back archive returns had zero measured scroll difference.
- Playwright Chromium 160, Firefox 162 and WebKit 27.2 each completed 108 checks on eight public pages plus the missing-page response across both themes and 320, 390, 768, 1024, 1440 and 1920 px. No page overflow or recorded errors. Checked resizing, theme persistence, Back and Forward. Checked 200% root font sizing. Chromium pinch emulation at 2× and 4× produced 640 and 320 px visual widths on a 1280 px layout. Verify actual browser zoom and OS text settings separately.
- Chromium axe scans in both themes returned zero reported violations in 18 page states. Color contrast had incomplete results. Token checks cover 33 combinations per theme. Manually inspect composited colours, focus outlines and diagrams. These results do not establish WCAG conformance.
- All three engines showed visible keyboard focus and accepted keyboard execution of API and cache requests. Reviewed accessible names and status snapshots for 200, 401, miss and hit. The probe selected the missing-token preset programmatically. Confirm speech and announcement timing with a screen reader. Chromium and Firefox reached skip on Tab. Headless WebKit focused the theme control first with Tab and Alt+Tab. Focusing the skip link explicitly and pressing Enter reached main. Verify with Safari full keyboard access enabled. Physical hardware, OS PDF handling and native assistive technology remain owner checks.

## Review materials and file inventory

The ignored local directory `review/sprint-08/` contains 36 Lighthouse HTML reports with JSON diagnostics, six CDP traces and waterfalls, medians.json, browser, keyboard, axe and résumé verification results and local probe copies. Sixteen PNGs cover both themes for home, mobile home, menu, Explorer, Job Board, API success, cache miss and résumé contact. The 12 matching Sprint 07 views retained their dimensions. At 360 px comparison width mean absolute RGB differences ranged from 0 to 0.143 on a 255 scale. Visual review found no unintended layout change. Static comparisons cannot establish identical animation timing.

- Updated .gitignore, README.md, docs/OWNER_VERIFICATION.md, docs/RELEASE_CHECKLIST.md, next.config.ts, public/resume.pdf, src/app/layout.tsx, src/app/page.tsx, src/components/layout/Header.tsx and src/styles/motion.css.
- Added docs/RELEASE_CANDIDATE.md, docs/SPRINT_08.md, public/geist-license.txt, src/fonts/Geist-Latin.woff2, src/fonts/GeistMono-Latin.woff2, tests/e2e/candidate.spec.ts and tests/unit/preview.test.ts.
- No removals. The owner's separate AGENTS.md edit remains untouched. Review assets are excluded from Git.
