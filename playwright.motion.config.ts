import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:3213'

export default defineConfig({
  testDir: './tests/review',
  testMatch: 'motion.spec.ts',
  outputDir: 'test-results/motion',
  timeout: 120_000,
  workers: 1,
  use: { baseURL, browserName: 'chromium' },
  webServer: {
    command: 'node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3213',
    url: baseURL,
  },
})
