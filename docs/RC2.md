# RC2 — Controlled preview

## Authorization and scope

The owner approved public distribution of the unchanged résumé including contact details, embedded Europass data and discrepancies. The PDF gives an end date of 30 November 2026. Associate Software Engineer employment continues. Render was earlier and OCI is current. Professional experience, education, research and contributions are approved. See [owner verification](OWNER_VERIFICATION.md) and the [RC1 digest](RC1.md). Authorization covers pushing portfolio-v2 for one protected Git preview only. No production deployment, tag, main push, merge, promotion or settings changes.

## Preflight and rollback reference

The owner verified Vercel Hobby project shafny-hadhy, repository ShafnyHadhy/shafny-hadhy-portfolio, production main, https://www.shafnyhadhy.me and Ready production c5ba969. Vercel Authentication and Require Login enabled with Standard Protection. Password protection disabled. No active share links, visible automation bypass secrets, exceptions or deploy hooks. Instant Rollback available. These are dashboard observations from the owner.

GitHub resolved both the legacy origin and canonical slug to repository 1108110724. Fetched main c5ba9695c08324621eddeb66202e8c9986cc4db2. No remote portfolio-v2 existed. The branches share baseline 9c12750. Main-only history consists of nine merges. Local checkpoint 21c86b3 is unchanged apart from documentation and review exclusion. The only checked-in workflow validates and has read-only contents permission. AGENTS.md remains outside the checkpoint.

Use the existing Ready production deployment as the future rollback reference. In Vercel open shafny-hadhy → Deployments → Production, select the current www deployment and record the full deployment ID, immutable URL, aliases and matching SHA. Confirm rollback eligibility. A Git SHA alone does not identify a deployment. Follow [production and rollback procedures](RELEASE_CANDIDATE.md#production-and-smoke-tests) only with fresh authorization.

## Hosted verification

In Deployments filter by Preview and portfolio-v2. Match the pushed SHA. Record environment, ID, creation time, status and generated URL. Check build logs and GitHub Actions. Stop if production is targeted or an anonymous visitor can view the app. Check the generated host and branch alias in a fresh private session on / and /resume.pdf for the Vercel login challenge. Recheck protection exceptions and sharing links. Do not share credentials, session links or bypass tokens.

Use a signed-in session for the [hosted runbook](RELEASE_CANDIDATE.md#protected-preview-runbook). Also expand project summaries, inspect architecture, pipeline and code, verify the 13 records and try both Lab previews. Check API 200/201, 400, 401, 403, duplicate 409, trace termination and JSON copy. Verify cache counters, reset and reduced motion. Check failed requests, console, HTTPS, favicon, touch icon, structured data and social metadata. Record failures separately from access blocks. [Physical devices and manual accessibility](RELEASE_CHECKLIST.md) remain open including LinkedIn, PDF social links, contrast and screen readers.

Repeat three cold runs per device and route as in [Sprint 08](SPRINT_08.md). Record median performance, accessibility, best practices, SEO, LCP, CLS, TBT and Speed Index. Reject login screens. Local desktop/mobile performance and mobile LCP were Home 99/74 and 2.96 s, Job Board 100/76 and 2.87 s, API Explorer 100/86 and 2.58 s. Compare Job Board style/layout and long tasks to the local TBT increase from 596 to 797 ms. Confirm usability on a phone before attributing a hosted regression. No hosted score is inferred from local results.

## Local validation before push

Passed npm run lint, npm run typecheck, npm test (20), npm run build (12 static outputs), npm run test:e2e (53 Chromium tests), npm audit and npm audit --omit=dev (zero known vulnerabilities), and Git whitespace checks. Tests cover the approved homepage and Explorer, 13 projects, three studies, both simulations, metadata, responsive navigation, restoration and exact résumé downloads at 390 and 1440 px. SHA-256 matches RC1. Local Chromium axe across eight routes and a missing page in both themes reported zero violations in 18 scans. Contrast needs manual review. No unresolved internal links. Evidence under review/rc2/ is excluded. Hosted results are pending at checkpoint time.

## Post-push findings — local addendum only

**Blocked pending release-critical corrections.** Only portfolio-v2 was pushed, at 40390b87a9f94f800addb2319ddab7e4f35ff316. GitHub deployment 8640538965 recorded Preview, production_environment false, 2026-12-17T17:44:36Z. Vercel [deployment dpl_Bq3UeakdDYKZBCAVuY4D6HXDBnhr](https://vercel.com/shafny-hadhys-projects/shafny-hadhy/Bq3UeakdDYKZBCAVuY4D6HXDBnhr) failed. The local Vercel session was rejected. Open the deployment while signed in, check source SHA, creation time and Build Logs, and report the first failing step and error with secrets removed. Confirm the separate Ready production deployment ID. Do not retry or change settings.

The [failed preview URL](https://shafny-hadhy-4hab5aum3-shafny-hadhys-projects.vercel.app) and /resume.pdf each redirected anonymous Chromium to Vercel Login with HTTP 302. This tests the gate only. Branch aliases and dashboard exceptions could not be rechecked. Hosted functionality, device checks and Lighthouse remain blocked. No hosted comparison or performance conclusion.

[GitHub CI](https://github.com/ShafnyHadhy/shafny-hadhy-portfolio/actions/runs/50117357737/job/154530034856) passed install, lint, types, units and build. Chromium passed 50 and failed 3. Font loading reported NetworkError at candidate.spec.ts line 53. Both themes flagged the homepage h1 at 390 px at design.spec.ts line 121. Investigate Linux font decoding and delivery and heading bounds under separately authorized corrections. No common cause with Vercel established.

Remote main still matched the recorded SHA. Public www returned 200 with identical homepage SHA-256 99cc6f53b7e2c2363e9c34bf67bb0a0c5c9118148db303d48b99e352a44f955b before and after. No production deployment, promotion, domain reassignment, settings edits or retry performed. Ignored evidence includes anonymous.json, ci.json, links.json and axe.json.
