import { expect } from '@playwright/test'
import { test } from './fixture'

test('homepage rules and interrupted key flight restore focus', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.theme-toggle')).toBeEnabled()
  const headings = page.locator('h2.section-title')
  await expect(headings).toHaveCount(6)
  expect(await headings.evaluateAll(list => list.every(h =>
    !h.querySelector('.section-index') && getComputedStyle(h, '::before').width === '3px'
  ))).toBe(true)
  const key = page.locator('.key.ship')
  await key.press('Enter')
  await page.locator('dialog > img[inert]').waitFor({ state: 'attached' })
  await page.keyboard.press('Escape')
  await expect(key).toBeFocused()
  await expect(page.locator('dialog')).toHaveCount(0)
  await key.press('Space')
  await expect(page.locator('.outcome')).toContainText('Oracle Cloud')
  await page.mouse.click(3, 3)
  await expect(key).toBeFocused()
})

for (const colorScheme of ['light','dark'] as const) {
  test('panel frame and actions fit in ' + colorScheme, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
    await page.goto('/')
    await expect(page.locator('.theme-toggle')).toBeEnabled()
    await page.locator('.key.api').click()
    const panel = page.getByRole('dialog')
    await expect(panel.locator('.outcome')).toContainText('PostgreSQL')
    for (const [width,height] of [[1366,650],[1280,720],[1440,900],[1024,768],[768,1024],[390,844],[360,640],[320,568]]) {
      await page.setViewportSize({ width,height })
      for (const tab of ['Interface','Deployment','API & data']) {
        await panel.locator('.tabs').getByText(tab).click()
        await expect(panel.locator('.outcome')).not.toBeEmpty()
        expect(await panel.evaluate(el => {
          const rect = el.getBoundingClientRect()
          return el.clientHeight >= el.scrollHeight && el.clientWidth >= el.scrollWidth &&
            [...el.querySelectorAll('button,a')].every(control => {
              const b = control.getBoundingClientRect()
              return b.height > 0 && b.top >= rect.top && b.bottom <= rect.bottom
            })
        }), tab + ' at ' + width).toBe(true)
      }
    }
  })
}
