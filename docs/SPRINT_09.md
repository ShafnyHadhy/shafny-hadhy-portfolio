# Sprint 09 — CI/CD Pipeline Simulator

Local review branch `feature/sprint-09-pipeline-simulator` starts at production main `95c9fe4343cb2b1983124d400daa45ef38085aa1`. The supplied patch passed Git's applicability check. The standalone HTML informed the six-stage layout. The portfolio renders native components without embedding the standalone bundle.

## Implementation

The third experiment is available at [/lab/pipeline-simulator](http://127.0.0.1:3099/lab/pipeline-simulator). The homepage and Lab index use the shared experiment metadata. The sitemap derives from that same inventory. A contextual link follows the existing Job Board deployment diagram.

The pure simulator produces a bounded log. Validate, Check event, Pin commit, Package, Connect and Deploy form the successful path. A pull request skips deployment at the event check. Invalid Prisma input stops validation. A newer push prevents packaging at the commit check. A failed private connection prevents transfer. Only completing the final stage changes the simulated OCI version. Reset and scenario selection restore the initial version.

The client advances one stage per timer. Pausing, inspecting a completed stage, resetting, changing scenarios and unmounting cancel automatic progress. The status region announces the selected result. Native controls and textual states support keyboard use and reduced motion. The Lab index compares two precomputed outcomes with native radios. No timer or simulation component loads on the homepage. No dependencies were added.

## Evidence and limits

Checked Job Board main through read-only GitHub access. The [CI workflow](https://github.com/ShafnyHadhy/jobboard-api/blob/main/.github/workflows/ci.yml) (file blob `ae58a728a73e09affbcd94a137723a750d41746a`) installs locked packages, validates Prisma, generates the client and checks JavaScript syntax. The [deployment workflow](https://github.com/ShafnyHadhy/jobboard-api/blob/main/.github/workflows/deploy.yml) (file blob `b55a71fc91cefc01a69daaf539c219d7eec80f21`) requires a successful same-repository push to main, verifies the validated revision, packages the API and uses Tailscale, SSH and SCP for delivery.

All identifiers, failures, timing and release outcomes are illustrative. The successful path assumes the remote script succeeds. No remote workflow, network connection or server operation is performed by the simulator. The exercise does not establish runtime health or rollback behavior.

The only employment change replaces the application data example with the owner's production debugging and release checks wording. The OCR example retains its original tense. No résumé, employment dates or workflow files changed.

## File inventory

- Added src/app/lab/pipeline-simulator/page.tsx, src/features/lab/PipelineLab.tsx, src/features/lab/pipeline.ts, src/styles/pipeline.css, tests/unit/pipeline.test.ts, tests/e2e/pipeline.spec.ts and this report.
- Updated src/app/page.tsx, src/app/lab/page.tsx, src/content/home.ts, src/content/lab.ts, src/features/lab/Preview.tsx, src/features/lab/Shell.tsx, src/features/projects/Engineering.tsx, tests/unit/content.test.ts, tests/e2e/home.spec.ts and tests/e2e/refinement.spec.ts.
- Local Git exclusions keep the inputs and review/sprint-09 outside version control.
- Updated eslint.config.js to exclude untracked local review artifacts. The first lint run traversed an archived RC4 build and a second run found a parser error in a discarded LinkedIn capture helper. The application and test rules remain unchanged.

## Validation

| Command | Result |
| --- | --- |
| npm run lint | Passed after separating local review artifacts |
| npm run typecheck | Passed |
| npm test | 27 passed in seven files |
| npm run build | Passed, 13 generated pages including framework and crawler routes |
| npm run test:e2e -- --workers=1 | 58 passed in Chromium in 3.5 minutes |
| git diff --check | Passed with Windows line ending notices |

The first browser run passed 57 of 58. A new test advanced a virtual clock across six effect cycles in one call. React had only committed the first stage. Advancing one interval per rendered stage now asserts each heading and status before continuing. No timeouts changed. The tests exercise keyboard interaction, inspection, pause before the first step, resume, replay, scenario replacement, reset, navigation during playback and the absence of requests during the simulated run. Navigation verifies the old interface disappears. Timer cancellation also follows from effect cleanup.

Chromium exercised 320, 375, 390, 768, 1024, 1440 and 1920 CSS pixels in both themes with reduced motion, checking width and animation state. The existing console fixture checks browser errors. The inspector uses an atomic status region. Actual speech output, touch devices and non-Chromium browsers remain manual review items. No production performance claim or bundle delta was measured.

## Review

Open http://127.0.0.1:3099/lab and compare Push to main with Newer commit. In the full simulator select a finished stage, then resume or reset. Inspect the unchanged OCI indicator in each unsuccessful path. The local review/sprint-09 folder contains the scenario captures, homepage Lab and experience sections, landing page, recordings and browser logs. Review the short status announcements with a screen reader before release. No release operations are part of this sprint.
