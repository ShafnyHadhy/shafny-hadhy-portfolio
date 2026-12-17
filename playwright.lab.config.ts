import { defineConfig } from '@playwright/test'
import review from './playwright.motion.config'

export default defineConfig(review,{
  testMatch:['lab.spec.ts','study-metrics.spec.ts'],
  outputDir:'test-results/lab',
})
