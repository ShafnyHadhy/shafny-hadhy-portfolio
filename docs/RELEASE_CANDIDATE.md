# Portfolio V2 release candidate

## Hold before preview

The candidate is local on `portfolio-v2` above Sprint 07 checkpoint `2925b46`. The supplied PDF has a confirmed incorrect employment end date. Get the corrected file, check its embedded data and obtain explicit publication approval before any remote distribution. See [owner verification](OWNER_VERIFICATION.md). Neither this document nor a successful check authorizes a push, merge, preview or production change.

## Prepare the approved revision

1. Verify the corrected PDF against the file supplied by the owner. Preserve `/resume.pdf` and the download filename `Shafny_Hadhy_Resume.pdf`. Confirm no stale public copies and that the inline and download responses match the approved bytes.
2. Record the reviewed commit, prior production deployment URL and commit, branch mapping, Vercel settings and aliases. Exclude local reports and unrelated changes. Confirm Git integration behavior before any authorized push.
3. Use Node 22.22.0 and npm 10.9.4 as tested. From a clean checkout run `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npx playwright install --with-deps chromium`, `npm run test:e2e`, `npm audit`, `npm audit --omit=dev` and `git diff --check`. Require passing CI on the exact revision. Recheck the site on physical devices. The offline font subsets are local inputs to Next's build and need no separate generation service.

## Authorized preview

1. Verify the existing Vercel project, root directory, production branch, Node 22.x compatibility and package manager. Use the Next.js preset, `npm ci`, `npm run build` and framework default output. Check dashboard overrides for stale Vite rewrites, SPA fallback or dist output. No application secrets or remote Lab services are required.
2. Once authorized, create an access-controlled preview. Verify VERCEL_ENV is preview at build time. Check noindex on page robots metadata and X-Robots-Tag on pages and the PDF. Confirm access protection separately. Verify canonical and social URLs use https://www.shafnyhadhy.me.
3. Check the eight routes, unknown slugs, deep anchors, palette persistence, keyboard operation, mobile menu and wordmark, theme transitions, case study diagrams, archive filters and scroll restoration. Run successful and failed API scenarios and cache hit, miss and expiry. Verify fonts, contact links, downloadable résumé, Studio share image and touch icon. Check the browser console, response headers, sitemap and robots.
4. Recheck mobile LCP and blocking on a stable machine and representative devices. Compare three-run medians to [Sprint 08](SPRINT_08.md). Record acceptance of performance trade-offs and all remaining manual checks.

## Production and smoke tests

- Obtain separate approval for the reviewed revision. Use the existing authorized Vercel production flow with production build-time settings. Do not reuse a preview build carrying noindex. Keep the prior known-good deployment available and leave DNS unchanged.
- Verify HTTPS on www, HTTP and apex redirects, certificate, correct deployment identity and absence of preview noindex. Check the root, archive, all three studies, Lab and both simulators, missing route 404, robots, sitemap and social share with a fresh browser.
- Confirm the new PDF digest and MIME type at the public URL with an empty cache. Check both open and download actions. Recheck contact, both themes, Back navigation, mobile menu, images and visible errors. Review hosting logs for unexpected errors.

## Rollback

Stop rollout for private content exposure, major navigation regressions, widespread errors, or broken routing, headers or indexing. Verify the recorded prior deployment is safe, especially its résumé. If sensitive content is involved, restrict affected deployments immediately and involve the owner before restoring any prior file. Use the existing Vercel rollback control for the safe deployment, restore recorded overrides only with approval and verify the production alias, TLS, headers, URLs and assets again. Record affected revisions, evidence and follow-up checks. Require fresh approval before another attempt.
