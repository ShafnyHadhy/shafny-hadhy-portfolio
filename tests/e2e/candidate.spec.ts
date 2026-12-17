import { readFile } from 'node:fs/promises'
import { expect } from '@playwright/test'
import { test } from './fixture'

const filename = 'Shafny_Hadhy_Resume.pdf'

for (const width of [390, 1440]) {
  test('résumé access and exact download at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 })
    await page.goto('/')
    await expect(page.locator('.theme-toggle')).toBeEnabled()
    if (width === 390) {
      await page.getByRole('button', { name: 'Open navigation' }).click()
    }
    const headerLink = page.getByRole('link', { name: 'Résumé', exact: true })
    await expect(headerLink).toBeInViewport()
    await expect(headerLink).toHaveAttribute('href', '/resume.pdf')
    await expect(headerLink).toHaveAttribute('target', '_blank')
    const response = await page.request.get('/resume.pdf')
    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toContain('application/pdf')
    expect(response.headers()['content-disposition']).toBe('inline; filename="' + filename + '"')
    const pdf = await response.body()
    expect(pdf.subarray(0, 5).toString()).toBe('%PDF-')
    expect(pdf.equals(await readFile('public/resume.pdf'))).toBe(true)

    if (width === 390) await page.keyboard.press('Escape')
    const contact = page.locator('#contact').getByRole('link', { name: 'Resume (PDF)', exact: true })
    await contact.focus()
    await expect(contact).toBeFocused()
    const pending = page.waitForEvent('download')
    await page.keyboard.press('Enter')
    const download = await pending
    expect(download.suggestedFilename()).toBe(filename)
    expect((await readFile(await download.path())).equals(pdf)).toBe(true)
  })
}

test('local fonts retain the approved families and avoid the full font payload', async ({ page }) => {
  const fonts = new Map<string, Promise<number>>()
  page.on('response', response => {
    if (response.request().resourceType() === 'font') {
      expect(new URL(response.url()).origin).toBe(new URL(page.url()).origin)
      fonts.set(response.url(), response.body().then(bytes => bytes.length))
    }
  })
  await page.goto('/lab/api-explorer')
  await page.evaluate(() => document.fonts.ready)
  expect(fonts.size).toBe(2)
  const sizes = await Promise.all(fonts.values())
  expect(sizes.reduce((total, size) => total + size, 0)).toBeLessThan(100_000)
  for (const family of ['sans', 'mono']) {
    const faces = await page.evaluate(async key => {
      const family = getComputedStyle(document.documentElement).getPropertyValue('--font-geist-' + key)
      return (await document.fonts.load('500 16px ' + family, 'Résumé →')).length
    }, family)
    expect(faces).toBeGreaterThan(0)
  }
})
