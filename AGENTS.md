# Portfolio V2 — Agent instructions

## Mission
Build Shafny Hadhy's engineering-first portfolio for recruiters and technical interviewers. Creative identity: Engineering Studio + Systems Engineer; professional headline: Software Engineer. Use evidence, not inflated claims.

## Working rules
- Preserve v5 at baseline commit 9c12750cb2c53f9fa0d8d9476019a1e7cf8dd70f. Work on a dedicated portfolio-v2 branch; inspect status before changes. Never discard user work, force-push, or deploy production without approval.
- Read docs/ARCHITECTURE.md, docs/DESIGN_SYSTEM.md, docs/CONTENT_GUIDELINES.md and docs/ROADMAP.md before implementing.
- Implement only the current sprint. Report changed files, commands, actual results, blockers and remaining work. Do not claim unrun checks passed.
- Prefer server components and static rendering; isolate interactive client components. No browser globals at module evaluation or initial render. Strict TypeScript; avoid any and suppression comments.
- Keep dependencies minimal, use npm lockfile, verify framework compatibility. Never expose credentials, private records or deployment secrets.
- Preserve all existing project records, assets, contribution boundaries, URLs and anchors. Do not fabricate metrics or screenshots. Do not publish employer material beyond specific approval.
- Run lint, typecheck, unit tests, build and relevant browser tests before declaring a sprint complete. Do not bypass failures. Maintain accessible keyboard navigation, reduced motion and responsive layouts.
