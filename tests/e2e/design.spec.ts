import { expect, type Page } from '@playwright/test'
import { test } from './fixture'
import { publicPaths } from '../../src/content/seo'

const themeControl = (page: Page, mode: string) => page.getByRole('button', { name: 'Switch to ' + mode + ' mode' })

async function geometry(page: Page) {
  return page.evaluate(async () => {
    await document.fonts.ready
    return Array.from(document.querySelectorAll('header, h1, .portrait-frame, .explorer, .actions, section, footer'),
      element => {
        const { x, y, width, height } = element.getBoundingClientRect()
        return [x, y, width, height]
      })
  })
}

test('system preference, manual persistence and stable theme geometry', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/')
  const html = page.locator('html')
  await expect(html).toHaveCSS('color-scheme', 'dark')
  await expect(themeControl(page, 'light')).toBeEnabled()
  await expect(page.locator('header select')).toHaveCount(0)
  expect(await page.evaluate(() => localStorage.getItem('theme'))).toBeNull()
  await expect(page.locator('.theme-toggle .light-icon')).toHaveCSS('opacity', '1')
  await page.emulateMedia({ colorScheme: 'light' })
  await expect(html).toHaveCSS('color-scheme', 'light')
  await expect(page.locator('.theme-toggle .dark-icon')).toHaveCSS('opacity', '1')
  await expect(page.locator('.explorer')).toHaveAttribute('data-entered', '')
  await expect.poll(() => page.evaluate(() => document.getAnimations().length)).toBe(0)
  const before = await geometry(page)
  await themeControl(page, 'dark').click()
  await expect(html).toHaveCSS('color-scheme', 'dark')
  await expect(html).toHaveCSS('background-color', 'rgb(16, 19, 24)')
  expect(await geometry(page)).toEqual(before)
  await page.reload()
  await expect(themeControl(page, 'light')).toBeEnabled()
  await expect(html).toHaveCSS('color-scheme', 'dark')
  await themeControl(page, 'light').click()
  await expect(html).toHaveCSS('color-scheme', 'light')
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.reload()
  await expect(themeControl(page, 'dark')).toBeEnabled()
  await expect(html).toHaveCSS('color-scheme', 'light')
  expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('light')
  await page.evaluate(() => localStorage.clear())
  await page.reload()
  await expect(themeControl(page, 'light')).toBeEnabled()
  await expect(html).toHaveCSS('color-scheme', 'dark')
})

test('mobile menu keyboard focus, dismissal, and fragment selection', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const trigger = page.locator('.menu-trigger')
  await page.keyboard.press('Tab')
  const skip = page.getByText('Skip to content')
  await expect(skip).toBeFocused()
  await expect(skip).toBeInViewport()
  await expect(skip).toHaveCSS('outline-style', 'solid')
  await page.keyboard.press('Tab')
  await page.keyboard.press('Tab')
  await expect(trigger).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(trigger).toHaveAttribute('aria-expanded', 'true')
  const work = page.getByRole('link', { name: 'Work', exact: true })
  await expect(work).toBeFocused()
  await expect(work).toHaveCSS('outline-width', '3px')
  await expect(page.locator('#destinations')).toHaveCSS('animation-name', 'none')
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  await trigger.click()
  await page.mouse.click(10, 650)
  await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  await trigger.click()
  await page.getByRole('link', { name: 'Contact', exact: true }).click()
  await expect(page.locator('#contact')).toBeInViewport()
  await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  const before = await geometry(page)
  await themeControl(page, 'dark').click()
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark')
  expect(await geometry(page)).toEqual(before)
  await expect(page.locator('html')).toHaveCSS('transition-duration', '0s')
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0)
})

for (const mode of ['light', 'dark'] as const) {
  test(mode + ' layouts across public routes and widths', async ({ page }) => {
    test.setTimeout(90000)
    await page.emulateMedia({ colorScheme: mode })
    for (const path of publicPaths) {
      await page.goto(path)
      await expect(page.locator('html')).toHaveCSS('color-scheme', mode)
      await page.evaluate(() => document.fonts.ready)
      if (path === '/projects') {
        await expect(page.getByRole('heading', { name: 'Project list' })).toHaveCount(1)
      }
      for (const width of [320, 390, 768, 1024, 1440, 1920]) {
        await page.setViewportSize({ width, height: 900 })
        const issues = await page.evaluate(() => {
          const problems: string[] = []
          if (document.documentElement.scrollWidth > innerWidth) problems.push('document')
          for (const el of document.querySelectorAll('h1,h2,h3,p,button,a,summary,img,.tech-tag')) {
            const rect = el.getBoundingClientRect()
            if (!rect.width || el.classList.contains('skip')) continue
            // Tailwind's screen-reader labels intentionally clip their text to a 1px box.
            const clippedLabel = el.classList.contains('sr-only') && rect.width === 1 && rect.height === 1
            if (rect.right > innerWidth + 1 || rect.left < -1 || (!clippedLabel && el.scrollWidth > el.clientWidth + 1)) {
              problems.push(el.outerHTML.slice(0, 90))
            }
            if (el instanceof HTMLImageElement && el.naturalWidth &&
              Math.abs(rect.width * el.naturalHeight / el.naturalWidth - rect.height) > 2) {
              problems.push(el.src)
            }
          }
          return problems
        })
        expect(issues, path + ' at ' + width).toEqual([])
        await expect(page.locator('.menu-trigger')).toBeVisible({ visible: width < 960 })
      }
    }
  })
}

test('showcase is absent in production', async ({ page, request }) => {
  await page.goto('/#design-system')
  await expect(page.locator('#design-system')).toHaveCount(0)
  expect((await request.get('/design-system')).status()).toBe(404)
  expect(await (await request.get('/sitemap.xml')).text()).not.toContain('design-system')
})

test.describe('without scripting', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 320, height: 800 } })
  test('mobile navigation and native project details stay available', async ({ page }) => {
    await page.goto('/')
    const link = page.getByRole('navigation', { name: 'Main' }).getByText('Work')
    await expect(link).toBeVisible()
    await link.click()
    await expect(page.locator("#work")).toBeInViewport()
    await page.getByRole("link", { name: "Explore all projects" }).click()
    await expect(page).toHaveURL('/projects')
    const project = page.locator('[data-project=atlas-workflow-automation]')
    await project.locator('summary').click()
    await expect(project.getByText('Implemented foundation')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  })
})
