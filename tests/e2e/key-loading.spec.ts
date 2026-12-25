import { expect } from '@playwright/test'
import { test } from './fixture'

test('delayed Enter image holds back only its own shadow and callout', async ({ page }) => {
  let release!: () => void
  const gate = new Promise<void>(resolve => { release = resolve })
  await page.route(/keys(?:%2F|\/)b\.webp/i, async route => {
    await gate
    await route.continue()
  })
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const shadow = (key: string) => page.locator('.key.' + key)
    .evaluate(el => getComputedStyle(el, '::before').visibility)
  try {
    await expect(page.locator('.key.api img')).toHaveAttribute('data-ready', '')
    await expect(page.locator('.call')).toBeHidden()
    expect(await shadow('api')).toBe('visible')
    expect(await shadow('ship')).toBe('hidden')
    await expect(page.locator('h1')).toBeVisible()
  } finally {
    release()
  }
  await expect(page.locator('.call')).toBeVisible()
  expect(await shadow('ship')).toBe('visible')
})
