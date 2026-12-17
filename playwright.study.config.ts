import { defineConfig } from '@playwright/test'
import review from './playwright.motion.config'

export default defineConfig(review, {
  testMatch: ['study*.spec.ts'],
  outputDir: 'test-results/study',
})
