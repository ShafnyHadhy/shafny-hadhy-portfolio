# Portfolio V2 release checklist

## Approval and content

- [ ] Complete [owner verification](OWNER_VERIFICATION.md). Resolve résumé privacy before any public preview. Record approval of public assets, links, employer disclosures and the new social card.
- [ ] Record the approved commit, current production commit, known-good Vercel deployment URL, domain aliases, project settings and previous build settings. Confirm the real production branch with the owner. Leave `v5` alone.
- [ ] Confirm a clean checkout with Node 22.22.0 and npm 10.9.4. Run `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npx playwright install --with-deps chromium`, `npm run test:e2e`, `git diff --check`, `npm audit` and `npm audit --omit=dev`. Review any advisory before changing dependencies.
- [ ] Require GitHub Actions checks for the exact candidate. The workflow validates pushes and pull requests. Check Vercel Git integration separately before any push. Verify which branches automatically publish.

## Preview and devices

- [ ] Only with separate authorization, use an access-controlled Vercel preview. Select the existing project, repository root and Next.js preset. Use Node 22.x, npm ci, npm run build and the framework default output. Remove dashboard overrides for Vite, dist and SPA fallback rewrites. No app secrets, backend URLs or analytics configuration are required.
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
