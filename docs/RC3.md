# RC3 — Final release readiness review

## Executive summary

**Owner acceptance complete. Hold production until separately authorized.** The owner confirms all 12 hosted-preview checks passed. This is a collective sign-off without individual device records or performance reports. The [owner record](OWNER_VERIFICATION.md#rc3-hosted-preview-acceptance) separates that confirmation from automation. No new functional blocker was identified. This review changed local documentation only.

## Candidate integrity

| Check | RC3 evidence |
| --- | --- |
| Candidate | Local and remote portfolio-v2 at `39f8b72160e13715b793bb3a13938fd474c2a294`. No pending application, dependency, deployment configuration or public asset changes. |
| CI | [Run 50138789537](https://github.com/ShafnyHadhy/shafny-hadhy-portfolio/actions/runs/50138789537) still reports success for that SHA. RC2.2 recorded 20 unit and 53 browser passes. No rerun. |
| Preview | GitHub deployment 8643238398 reports successful Preview for the same SHA. [Deployment](https://vercel.com/shafny-hadhys-projects/shafny-hadhy/G9177MT9WrSQ4Rr5tPVoqrno5cZZ) · [Protected site](https://shafny-hadhy-ff6j0fqtb-shafny-hadhys-projects.vercel.app). Anonymous root and PDF still return 302. RC2.2 traced both to Vercel Login. |
| Résumé | Identical Git blob to Sprint 08. SHA-256 `9a099268775c3d225a51db8eea230e3a6edcd34d253274f2f4e532b2e509644c`. |
| Production | Remote main `c5ba9695c08324621eddeb66202e8c9986cc4db2`. Public www returned 200 with unchanged RC2.2 homepage fingerprint `99cc6f53b7e2c2363e9c34bf67bb0a0c5c9118148db303d48b99e352a44f955b`. This samples the homepage only. |
| Rollback reference | Latest GitHub Production deployment 8539762009 still reports success at that main SHA. [Current Vite deployment](https://vercel.com/shafny-hadhys-projects/shafny-hadhy/J4yxdpTGbVKaKARXUECZXo6tPmD7) · [immutable URL](https://shafny-hadhy-bnp8oj9h6-shafny-hadhys-projects.vercel.app). Live eligibility needs dashboard confirmation. |

## Open requirements and decision

- Required before release: separate owner authorization for production, verified source and integration result, passing checks, confirmed domain mapping and a safe retained rollback target. Stop for any unexpected drift, broken critical journey, privacy exposure or serious accessibility defect.
- Outstanding evidence: record real Windows, Android Chrome and available iOS Safari results, keyboard and zoom, screen-reader announcements, manual contrast including focus and diagrams, and any unrecorded PDF social redirect checks. Use the [checklist](RELEASE_CHECKLIST.md). Resolve significant findings or document the owner's decision on residual risk.
- Hosted Lighthouse evidence remains outstanding. No hosted degradation has been established. A score below 90 alone does not block release. Further optimization is optional unless measured impact warrants it.

## Hosted Lighthouse worksheet

Each cell is **Sprint 08 local / hosted median**. Dashes mean unsupplied. Scores are out of 100, LCP and TBT in ms, CLS unitless. A = accessibility, BP = best practices. [Local source](SPRINT_08.md).

| Route | Mode | Performance | LCP | CLS | TBT | A | BP | SEO |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| / | Desktop | 99 / — | 700 / — | 0.000426 / — | 74 / — | 100 / — | 100 / — | 100 / — |
| / | Mobile | 74 / — | 2963 / — | 0 / — | 855 / — | 100 / — | 100 / — | 100 / — |
| /projects/job-board | Desktop | 100 / — | 665 / — | 0.000093 / — | 29 / — | 100 / — | 100 / — | 100 / — |
| /projects/job-board | Mobile | 76 / — | 2869 / — | 0 / — | 797 / — | 100 / — | 100 / — | 100 / — |
| /lab/api-explorer | Desktop | 100 / — | 588 / — | 0.000724 / — | 12 / — | 100 / — | 100 / — | 100 / — |
| /lab/api-explorer | Mobile | 86 / — | 2580 / — | 0 / — | 462 / — | 100 / — | 100 / — | 100 / — |

Supply three reports per row (18 total). Record URL, SHA, date, hardware, browser, Lighthouse version, throttling, cache state and region. Match Sprint 08 Lighthouse 12.8.2 presets where possible. Use authorized sessions and exclude login pages. Keep authenticated traces private. Take each metric's middle value separately and calculate hosted minus local. Flag differing conditions. For Job Board compare mobile layout work and long tasks against the prior 596 to 797 ms local TBT increase. Check actual input delay and scrolling before drawing conclusions.

## Future production procedure — instructions only

1. Recheck both remote SHAs and the existing Vite deployment. Record www and apex aliases, HTTPS redirects, protection, production environment and rollback eligibility. Verify retention and the safety of the earlier résumé. Keep DNS, dashboard preset and preview protection unchanged.
2. Review the integration diff before authorizing a merge. Current main and common ancestor 9c12750 have identical trees despite different histories. Expect the reviewed candidate tree `11e53af92e8c2b19ba42895006b12db65e6fdf32`. Stop on drift or conflicts. Confirm the root vercel.json replaces Vite rewrites with framework nextjs, with no dist or custom output override. Exclude local review documents and owner edits.
3. In a separately authorized release window require successful GitHub Actions on the reviewed integration before merging. Verify production environment, existing Node 24.x hosting compatibility and domain auto-assignment. Confirm explicit owner go-ahead and rollback responsibility.
4. **Trigger: completing a merge that updates remote main starts Vercel's automatic production deployment.** The main push workflow may run concurrently. Do not rely on its completion to prevent publication. Monitor the production build for correct SHA, Next.js detection and Ready status. Never promote the preview with build-time noindex. Preserve www.shafnyhadhy.me and the apex redirect.
5. Verify TLS, public access, identity, headers, canonical URLs, indexability, sitemap, social image, 404s, themes, mobile menu, Explorer, 13 projects, three studies, both Lab tools, contact links and PDF hash. Check browser and hosting errors. Repeat the worksheet on public production separately and monitor responsiveness.

## Rollback

Stop on the release risks above, a broken alias, repeated errors, accidental login or noindex, or severe performance regression. If the new build failed before alias assignment, verify Vite is still live before considering rollback. For exposure, restrict access under incident authority and verify the earlier file is safe.

Under authorized incident handling, open the existing Vercel project's Deployments, locate the recorded Vite deployment and confirm Instant Rollback to that exact target. Hobby permits the previous production deployment only. Avoid intervening releases. If unavailable, stop and escalate. Recheck www, apex, TLS, fingerprint, Vite routes and PDF. Record incident times and SHAs. Rollback leaves Git history unchanged and pauses automatic production domain assignment. Restore it only with separately approved promotion of a verified production build. See [Vercel Instant Rollback](https://vercel.com/docs/instant-rollback).
