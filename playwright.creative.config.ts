import { defineConfig } from '@playwright/test'
import review from './playwright.motion.config'

export default defineConfig(review, {
  testMatch: ['creative.spec.ts', 'performance.spec.ts'],
  outputDir: 'test-results/creative',
})
