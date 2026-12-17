# Sprint 01 foundation

Node 22.22.0 and npm 10.9.4 match local validation. Vitest 5.1.2 requires Node 22.12+ on this line and accepts the existing Vite 7.2.4. Use Node 22 types.
Next 16.5.2 (Node >=20.9) and matching eslint-config-next support React and React DOM 19.3.1, ESLint 9.39.1 and TypeScript 5.9.3. The ESLint preset requires TypeScript below 6.1. Use next-themes 0.4.6 for React 19 and Playwright 1.66.0 for production Chromium tests.
Keep Tailwind 3.4.17 with existing PostCSS and Autoprefixer, Framer Motion 12.23.24 and Lucide React 1.83.0 to limit migration changes.

Only / has a foundation page. Sprint 02 will add /projects and static /projects/[slug] pages for cocosmart, job-board and carebridge using generateStaticParams and rejecting unknown slugs. Verify content, anchors, metadata and direct loads before retiring vercel.json. Its four HTML destinations and index.html fallback depend on Vite output and conflict with Next routing and HTTP 404s. Do not deploy this branch.

The compatible npm audit fix updated Vite to 7.3.8 and react-router-dom to 7.18.7 plus transitive patches. Run npm ci, npm run lint, npm run typecheck, npm test and npm run build. Install Chromium with npx playwright install chromium before npm run test:e2e. Playwright starts the production server on loopback port 3210.
