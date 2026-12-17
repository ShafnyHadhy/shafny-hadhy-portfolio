# Portfolio V2 release candidate

## RC2 scope

The owner approves public distribution of the unchanged PDF and a protected preview from portfolio-v2 only. See [RC2](RC2.md) for the approval record, branch mapping and restrictions. Production remains unauthorized.

## Prepare the approved revision

1. Verify the existing PDF against the SHA-256 in [RC1](RC1.md). Preserve `/resume.pdf` and the download filename `Shafny_Hadhy_Resume.pdf`. Confirm no stale public copies and that the inline and download responses match the approved bytes.
2. Record the reviewed commit, prior production deployment URL and commit, branch mapping, Vercel settings and aliases. Exclude local reports and unrelated changes. Confirm Git integration behavior before any authorized push.
3. Use Node 22.22.0 and npm 10.9.4 as tested. From a clean checkout run `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npx playwright install --with-deps chromium`, `npm run test:e2e`, `npm audit`, `npm audit --omit=dev` and `git diff --check`. Require passing CI on the exact revision. Recheck the site on physical devices. The offline font subsets are local inputs to Next's build and need no separate generation service.

## Authorized preview

1. Verify the existing Vercel project, root directory, production branch, Node 22.x compatibility and package manager. Use the Next.js preset, `npm ci`, `npm run build` and framework default output. Check dashboard overrides for stale Vite rewrites, SPA fallback or dist output. No application secrets or remote Lab services are required.
2. Once authorized, create an access-controlled preview. Verify VERCEL_ENV is preview at build time. Check noindex on page robots metadata and X-Robots-Tag on pages and the PDF. Confirm access protection separately. Verify canonical and social URLs use https://www.shafnyhadhy.me.
3. Check the eight routes, unknown slugs, deep anchors, palette persistence, keyboard operation, mobile menu and wordmark, theme transitions, case study diagrams, archive filters and scroll restoration. Run successful and failed API scenarios and cache hit, miss and expiry. Verify fonts, contact links, downloadable résumé, Studio share image and touch icon. Check the browser console, response headers, sitemap and robots.
4. Recheck mobile LCP and blocking on a stable machine and representative devices. Compare three-run medians to [Sprint 08](SPRINT_08.md). Record acceptance of performance trade-offs and all remaining manual checks.

### Protected preview runbook

1. In Vercel, choose the team and project serving www.shafnyhadhy.me. Under Settings check Domains, Git (ShafnyHadhy/shafny-hadhy-portfolio), Environments (Production branch tracking and Preview branch rules), Build and Deployment (root, runtime, preset and overrides), Environment Variables (scope and system variable exposure) and Deployment Protection. Record the values without copying secrets. Under Deployments open the current production entry and record its ID, URL, aliases, source SHA and rollback eligibility. Stop for a mismatch or an unconfirmed production mapping.
2. Verify the preview audience restrictions before uploading anything. Check Git repository visibility and automatic builds. If public sharing is withheld, keep the PDF out of public Git. After explicit authorization use the existing project's approved preview flow for the reviewed commit only. Confirm the preview badge, commit, access rules and unchanged production aliases. Test anonymous denial for the preview URL, branch alias and direct PDF in a signed-out session. Use an authorized browser for the remaining checks.
3. Inspect the Network panel on a document and /resume.pdf. Expect X-Robots-Tag noindex, nofollow, nosniff, SAMEORIGIN, strict-origin-when-cross-origin, denied camera, microphone and geolocation, and CSP restricting frame ancestors and base URI to self with object sources disabled. Verify noindex in document markup, production canonicals, accessible share image and correct icon. Check /missing and /projects/missing return 404 and offer recovery.
4. At desktop and phone widths open / in both themes. Reload and test the mobile menu, Escape, skip link, contact email and social destinations. Select System Explorer layers and run the request animation. Open and download /resume.pdf. Visit /projects, change category and follow /projects/job-board, /projects/carebridge and /projects/cocosmart directly and through the archive. Check keyboard diagrams, Back, Forward, filter, scroll and return focus. Follow /lab to /lab/api-explorer for success, missing credentials and validation errors. In /lab/caching-simulator check miss, hit without another database read, stale value, invalidation, expiry and reset.
5. Repeat [Sprint 08](SPRINT_08.md) with Lighthouse 12.8.2, the same Chromium and simulated throttling. On a quiet machine run three rounds on /, /projects/job-board and /lab/api-explorer, mobile then desktop, with cold site cache and normal motion. Maintain authorized access and verify the final URL and page heading on every run. Discard login interstitial results. Keep authenticated traces private. Compare per-metric medians for all four scores, LCP element and timing, TBT, FCP, Speed Index, CLS and resource transfers. Inspect long tasks, styles, layout and script execution. On a phone try opening the inspector and scrolling during initial render. Record any lost taps, delayed input or jank. Recheck repeated issues under comparable load. Judge actual usability and review trade-offs with the owner before promotion.

## Production and smoke tests

- Obtain separate approval for the reviewed revision. Use the existing authorized Vercel production flow with production build-time settings. Do not reuse a preview build carrying noindex. Keep the prior known-good deployment available and leave DNS unchanged.
- Verify HTTPS on www, HTTP and apex redirects, certificate, correct deployment identity and absence of preview noindex. Check the root, archive, all three studies, Lab and both simulators, missing route 404, robots, sitemap and social share with a fresh browser.
- Confirm the approved PDF digest and MIME type at the public URL with an empty cache. Check both open and download actions. Recheck contact, both themes, Back navigation, mobile menu, images and visible errors. Review hosting logs for unexpected errors.

## Rollback

Stop rollout for private content exposure, major navigation regressions, widespread errors, or broken routing, headers or indexing. Verify the recorded prior deployment is safe, especially its résumé. If sensitive content is involved, restrict affected deployments immediately and involve the owner before restoring any prior file. Use the existing Vercel rollback control for the safe deployment, restore recorded overrides only with approval and verify the production alias, TLS, headers, URLs and assets again. Record affected revisions, evidence and follow-up checks. Require fresh approval before another attempt.
