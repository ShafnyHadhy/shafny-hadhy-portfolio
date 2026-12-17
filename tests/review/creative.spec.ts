import { expect, test, type Page } from '@playwright/test'
import { mkdir } from 'node:fs/promises'

const directory = 'review/sprint-04.2'
const desktop = { width: 1440, height: 900 }
const phone = { width: 390, height: 844 }

// Only the recording harness drives scrolling. The portfolio never intercepts it.
async function scroll(page: Page, speed: number, destination?: string) {
  await page.evaluate(async ({ speed, destination }) => {
    const start = performance.now()
    const y = scrollY
    const target = destination ? document.querySelector(destination) : null
    const end = target ? y + target.getBoundingClientRect().top - 110 : document.documentElement.scrollHeight - innerHeight
    await new Promise<void>(resolve => {
      function tick(now: number) {
        const pos = Math.min(end, y + speed * (now - start) / 1000)
        window.scrollTo({top: pos, behavior: 'instant'})
        if (pos < end) requestAnimationFrame(tick)
        else resolve()
      }
      requestAnimationFrame(tick)
    })
  }, {speed, destination})
}

async function ready(page: Page, mode: string) {
  await page.goto('/')
  await expect(page.locator('html')).toHaveCSS('color-scheme', mode)
  await expect(page.locator('.theme-toggle')).toBeEnabled()
  await page.evaluate(() => document.fonts.ready)
}

for (const scene of ['hero', 'scroll-light', 'scroll-dark', 'explorer', 'flagship', 'toolkit', 'mobile', 'reduced']) {
  test(scene, async ({ browser, baseURL }, testInfo) => {
    await mkdir(directory, {recursive:true})
    const viewport = scene === 'mobile' ? phone : desktop
    const mode = ['scroll-dark','explorer','toolkit'].includes(scene) ? 'dark' : 'light'
    const context = await browser.newContext({
      viewport, baseURL, colorScheme: mode, reducedMotion: scene === 'reduced' ? 'reduce' : 'no-preference',
      hasTouch: scene === 'mobile', recordVideo: { dir: testInfo.outputDir, size: viewport },
    })
    const page = await context.newPage()
    const video = page.video()
    if (!video) throw new Error('Expected a review recording')
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
    try {
      await ready(page, mode)
      await page.waitForTimeout(scene === 'reduced' ? 900 : 3200)
      if (scene.startsWith('scroll') || scene === 'mobile' || scene === 'reduced') {
        await scroll(page, scene === 'mobile' ? 300 : 285)
        await expect(page.locator('footer')).toBeInViewport()
      }
      if (scene === 'mobile') {
        await page.locator('.menu-trigger').tap()
        await page.waitForTimeout(900)
        await page.locator('#destinations a[href="/#about"]').tap()
        await page.waitForTimeout(1200)
        await page.getByRole('link', { name: 'Toolkit', exact: true }).tap()
        await page.waitForTimeout(1300)
        await page.locator('.capability summary').first().tap()
        await page.waitForTimeout(1200)
        await page.locator('.theme-toggle').tap()
      }
      if (scene === 'explorer') {
        await page.waitForTimeout(5400)
        await page.locator('.pulse-control').click()
        for (const name of ['Interface', 'Application', 'Data', 'Infrastructure']) {
          await page.getByRole('button', { name, exact: true }).click()
          await page.waitForTimeout(1300)
        }
        await page.getByText('Simulate request').click()
        await expect(page.locator('#inspector')).toContainText('Complete', { timeout: 8000 })
      }
      if (scene === 'flagship') {
        await scroll(page, 175, '.support-project')
        await page.locator('.support-project summary').first().click()
        await page.waitForTimeout(1300)
        await page.locator('.support-project summary').first().click()
      }
      if (scene === 'toolkit') {
        await page.locator('#experience').evaluate(el => el.scrollIntoView({ behavior: 'instant' }))
        await scroll(page, 185, '#toolkit')
        for (const i of [0,1,4]) {
          const control = page.locator('.capability summary').nth(i)
          await control.hover()
          await page.waitForTimeout(400)
          await control.click()
          await page.waitForTimeout(1400)
          await control.click()
          await page.waitForTimeout(450)
        }
      }
      await page.waitForTimeout(1400)
      expect(errors).toEqual([])
    } finally {
      await context.close()
    }
    await video.saveAs(directory + '/' + scene + '.webm')
  })
}

test('desktop and mobile screenshots', async ({page}) => {
  for (const [device, viewport] of [['desktop',desktop],['mobile',phone]] as const) {
    await page.setViewportSize(viewport)
    for (const mode of ['light','dark'] as const) {
      await page.emulateMedia({ colorScheme:mode, reducedMotion:'no-preference' })
      await ready(page, mode)
      await page.waitForTimeout(3000)
      const name = directory + '/' + device + '-' + mode
      await page.screenshot({path:name + '.png'})
      for (const image of await page.locator('img:visible').all()) {
        await image.scrollIntoViewIfNeeded()
        await image.evaluate(async el => { if (el instanceof HTMLImageElement) await el.decode() })
      }
      await page.evaluate(() => scrollTo({top:0, behavior:'instant'}))
      await expect(page.locator('header')).toHaveAttribute('data-scrolled', 'false')
      await expect.poll(() => page.evaluate(() => document.getAnimations().length)).toBe(0)
      await page.screenshot({path:name + '-full.png',fullPage:true})
    }
  }
})
