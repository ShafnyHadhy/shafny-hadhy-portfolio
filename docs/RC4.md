# RC4 — Portfolio V2 production release

## Decision

Keep V2 live. Deployment, CI and critical journeys passed. No rollback trigger observed. Automated LinkedIn verification and direct dashboard inspection remain limited. Mobile blocking warrants later review. No application edits, deployment retries, settings, DNS or protection changes.

## Authorization and preflight

The owner authorized the release and critical-failure restoration, confirmed both sets of 12 checks, corrected the secondary domain and confirmed Instant Rollback eligibility and manual recovery access for J4yxdpTGbVKaKARXUECZXo6tPmD7. These are owner attestations. Local Vercel API authorization was rejected. No owner Lighthouse reports were available here.

The initial hold was resolved by pinning the parent of 6fe69758a74ee0cafc7a328547497f4b08addba6. That later commit changed only AGENTS.md and five documents. It remains on portfolio-v2. The earlier secondary-domain 404 was for a misspelled hostname. Use https://shafnyhadhy.vercel.app/ in future checks.

- Previous main c5ba9695c08324621eddeb66202e8c9986cc4db2, GitHub Production 8539762009.
- Approved 39f8b72160e13715b793bb3a13938fd474c2a294 matched successful [CI](https://github.com/ShafnyHadhy/shafny-hadhy-portfolio/actions/runs/50138789537) and Preview 8643238398.
- Reviewed the 163-file migration inventory, configuration, tracked paths and common credential patterns. No generated review files or apparent secrets identified. The résumé digest matches RC1. An isolated detached worktree passed npm ci, lint, typecheck, 20 unit tests, 12 static build outputs, 53 Chromium tests and git diff --check. Additional full historical range check exited 2 for one blank EOF line in docs/SPRINT_04_2.md:124 inherited from 7810377. Preserved approved bytes.
- Separate histories required a merge. Built the merge on the old main in the detached worktree and verified the complete staged and committed tree 11e53af92e8c2b19ba42895006b12db65e6fdf32 equals the approved commit. No local additions included. One normal push of 95c9fe4343cb2b1983124d400daa45ef38085aa1 to remote main. Original local branches left intact.

## Production evidence

[Actions run 50151401638](https://github.com/ShafnyHadhy/shafny-hadhy-portfolio/actions/runs/50151401638) succeeded independently, including install, lint, types, 20/20 unit, build and 53/53 browser checks including fonts and mobile headings. [Vercel dpl_5Fp2reXZxnVdRbCVeJuhhacGhPSq](https://vercel.com/shafny-hadhys-projects/shafny-hadhy/5Fp2reXZxnVdRbCVeJuhhacGhPSq) reported completed, GitHub deployment 8644798952 recorded at 2026-12-17 20:34:40 UTC for the exact production commit. Environment Production. GitHub's separate production_environment boolean was false on both old and new records. The live aliases, Next.js prerender headers, successful status and V2 HTML independently establish activation. No dist failure. Dashboard Ready label and build duration unavailable directly.

Both https://www.shafnyhadhy.me/ and https://shafnyhadhy.vercel.app/ returned public HTTPS 200 before and after. https://shafnyhadhy.me/ returned 308 to www both times. All resolved homepage fingerprints changed together from 99cc6f53b7e2c2363e9c34bf67bb0a0c5c9118148db303d48b99e352a44f955b to 66cc25995cb72de927778182b734cdbf76b6cb6a9051aa5a3573a20dfb121cdf. Preview homepage and PDF still lead anonymous visitors to Vercel Login.

## Live verification

21 of 22 selected Chromium smoke tests passed initially. The public files test failed against Windows CRLF s-logo.svg twice including a default archive export. All ten served files matched approved Git blobs byte-for-byte. The unchanged test passed against an LF-preserving archive with matching SVG hash. No production asset defect. PDF inline and download checks passed at 390 and 1440 px.

Both themes, six widths from 320 to 1920, mobile menu, headline, Explorer and simulation, featured work, experience, About, contact, filters and 13 records, study diagrams, API traces, Redis expiry, invalidation and reset passed relevant automated checks. Tablet miss then hit gave two requests, one read and 50% hits. Reset cleared counters. Browser emulation only. No unexpected console errors reported by smoke fixtures. No exhaustive network capture. Contact destinations match. 19/20 external destinations returned 200. LinkedIn returned 999 to automation. Manually verify profile access. No backend availability inference.

Eight-page metadata, canonicals, social tags, icons, robots, sitemap, 404 recovery and production indexability checked. CSP, HSTS, nosniff, SAMEORIGIN, permissions and referrer headers present. 18 axe scans across both themes including missing page reported zero violations. Colour contrast needs human assessment. No unresolved internal anchors. No independent production device or assistive technology session.

## Production Lighthouse

Three successful runs per row, Lighthouse 12.8.2 headless Chromium mobile and desktop simulated settings, normal motion. Independent medians, ms except scores and CLS. A/B/S denotes accessibility, best practices and SEO. [Sprint 08](SPRINT_08.md) used loopback. Transfers and host load differ. No field metrics.

| Route | Mode | Perf local → live | A/B/S | FCP | LCP local → live | CLS | TBT local → live | Speed Index |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Home | Desktop | 99 → 100 | 100/100/100 | 460 | 700 → 608 | 0 | 74 → 16 | 700 |
| Home | Mobile | 74 → 76 | 100/100/100 | 1042 | 2963 → 1892 | 0 | 855 → 1170 | 2194 |
| Job Board | Desktop | 100 → 100 | 100/100/100 | 403 | 665 → 636 | 0 | 29 → 7 | 554 |
| Job Board | Mobile | 76 → 87 | 100/100/100 | 1109 | 2869 → 2038 | 0 | 797 → 450 | 1559 |
| API | Desktop | 100 → 100 | 100/100/100 | 395 | 588 → 567 | 0.00090 | 12 → 13 | 541 |
| API | Mobile | 86 → 90 | 100/100/100 | 1123 | 2580 → 2242 | 0 | 462 → 344 | 1350 |

All median thresholds met except mobile TBT. Home varied from 428 to 1924 ms with a 1355 ms task in the slowest run and variable style/layout work. Job Board blocking improved. Validate initial taps on slower phones before attributing home delays to code. No corrective changes.

## Recovery

[Previous Vite deployment](https://vercel.com/shafny-hadhys-projects/shafny-hadhy/J4yxdpTGbVKaKARXUECZXo6tPmD7). For a confirmed critical incident capture evidence, verify the earlier deployment and file safety, then have the authorized owner select Instant Rollback to that exact deployment under shafny-hadhy → Deployments. Recheck both aliases, apex, TLS, prior fingerprint and routes. Record incident and divergence. Git main stays at 95c9fe4. Do not retry or rewrite history. No rollback performed.

Ignored evidence in review/rc4/ includes remote.json, ci.txt, smoke.txt, public-results screenshots, assets.json, lf-test.txt, axe.json, link-status.json, 18 production reports and medians.json. preflight.json describes the superseded RC4 hold.
