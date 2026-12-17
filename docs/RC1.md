# RC1 — Owner review

**Ready after remaining owner verification.** Local Sprint 08 checkpoint `21c86b3d5766a8e12616e0331c78584f8e7bfd2e` on `portfolio-v2`. The checkpoint excludes AGENTS.md and generated reviews. RC1 changes only this report, [owner verification](OWNER_VERIFICATION.md), the [release checklist](RELEASE_CHECKLIST.md) and [candidate runbook](RELEASE_CANDIDATE.md). No remote write, release, branch change or production setting change.

## Existing résumé retained

The owner's latest decision supersedes the Sprint 08 replacement request. Leave the supplied file unchanged. Only public/resume.pdf is served as a résumé. Two pages, 387660 bytes, SHA-256 `9a099268775c3d225a51db8eea230e3a6edcd34d253274f2f4e532b2e509644c`. Download filename `Shafny_Hadhy_Resume.pdf`. Direct responses are inline application/pdf.

The title is Europass. The PDF information dictionary lists cairo 1.15.12, a creation date of 12 December 2026 and blank author and keywords. No separate XMP fields surfaced. The 240044-byte attachment.xml contains Europass data. Inspection found one distinct email address, an empty employment references element and no apparent third-party referee block. Extracted text checks cannot guarantee every embedded field is appropriate for disclosure. Review the phone, email, location and reusable XML. The PDF ends the current role on 30 November 2026 despite confirmed ongoing employment. Render predates the current OCI deployment. No copy was changed.

Review [exact profile and all 13 project attributions](OWNER_VERIFICATION.md). Record acceptance of the known differences, permission for the intended preview audience, and separate explicit permission before public distribution. Check repository visibility first. A public push would expose the file independently of preview protection.

## Vercel handoff

| Item | Evidence and action |
| --- | --- |
| Project | The public www site answers through Vercel. No local .vercel/project.json, Vercel CLI, accessible project dashboard or connected Vercel project details. Match the domain to the actual project and confirm ShafnyHadhy/shafny-hadhy at repository root. |
| Branch and rollback | v5 is the expected legacy production branch. Its local tip is cb765be. Production tracking, deployed SHA and safe rollback deployment are unverified. Record the current deployment ID, URL, aliases, SHA and previous settings before uploading. |
| Build | Next.js 16.5.2, Node 22.22.0 and npm 10.9.4 locally. Check Node 22.x, npm ci, npm run build, default Next output, no legacy dist or SPA fallback. Confirm dashboard overrides. |
| Preview | Verify portfolio-v2 targets Preview, automatic Git triggers and access protection before any push. No app credentials required. Verify VERCEL_ENV=preview at build time for page and response noindex rules. Test anonymous denial separately, including the PDF. |
| Domain | HTTPS apex followed to https://www.shafnyhadhy.me/ with final 200. Verify existing production aliases and TLS in the project. Leave DNS untouched. |

Only after authorization, use the existing project's protected preview process on the exact reviewed SHA. Follow the [preview runbook](RELEASE_CANDIDATE.md#protected-preview-runbook) for routes, metadata, security, interactions, performance and PDF checks. Run the [physical device and accessibility pass](RELEASE_CHECKLIST.md#short-owner-test-pass) and require passing CI for that SHA.

## Job Board mobile investigation

Rechecked the six Sprint 08 mobile Job Board reports. Median score fell from 78 to 76 while LCP improved from 3177 to 2869 ms. TBT went from 1023/350/596 ms to 822/797/522 ms in run order. The two slowest candidate runs had pairs of page-attributed tasks lasting 344/334 and 354/346 ms. The largest shared script task stayed within 218–254 ms across all runs. Median style and layout time increased from 1046 to 1356 ms while script evaluation dropped from 732 to 686 ms. Investigate document rendering and layout first. Variable CPU load, overlapping samples and coarse task attribution prevent assigning a single cause. No speculative code change.

Hosted Lighthouse remains pending authorization and a preview URL. Compare the three-run mobile and desktop medians to [Sprint 08](SPRINT_08.md), checking actual response to taps, scrolling and diagram selection on slower devices. A sub-90 score alone does not block release.

## Production and rollback

Require separate production authorization after preview acceptance. Use the existing production workflow on the reviewed revision with a production build environment. Recheck the deployment identity, HTTPS, eight pages, error responses, indexing, social card, contact links, PDF bytes and both experiments. Stop on exposure, bad routing or a critical journey failure. Restrict unsafe deployments, verify the prior file is safe and use Vercel rollback to the recorded known-good deployment. Recheck aliases, headers, indexing and smoke tests. Document the outcome before retrying.

## Local validation

- Passed npm run lint, npm run typecheck, npm test (20/20), npm run build (12 static outputs), npm run test:e2e (53/53 Chromium), git diff --check and the checkpoint whitespace comparison. Node 22.22.0, npm 10.9.4. Both npm audit and npm audit --omit=dev returned zero known vulnerabilities.
- Public route checks include metadata, canonical and social tags, crawler endpoints, icons and 404s. The local Studio share PNG decodes at 1200 × 630. No unresolved internal anchors were reported. Archive return and Back had zero measured scroll difference at 390 and 1440 px.
- Chromium axe covered eight pages plus a missing route in both themes. Zero reported violations in 18 scans. Some colour contrast results require manual review. Automated checks do not establish WCAG conformance. Physical devices, native PDF viewers, browser zoom and assistive technology remain untested for RC1.
- Chromium, Firefox and WebKit at 390 and 1440 px returned 200 for the direct PDF and matching file and download hashes and names. The WebKit desktop header event was unobserved once within five seconds under concurrent validation. Three isolated reruns with the same limit recorded GET successfully. Verify on Safari. These browser probes use emulation.
- Of 20 external destinations, 19 returned 200, including the project demo frontends. LinkedIn returned 999 to the automated client. Verify the profile manually. HTTP responses alone do not establish backend availability or account identity. No messages were sent.
- Local evidence is ignored under review/sprint-08/rc1/. No hosted preview, production release, physical-device or remote CI results are claimed.
