import { expect } from '@playwright/test'
import { test } from './fixture'

test('wide hero stays aligned and stops growing with the shared container', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  let baseline
  for (const width of [1366, 1440, 1920, 2560, 3440, 3840]) {
    await page.setViewportSize({ width, height: Math.round(width * 9 / 16) })
    const { edges, sizes, overflow } = await page.evaluate(() => {
      const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect()
      const edges = ['header .wrap', '.mechanical', '.mechanical .foot', '.capabilities', '#work > .wrap']
        .map(selector => [box(selector).left, box(selector).right])
      const sizes = ['.mechanical', '.mechanical h1', '.key.ship', '.call', '.intro', '.foot']
        .map(selector => [box(selector).width, box(selector).height])
      return { edges, sizes, overflow: document.documentElement.scrollWidth - innerWidth }
    })
    for (const edge of edges) expect(edge).toEqual(edges[0])
    expect(overflow).toBe(0)
    if (width === 1440) baseline = sizes
    if (width > 1440) expect(sizes).toEqual(baseline)
  }
})

test('all six architecture outcomes, replay and keyboard return', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('.theme-toggle')).toBeEnabled()
  const dialog = page.getByRole('dialog')
  for (const [key, first, second, next, href] of [
    ['api', '1 read', 'Cached jobs', 'Repeat search', '/lab/caching-simulator'],
    ['ship', 'Released', 'Blocked', 'Newer commit', '/lab/pipeline-simulator'],
    ['ui', '2 jobs', '0 jobs', 'No matches', '/projects/job-board'],
  ]) {
    const button = page.locator('.key.' + key)
    await button.press('Enter')
    await expect(dialog.getByRole('button', { name: 'Close simulation' })).toBeFocused()
    await expect(dialog.locator('.diagram')).toContainText(first)
    await expect(dialog.getByRole('link')).toHaveAttribute('href', href)
    await dialog.getByRole('button', { name: next }).press('Space')
    await expect(dialog.locator('.diagram')).toContainText(second)
    await dialog.getByRole('button', { name: 'Run again' }).press('Enter')
    await expect(dialog.locator('.diagram')).toContainText(second)
    const outcome = dialog.getByRole('status')
    await expect(outcome).toHaveAttribute('aria-atomic','true')
    if (key === 'api') {
      await expect(dialog.locator('.node b')).toHaveText(['Express API','Redis','Express API','Response'])
      await expect(outcome).toContainText('PostgreSQL skipped')
    } else if (key === 'ship') {
      await expect(dialog.locator('.node span')).toHaveText(['Passed','Blocked','Not run','Not run'])
      await expect(outcome).toContainText('previous release stays live')
    } else await expect(outcome).toContainText('succeeded with an empty list')
    expect(await dialog.evaluate(el => el.getAnimations({subtree:true}).length)).toBe(0)
    await page.keyboard.press('Escape')
    await expect(dialog).toHaveCount(0)
    await expect(button).toBeFocused()
  }
})

test('Enter shortcut is scoped and respects normal input', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.theme-toggle')).toBeEnabled()
  const dialog = page.getByRole('dialog')
  for (const option of ['shiftKey','ctrlKey','altKey','metaKey','repeat','isComposing']) {
    await page.evaluate(prop => document.body.dispatchEvent(new KeyboardEvent('keydown',
      { key:'Enter', bubbles:true, [prop]:true })), option)
    await expect(dialog).toHaveCount(0)
  }
  await page.evaluate(() => {
    document.body.contentEditable = 'true'
    document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))
    document.body.removeAttribute('contenteditable')
  })
  await expect(dialog).toHaveCount(0)
  await page.keyboard.press('Enter')
  await expect(dialog).toContainText('Can this commit ship?')
  await page.keyboard.press('Escape')
  await expect(page.locator('.key.ship')).toBeFocused()
  await page.locator('.theme-toggle').press('Enter')
  await expect(dialog).toHaveCount(0)
  await page.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
    scrollTo({ top: document.body.scrollHeight, behavior:'instant' })
  })
  await page.keyboard.press('Enter')
  await expect(dialog).toHaveCount(0)
})

test('rapid changes cancel earlier results and closing clears pending steps', async ({page}) => {
  await page.goto('/')
  await page.locator('.legend [data-demo=api]').click()
  const dialog = page.getByRole('dialog')
  await dialog.getByText('Repeat search').click()
  await dialog.locator('.tabs').getByText('Deployment').click()
  await dialog.getByText('Newer commit').click()
  await expect(dialog.getByRole('status')).toContainText('previous release stays live')
  await dialog.getByText('Run again').click()
  await dialog.locator('.cross').click()
  await expect(page.locator('.legend [data-demo=api]')).toBeFocused()
  await expect(page.locator('.diagram')).toHaveCount(0)
  await page.locator('.key.ui').click()
  await expect(dialog.getByRole('status')).toContainText('Two sample listings')
  await expect(dialog.locator('.node span')).toHaveText(['Backend','GET jobs','2 jobs','List'])
  // Reopen in the same task, before the browser can deliver the prior close event.
  await page.evaluate(() => {
    document.querySelector<HTMLButtonElement>('dialog .cross')?.click()
    document.querySelector<HTMLButtonElement>('.key.ship')?.click()
  })
  await expect(dialog.getByRole('status')).toContainText('simulated release reaches Oracle Cloud')
  await page.keyboard.press('Escape')
  await expect(page.locator('.key.ship')).toBeFocused()
})

test('small viewport, fallback lettering and keyboard-sized targets', async ({page}) => {
  await page.route('**/keys/name.woff', route => route.fulfill({status:200,body:''}))
  await page.setViewportSize({width:320,height:500})
  await page.goto('/')
  await page.evaluate(()=>document.fonts.ready)
  await expect(page.locator('h1')).toHaveAccessibleName('Shafny Hadhy')
  expect(await page.locator('h1 text').evaluateAll(letters => letters.every(letter => {
    const r = letter.getBoundingClientRect()
    return r.width>0 && r.left>=0 && r.right<=innerWidth+1
  }))).toBe(true)
  for (const key of await page.locator('.key').all()) {
    const box = await key.boundingBox()
    expect(box?.width).toBeGreaterThanOrEqual(44)
    expect(box?.height).toBeGreaterThanOrEqual(44)
    await key.click()
    const dialog = page.getByRole('dialog')
    await expect(dialog.locator('.diagram')).toBeVisible()
    expect(await dialog.evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true)
    await page.keyboard.press('Escape')
  }
})
