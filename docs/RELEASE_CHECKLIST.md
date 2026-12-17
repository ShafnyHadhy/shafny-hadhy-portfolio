# Portfolio V2 release checklist

Follow [the candidate procedure](RELEASE_CANDIDATE.md). The owner chose the existing résumé. Record acceptance of the date discrepancy and separate sharing permissions in [owner verification](OWNER_VERIFICATION.md). Verify its embedded XML as well as its visible pages. Check the final filename, inline opening and keyboard download against the owner-approved bytes.

## Short owner test pass

Use the protected preview while signed in. Record results per device. All physical checks remain open.

- [ ] On Windows, Android Chrome and iOS Safari if available, check first load, both themes, readable text, overflow and menu. Run System Explorer, open toolkit items, filter and expand projects, try all three studies and diagrams. Run API success and errors, cache miss, hit and expiry. Test touch or keyboard, résumé download, contact links, LinkedIn and PDF social links.

- [ ] Android Chrome on a real phone. Open the mobile menu, switch themes, rotate, return to the top during scrolling, follow a filtered project and use Back. Check PDF opening, filename and offline readability.
- [ ] iOS Safari on a real phone. Check the sticky bar with browser chrome expanded and collapsed, tap targets, swipe Back, PDF viewer and Save to Files. Try both Lab workspaces and reduced motion.
- [ ] Desktop Chrome or Edge. Use Tab, Shift+Tab, Enter, arrow keys and Escape without a mouse. Check the skip link, focus rings, diagram controls, return focus, résumé download and browser zoom at 200% and 400%.
- [ ] Desktop Firefox. Repeat the keyboard pass and text-only enlargement. Confirm no clipped controls, missing glyphs or broken archive history.
- [ ] VoiceOver, TalkBack or NVDA where available. Check heading navigation, button names, disabled controls, API error announcements, JSON region, stale cache and expiry announcements. Confirm that results remain understandable without colour or motion.

- [ ] In both themes, check reading contrast, input borders and keyboard focus against neighbouring colours. Use system high contrast if available. Enable reduced motion, reload and confirm that diagrams, errors and responses are still legible without animation.
- [ ] Record device, OS, browser, assistive technology, result and reproduction steps. Automated browser runs in [RC1](RC1.md) leave these physical checks open.

## Approval and content

- [ ] Complete [owner verification](OWNER_VERIFICATION.md). Resolve résumé privacy before any public preview. Record approval of public assets, links, employer disclosures and the new social card.
- [ ] Record the approved commit, current production commit, known-good Vercel deployment URL, domain aliases, project settings and previous build settings. Owner confirmed main as production. Verify the deployment ID before any future rollout. Leave `v5` alone.
- [ ] Confirm a clean checkout with Node 22.22.0 and npm 10.9.4. Run `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npx playwright install --with-deps chromium`, `npm run test:e2e`, `git diff --check`, `npm audit` and `npm audit --omit=dev`. Review any advisory before changing dependencies.
- [ ] Require GitHub Actions checks for the exact candidate. The workflow validates pushes and pull requests. Check Vercel Git integration separately before any push. Verify which branches automatically publish.

## Preview and devices

- [ ] Only with separate authorization, use an access-controlled Vercel preview. Select the existing project, repository root and Next.js preset. Use Node 22.x, npm ci, npm run build and the framework default output. Flag Vite, dist or SPA overrides and obtain approval before changing any shared setting. No app secrets, backend URLs or analytics configuration are required.
- [ ] Verify Vercel supplies VERCEL_ENV=preview at build time. Inspect the actual X-Robots-Tag response and page robots metadata for noindex. Keep canonical URLs on https://www.shafnyhadhy.me. Never rely on crawler instructions for confidentiality.
- [ ] Check eight pages, an invalid project slug, direct fragments, filters, Back, Forward, explicit return, position and keyboard focus. Check PDF, social image, icons, robots, sitemap, project images, clipboard and external links. Compare visual captures and browser console with the candidate. Verify both experiments use only fictional local data.
- [ ] Test real iOS Safari and Android Chrome in portrait and landscape, touch, browser chrome changes, Android Back and iOS swipe history. Include low-power and reduced-motion modes, both themes, system changes, sticky header offsets and repeated mobile wordmark activation from Contact.
- [ ] Use VoiceOver and NVDA or equivalent to check reading order, radio groups, disclosures, errors, live results and focus restoration. Verify keyboard-only operation, browser zoom at 200% and 400%, text spacing, forced colours and focus visibility under the sticky header.
- [ ] Repeat Lighthouse on a controlled machine and the preview where permitted. Inspect homepage, flagship and Lab on slower hardware. Resolve regressions or document owner acceptance before promotion.

## Release window and rollback

- [ ] Obtain explicit production approval. Confirm the existing Vercel domain assignment, HTTPS certificate and apex redirect to www. Do not change DNS as part of application promotion. Keep existing routes and files. No catch-all redirect is required.
- [ ] Release the approved revision through the authorized production workflow with a production build environment. Do not promote a preview artifact containing build-time noindex rules. Confirm the resulting commit and deployment identity.
- [ ] Smoke-test HTTPS and HTTP to HTTPS behavior, homepage, three case studies, archive and all Lab pages from a clean browser. Check 404 status, headers, indexability, canonical origin, social card fetch, sitemap, résumé, contact, theme storage and both simulations. Inspect Vercel logs and repeat on mobile.
- [ ] On incorrect routing, exposed information, broken critical journeys, widespread errors or indexing regressions, stop rollout. Use the existing project's rollback control to restore the recorded known-good production deployment. For exposure, restrict affected deployments immediately and verify the rollback target is safe first. Restore prior project overrides if changed and recheck aliases, TLS, assets, routes and headers. Record the incident and require fresh approval before retrying.

## RC2.2 protected acceptance

- [ ] Sign in to the existing Vercel project. Match Preview, branch and SHA in [RC2.2](RC2_2.md). Check Next.js detection, Ready status, Standard Protection, alias access and rollback eligibility of production deployment J4yxdpTGbVKaKARXUECZXo6tPmD7.
- [ ] Follow the [hosted runbook](RELEASE_CANDIDATE.md#protected-preview-runbook) at 1440 and 390 px in both themes. Verify fonts on cold load, headings during rotation, mobile navigation, theme persistence, Explorer, archive count 13, three studies, API and cache simulations, PDF open/download, email and external links. Inspect console, network, social metadata and preview noindex.
- [ ] Complete the physical and assistive checks above. Repeat the three-run Lighthouse comparison inside an authorized session, excluding login responses. Record results before any production decision.

## RC3 decision record

- [x] All 12 hosted checks accepted by the owner as a group.
- [x] Remote refs, CI success, preview SHA, résumé, production fingerprint and successful production deployment record rechecked.
- [ ] Record physical-device, screen-reader, contrast and zoom evidence using the short test pass above. Verify any remaining PDF social redirects.
- [ ] Collect [hosted medians](RC3.md#hosted-lighthouse-worksheet) and review observed usability.
- [ ] Confirm live rollback eligibility, aliases, retention, integration tree and passing pre-merge checks. Obtain explicit production authorization before updating remote main. That update triggers production deployment.
- [ ] Follow the [future release and rollback procedure](RC3.md) only after authorization.

## RC4 preflight hold

- [x] Owner confirmed both sets of 12 checks and authorized the specified candidate.
- [ ] Confirm release from pinned 39f8b72 while preserving the later 6fe6975 branch tip.
- [ ] Confirm the actual secondary alias in Vercel Domains. The supplied alias returned DEPLOYMENT_NOT_FOUND.
- [ ] Confirm live rollback eligibility, repeat preflight and complete clean validation before any main update. All production steps remain open.

## RC4.1 outcome superseding the hold

- [x] Pinned parent approved, corrected domains checked, rollback confirmed by owner.
- [x] Isolated validation and identical-tree merge completed. One main push. Production CI and Vercel succeeded.
- [x] Verified live domains, smoke checks, asset hashes and 18 Lighthouse audits. See [limitations](RC4.md).
- [ ] Recheck LinkedIn in a human browser and initial interaction on a slower phone. Preserve the previous Vite rollback target.
