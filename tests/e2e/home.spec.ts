import { expect } from '@playwright/test'
import { test } from './fixture'

test('the engineering introduction has no portrait in either theme at every breakpoint', async ({ page }) => {
  await page.goto('/')
  const hero = page.locator('.hero')
  for (const mode of ['dark', 'light'] as const) {
    const toggle = page.getByRole('button', { name: 'Switch to ' + mode + ' mode' })
    await toggle.click()
    await expect(page.locator('html')).toHaveCSS('color-scheme', mode)
    await expect.poll(() => page.evaluate(() => localStorage.getItem('theme'))).toBe(mode)
    await page.reload()
    await expect(page.locator('html')).toHaveCSS('color-scheme', mode)
    for (const width of [320,390,520,768,1024,1440,1920]) {
      await page.setViewportSize({ width, height: 844 })
      await expect(hero.locator('picture, video, image, canvas')).toHaveCount(0)
      expect(await hero.locator('img').evaluateAll((images: HTMLImageElement[]) => images.map(img => {
        const source = new URL(img.currentSrc || img.src)
        return source.pathname === '/_next/image' ? source.searchParams.get('url') : source.pathname
      }))).toEqual(['/keys/a.webp','/keys/b.webp','/keys/c.webp'])
      await expect(hero.locator('h1')).toHaveAccessibleName('Shafny Hadhy')
      await expect(hero.getByRole('link', { name: 'View my work' })).toBeInViewport()
      await expect(hero.locator('.key')).toHaveCount(3)
      expect(await hero.evaluate(el => [el, ...el.querySelectorAll('*')].some(node =>
        getComputedStyle(node).backgroundImage.includes('url(')))).toBe(false)
      await expect(page.locator('#about img')).toHaveAttribute('src', '/me-240.webp')
    }
  }
})

test('layer selection works by keyboard, drawing and label', async ({ page }) => {
  await page.goto('/')
  await page.locator('.key.api').click()
  await page.getByRole('button', {name: 'Open System Explorer'}).click()
  await expect(page.locator('.stack-drawing')).toBeVisible()
  const layers = page.getByRole('group', { name: 'Engineering layers' })
  const inspector = page.locator('#inspector')
  await layers.getByText('Interface').focus()
  for (const [label, tool, evidence] of [
    ['Application', 'Node.js', 'job-board'], ['Data', 'Redis', 'job-board'],
    ['Infrastructure', 'Oracle Cloud Infrastructure', 'job-board'], ['Interface', 'React', 'cocosmart'],
  ]) {
    await page.keyboard.press('ArrowDown')
    const button = layers.getByText(label)
    await expect(button).toBeFocused()
    await expect(button).toHaveAttribute('aria-pressed', 'true')
    await expect(button).toHaveCSS('outline-width', '3px')
    await expect(inspector).toContainText(tool)
    await expect(inspector.locator('a')).toHaveAttribute('href', new RegExp('^/projects/' + evidence))
  }
  await page.locator('.slab').first().click({ position: {x: 120, y: 40} })
  await expect(inspector).toContainText('Docker')
  await layers.getByText('Data').click()
  await expect(inspector).toContainText('PostgreSQL')
})

test('one request traverses the stack and can be interrupted', async ({ page }) => {
  await page.goto('/')
  await page.locator('.key.api').click()
  await page.getByRole('button', {name: 'Open System Explorer'}).click()
  const run = page.getByRole('button', { name: 'Simulate request' })
  const inspector = page.locator('#inspector')
  await run.click()
  for (const label of ['1/5 · Interface', '2/5 · Application', '3/5 · Data', '4/5 · Application', '5/5 · Interface']) {
    await expect(inspector).toContainText(label)
    await expect(page.getByRole('button', { name: 'Infrastructure' })).toHaveAttribute('aria-pressed', 'false')
    await expect(page.locator('.connection > path[stroke-dasharray=".034 .043"]')).toHaveAttribute('stroke', 'var(--interactive)')
  }
  await expect(inspector).toContainText('Complete')
  await run.click()
  await page.getByRole('button', { name: 'Stop' }).click()
  await expect(inspector.locator('a')).toBeVisible()
})

test.describe('touch and reduced motion', () => {
  test.use({ hasTouch: true, viewport: { width: 320, height: 800 }, reducedMotion: 'reduce' })
  test('tap through the explorer and navigate to the active lab', async ({ page }) => {
    await page.goto('/')
    await page.locator('.key.ui').tap()
    await page.getByRole('button', {name: 'Open System Explorer'}).tap()
    for (const button of await page.locator('.layer-options button').all()) {
      expect(await button.evaluate(el => el.getBoundingClientRect().height)).toBeGreaterThanOrEqual(44)
    }
    await page.getByRole('button', { name: 'Infrastructure' }).tap()
    await expect(page.locator('#inspector')).toContainText('Docker')
    await page.getByText('Simulate request').tap()
    await expect(page.locator('#inspector')).toContainText('Interface → API → Data → API → Interface', { timeout: 800 })
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
    await page.keyboard.press('Escape')
    await page.getByRole('button', { name: 'Open navigation' }).tap()
    await page.getByRole('link', { name: 'Lab', exact: true }).tap()
    await expect(page).toHaveURL('/lab')
    await expect(page.locator('.lab-story')).toHaveCount(3)
    await page.goto('/#lab')
    await expect(page.locator('#lab')).toBeInViewport()
    await expect(page.locator('#lab h3')).toHaveText(['API Explorer', 'Redis Caching Simulator', 'CI/CD Pipeline Simulator'])
    await expect(page.locator('#lab article .label')).toHaveText(['Open', 'Open', 'Open'])
    await expect(page.locator('#lab a')).toHaveCount(4)
  })
})

test('featured hierarchy, real case study destinations and supporting details', async ({page}) => {
  await page.goto('/#work')
  const work = page.locator('#work')
  await expect(work.locator('article > h3, article > div > h3')).toHaveText([
    'Job Board SaaS Platform', 'CareBridge', 'CocoSmart', 'Atlas Workflow Automation', 'Invoice Reader', 'Solar Link Co-op',
  ])
  for (const slug of ['job-board', 'carebridge', 'cocosmart']) {
    await expect(work.locator(`[data-project="${slug}"] a[data-study]`)).toHaveAttribute('href', '/projects/' + slug)
  }
  await expect(work.getByText('In development', { exact: true })).toBeVisible()
  for (const item of await work.locator('.support-project').all()) {
    await item.locator('summary').press('Enter')
    await expect(item.getByText('Solution', { exact: true })).toBeVisible()
    await expect(item.locator('.prose')).toBeVisible()
  }
})
