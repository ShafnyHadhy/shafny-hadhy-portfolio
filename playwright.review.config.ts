import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:3211'

export default defineConfig({
  testDir: './tests/review',
  testMatch: 'capture.spec.ts',
  use: { baseURL, browserName: 'chromium' },
  timeout: 120_000,
  webServer: {
    command: 'node node_modules/next/dist/bin/next dev --hostname 127.0.0.1 --port 3211',
    url: baseURL,
    timeout: 120_000,
  },
})
