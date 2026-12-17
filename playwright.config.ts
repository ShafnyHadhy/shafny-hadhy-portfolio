import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:3210'

export default defineConfig({
  testDir: './tests/e2e',
  use: { baseURL, browserName: 'chromium' },
  webServer: {
    command: 'node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3210',
    url: baseURL,
  },
})
