import { expect, type Page } from '@playwright/test'
import { test } from './fixture'

const current = (page: Page) => page.locator('#destinations a[aria-current="location"]')

for (const width of [390, 1440]) {
  test('sticky navigation tracks fragments and ordinary scrolling at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 })
    await page.goto('/')
    await expect(page.locator('.theme-toggle')).toBeEnabled()
    await expect(current(page)).toHaveCount(0)
    await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'smooth')
    for (const id of ['work', 'lab', 'about', 'contact']) {
      if (width === 390 && id !== 'lab') await page.getByRole('button', { name: 'Open navigation' }).click()
      await page.locator('nav a[href="/#' + id + '"]').click()
      await expect(page).toHaveURL('/#' + id)
      await expect(current(page)).toHaveAttribute('href', id === 'lab' ? '/lab' : '/#' + id)
      await expect(page.locator('header')).toHaveAttribute('data-scrolled', 'true')
      await expect.poll(() => page.locator('#' + id + ' h2').evaluate(el => {
        const rect = el.getBoundingClientRect()
        const header = document.querySelector('header')?.getBoundingClientRect()
        return header?.top === 0 && rect.top >= header.bottom && rect.bottom < innerHeight
      })).toBe(true)
    }
    await page.locator('#lab').evaluate(el => el.scrollIntoView({ behavior: 'instant' }))
    await expect(current(page)).toHaveText('Lab')
    await page.getByRole('link', { name: 'Shafny Hadhy home' }).click()
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
    await expect(current(page)).toHaveCount(0)
    for (const path of ['/projects', '/projects/job-board#engineering']) {
      await page.goto(path)
      await expect(current(page)).toHaveText('Work')
      if (path.includes('#')) {
        await expect.poll(() => page.locator('#engineering h2').evaluate(el =>
          el.getBoundingClientRect().top >= (document.querySelector('header')?.getBoundingClientRect().bottom ?? 0)
          && el.getBoundingClientRect().top < innerHeight)).toBe(true)
      }
    }
  })
}

test('scroll reveals finish, do not shift layout or replay on return', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  const preview = page.locator('.flagship .preview')
  await expect(preview).not.toHaveAttribute('data-entered')
  await page.evaluate(() => {
    const preview = document.querySelector('.flagship .preview')
    if (!preview) throw new Error('Missing flagship')
    preview.addEventListener('animationstart', () => {
      preview.setAttribute('data-starts', String(Number(preview.getAttribute('data-starts')) + 1))
    })
    preview.scrollIntoView({ behavior: 'instant', block: 'center' })
  })
  const before = await preview.evaluate(el => [el.clientHeight, document.body.scrollHeight])
  await expect(preview).toHaveAttribute('data-starts', '1')
  await expect.poll(() => preview.evaluate(el => el.getAnimations().length)).toBe(0)
  expect(await preview.evaluate(el => [el.clientHeight, document.body.scrollHeight])).toEqual(before)
  await expect(preview).toHaveCSS('opacity', '1')
  for (const id of ['lab', 'experience', 'toolkit', 'about', 'contact']) {
    const heading = page.locator('#' + id + ' h2')
    await heading.evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }))
    await expect(heading).toHaveAttribute('data-entered', '')
  }
  await preview.evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }))
  await expect.poll(() => page.evaluate(() => document.getAnimations().length)).toBe(0)
  await expect(preview).toHaveAttribute('data-starts', '1')
})

test('visitor input interrupts the introductory flow without changing their selection', async ({ page }) => {
  await page.goto('/')
  await page.locator('.key.api').click()
  await page.getByRole('button', {name: 'Open System Explorer'}).click()
  const explorer = page.locator('.explorer')
  await expect(explorer).toHaveAttribute('data-entered', '')
  await expect.poll(() => explorer.evaluate(el => el.getAnimations({subtree: true}).some(animation =>
    animation instanceof CSSAnimation && animation.animationName === 'packet'))).toBe(true)
  await page.getByRole('button', { name: 'Data', exact: true }).press('Enter')
  await expect(explorer).toHaveAttribute('data-interacted', '')
  await expect(explorer.locator('#inspector')).toContainText('Redis')
  await expect.poll(() => explorer.evaluate(el => el.getAnimations({ subtree: true }).length)).toBe(0)
  await expect(page.getByText('Simulate request')).toBeEnabled()
  await expect(explorer.locator('[aria-pressed=true]')).toHaveText('Data')
})

test('reduced motion skips entrances and scrolling transitions', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('.theme-toggle')).toBeEnabled()
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto')
  for (const id of ['work', 'lab', 'about', 'contact']) {
    await page.locator('nav a[href="/#' + id + '"]').click()
    await expect(page.locator('#' + id + ' h2')).toBeInViewport()
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0)
  }
  await expect(page.locator('[data-entered]')).toHaveCount(0)
})
