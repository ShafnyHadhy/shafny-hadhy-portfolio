import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:3212'

export default defineConfig({
  testDir: './tests/review',
  testMatch: 'homepage.spec.ts',
  outputDir: 'test-results/home-review',
  timeout: 120_000,
  use: { baseURL, browserName: 'chromium' },
  webServer: {
    command: 'node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3212',
    url: baseURL,
  },
})
