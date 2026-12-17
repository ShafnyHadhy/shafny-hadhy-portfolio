import { expect, type Page } from '@playwright/test'
import { test, missingPaths } from './fixture'
import { origin, publicPaths } from '../../src/content/seo'

test('release headers, touch icon, article identity and 404 metadata', async ({ page }) => {
  for (const path of [...publicPaths, missingPaths[0]]) {
    const response = await page.goto(path)
    const headers = response?.headers()
    expect(headers?.['x-content-type-options']).toBe('nosniff')
    expect(headers?.['content-security-policy']).toContain("frame-ancestors 'self'")
    expect(headers?.['x-powered-by']).toBeUndefined()
    expect(headers?.['x-robots-tag']).toBeUndefined()
    await expect(page.locator('link[rel=apple-touch-icon]')).toHaveAttribute('href', '/apple-touch-icon.png')
    if (path === missingPaths[0]) {
      await expect(page).toHaveTitle(/Page not found/)
      await expect(page.locator('meta[name=robots]').first()).toHaveAttribute('content', /noindex/)
    } else if (path.startsWith('/projects/')) {
      const data = await page.locator('script[type="application/ld+json"]').innerText()
      expect(JSON.parse(data)).toMatchObject({
        '@type': 'TechArticle', url: origin + path, headline: await page.locator('h1').innerText(),
      })
    }
  }
})

async function tabTo(page: Page, name: string) {
  const target = page.getByRole('button', { name, exact: true })
  for (let i = 0; i < 25; i++) {
    await page.keyboard.press('Tab')
    if (await target.evaluate(el => el === document.activeElement)) break
  }
  await expect(target).toBeFocused()
  await expect(target).toHaveCSS('outline-style', 'solid')
  await page.keyboard.press('Enter')
}

test('both experiments can run from the skip link with only the keyboard', async ({ page }) => {
  for (const experiment of ['api-explorer', 'caching-simulator']) {
    await page.goto('/lab/' + experiment)
    await expect(page.locator('.theme-toggle')).toBeEnabled()
    await page.keyboard.press('Tab')
    await page.keyboard.press('Enter')
    await expect(page.locator('main')).toBeFocused()
    await tabTo(page, 'Send request')
    const result = page.locator('.output [role=status]').first()
    await expect(result).toContainText(experiment === 'api-explorer' ? '200' : 'Miss')
    if (experiment === 'caching-simulator') {
      await page.keyboard.press('Enter')
      await expect(result).toContainText('Hit')
      await tabTo(page, 'Advance time')
      await expect(result).toContainText('Expired')
    } else {
      await expect(page.getByRole('region', { name: 'Response JSON' })).toBeVisible()
      await page.keyboard.press('Tab')
      await expect(page.getByRole('button', { name: 'Copy JSON' })).toBeFocused()
    }
  }
})
