import { test, expect } from '@playwright/test'

test('capture local design review', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text())
  })
  const directory = 'review/sprint-03'
  for (const mode of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: mode, reducedMotion: 'reduce' })
    for (const [name, route] of [
      ['home', '/'], ['archive', '/projects'], ['case', '/projects/job-board'], ['showcase', '/#design-system'],
    ]) {
      await page.setViewportSize({ width: 1440, height: 900 })
      await page.goto(route)
      await expect(page.locator('html')).toHaveClass(new RegExp('\\b' + mode + '\\b'))
      if (name === 'showcase') await expect(page.locator('#design-system')).toBeVisible()
      for (const img of await page.locator('img:visible').all()) {
        await img.scrollIntoViewIfNeeded()
        await img.evaluate(async el => { if (el instanceof HTMLImageElement) await el.decode() })
      }
      await page.evaluate(() => document.fonts.ready)
      for (const width of [1440, 1024, 768, 390, 320]) {
        await page.setViewportSize({ width, height: width > 800 ? 900 : 844 })
        await page.evaluate(() => window.scrollTo(0, 0))
        await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
        const path = directory + '/' + name + '-' + mode + '-' + width
        await page.screenshot({ path: path + '.png' })
        if (width === 1440 || width === 390) {
          await page.screenshot({ path: path + '-full.png', fullPage: true })
        }
      }
    }
  }
  expect(errors).toEqual([])
})
