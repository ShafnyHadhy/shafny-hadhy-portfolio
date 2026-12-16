import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'

test('homepage and 404 recovery', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => {
    if (message.type() !== 'error') return
    if (message.location().url === 'http://127.0.0.1:3210/projects/missing'
      && message.text().includes('404')) return
    errors.push(message.text())
  })
  const home = page.getByRole('heading', { name: 'Shafny Hadhy' })
  expect((await page.goto('/'))?.status()).toBe(200)
  await expect(home).toBeVisible()
  await expect(page.getByRole('link', { name: 'Resume (PDF)' })).toHaveAttribute('href', '/resume.pdf')
  expect((await page.goto('/projects/missing'))?.status()).toBe(404)
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Return home' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(home).toBeVisible()
  expect(errors).toEqual([])
})

test('public files are served unchanged', async ({ request }) => {
  const files = [
    'me-240.webp', 'me2.png', 'resume.pdf', 'robots.txt', 's-logo.svg',
    'sitemap.xml', 'social-preview.jpg', 'work/cocosmart.webp',
    'work/job-board.png', 'work/revolve.webp',
  ]
  for (const file of files) {
    const path = 'public/' + file
    const response = await request.get('/' + file)
    expect(response.status(), path).toBe(200)
    expect((await response.body()).equals(await readFile(path)), path).toBe(true)
  }
})
