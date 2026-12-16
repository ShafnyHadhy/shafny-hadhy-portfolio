import { expect, test, type Page } from '@playwright/test'
import { mkdir } from 'node:fs/promises'

const directory = 'review/sprint-04.1'
const desktop = { width: 1440, height: 900 }
const phone = { width: 390, height: 844 }

async function ready(page: Page, mode: string) {
  await page.goto('/')
  await expect(page.locator('html')).toHaveCSS('color-scheme', mode)
  await expect(page.locator('.theme-toggle')).toBeEnabled()
  await page.evaluate(() => document.fonts.ready)
}

// Playback pacing belongs to the review recording only.
async function readPage(page: Page, pixelsPerSecond: number) {
  await page.evaluate(async speed => {
    const end = document.documentElement.scrollHeight - innerHeight
    const start = performance.now()
    await new Promise<void>(resolve => {
      function advance(now: number) {
        const next = Math.min(end, (now - start) * speed / 1000)
        window.scrollTo({ top: next, behavior: 'instant' })
        if (next < end) requestAnimationFrame(advance)
        else resolve()
      }
      requestAnimationFrame(advance)
    })
  }, pixelsPerSecond)
  await expect(page.locator('footer')).toBeInViewport()
  await page.waitForTimeout(1500)
}

for (const scene of ['hero', 'scroll-light', 'scroll-dark', 'explorer', 'theme', 'mobile']) {
  test(scene, async ({ browser, baseURL }, testInfo) => {
    await mkdir(directory, { recursive: true })
    const viewport = scene === 'mobile' ? phone : desktop
    const mode = scene === 'scroll-dark' ? 'dark' : 'light'
    const context = await browser.newContext({
      viewport, baseURL, colorScheme: mode, reducedMotion: 'no-preference',
      hasTouch: scene === 'mobile', recordVideo: { dir: testInfo.outputDir, size: viewport },
    })
    const page = await context.newPage()
    const video = page.video()
    if (!video) throw new Error('Browser recording unavailable')
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
    try {
      await ready(page, mode)
      await page.waitForTimeout(3100)
      if (scene.startsWith('scroll')) await readPage(page, 235)
      if (scene === 'explorer') {
        for (const name of ['Interface', 'Application', 'Data', 'Infrastructure']) {
          await page.getByRole('button', { name, exact: true }).click()
          await page.waitForTimeout(1450)
        }
        await page.getByText('Simulate request').click()
        await expect(page.locator('#inspector')).toContainText('Complete', { timeout: 8000 })
        await page.waitForTimeout(1500)
      }
      if (scene === 'theme') {
        for (const target of ['dark', 'light', 'dark']) {
          await page.getByRole('button', { name: 'Switch to ' + target + ' mode' }).click()
          await expect(page.locator('html')).toHaveCSS('color-scheme', target)
          await page.waitForTimeout(1800)
        }
      }
      if (scene === 'mobile') {
        await readPage(page, 260)
        for (const title of ['Work', 'Lab', 'About', 'Contact']) {
          await page.getByRole('button', { name: 'Open navigation' }).tap()
          await page.waitForTimeout(900)
          await page.locator('#destinations').getByText(title).tap()
          await expect(page.locator('#destinations [aria-current]')).toHaveText(title)
          await page.waitForTimeout(1550)
        }
      }
      expect(errors).toEqual([])
    } finally {
      await context.close()
    }
    await video.saveAs(directory + '/' + scene + '.webm')
  })
}

test('both themes and viewport sizes', async ({ page }) => {
  for (const [device, viewport] of [['desktop', desktop], ['mobile', phone]] as const) {
    await page.setViewportSize(viewport)
    for (const mode of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme: mode, reducedMotion: 'no-preference' })
      await ready(page, mode)
      await expect(page.locator('.explorer')).toHaveAttribute('data-entered', '')
      await expect.poll(() => page.evaluate(() => document.getAnimations().length)).toBe(0)
      const name = directory + '/' + device + '-' + mode
      await page.screenshot({ path: name + '.png' })
      for (const section of await page.locator('.home-content > section, .home-content img:visible').all()) {
        await section.evaluate(el => el.scrollIntoView({ behavior: 'instant' }))
        if (await section.evaluate(el => el instanceof HTMLImageElement)) {
          await section.evaluate(async el => { if (el instanceof HTMLImageElement) await el.decode() })
        }
      }
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
      await expect(page.locator('header')).toHaveAttribute('data-scrolled', 'false')
      await expect.poll(() => page.evaluate(() => document.getAnimations().length)).toBe(0)
      await page.screenshot({ path: name + '-full.png', fullPage: true })
    }
  }
})
