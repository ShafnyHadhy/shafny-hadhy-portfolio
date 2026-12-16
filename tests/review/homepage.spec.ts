import { expect } from '@playwright/test'
import { test } from '../e2e/fixture'

test('capture hydrated homepage for visual review', async ({page}) => {
  const directory = 'review/sprint-04/'
  const backgrounds = new Set<string>()
  for (const mode of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: mode, reducedMotion: 'reduce' })
    for (const width of [1440, 390, 320, 768, 1024, 1920]) {
      await page.setViewportSize({ width, height: width < 600 ? 844 : 900 })
      await page.goto('/')
      const html = page.locator('html')
      await expect(page.getByRole('button', { name: /^Switch to/ })).toBeEnabled()
      await expect(html).toHaveCSS('color-scheme', mode)
      backgrounds.add(await html.evaluate(el => getComputedStyle(el).backgroundColor))
      const buttons = page.getByRole('group', { name: 'Engineering layers' })
      await buttons.getByText('Data').click()
      await expect(page.locator('#inspector')).toContainText('Redis')
      await buttons.getByText('Application').click()
      await expect(page.locator('#inspector')).toContainText('Express')
      await page.mouse.move(0, 0)
      for (const image of await page.locator('img:visible').all()) {
        await image.scrollIntoViewIfNeeded()
        await image.evaluate(async el => { if (el instanceof HTMLImageElement) await el.decode() })
      }
      await page.evaluate(async () => {
        await document.fonts.ready
        window.scrollTo({ top: 0, behavior: 'instant' })
      })
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
      const name = directory + mode + '-' + width
      await page.screenshot({ path: name + '-hero.png' })
      if (width === 1440 || width === 390) {
        await page.screenshot({ path: name + '-full.png', fullPage: true })
        for (const [selector, suffix] of [['.flagship', 'flagship'], ['#lab', 'lab']]) {
          await page.locator(selector).screenshot({ path: name + '-' + suffix + '.png' })
        }
      }
      if (width === 1440) {
        await buttons.getByText('Infrastructure').click()
        await page.mouse.move(0, 0)
        await page.locator('.explorer').screenshot({ path: name + '-layer.png' })
        await page.emulateMedia({ reducedMotion: 'no-preference' })
        await page.getByRole('button', { name: 'Simulate request' }).click()
        await expect(page.locator('#inspector')).toContainText('3/5')
        await page.mouse.move(0, 0)
        await page.waitForTimeout(250) // Allow the selected slab to settle within the data step.
        await page.locator('.explorer').screenshot({ path: name + '-simulation.png' })
        await expect(page.locator('#inspector')).toContainText('3/5')
        await page.emulateMedia({ reducedMotion: 'reduce' })
      }
    }
  }
  expect(backgrounds).toEqual(new Set(['rgb(246, 245, 240)', 'rgb(16, 19, 24)']))
})
