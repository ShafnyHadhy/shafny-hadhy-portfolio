import { expect, type Locator } from '@playwright/test'
import { test } from './fixture'
import { areas } from '../../src/content/home'

test('single semantic headline, independent masks and navigation marker', async ({page}) => {
  await page.goto('/')
  const heading = page.locator('h1')
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
  await expect(heading).toHaveAccessibleName(/Shafny Hadhy\s*\/\s*Software Engineer\s+Building software\.\s*Connecting systems\./i)
  await expect(heading.locator('.line-mask')).toHaveText(['Building software.', 'Connecting systems.'])
  await expect(heading.locator('.line-mask > span').first()).toHaveCSS('animation-name', 'lift-line')
  await expect(page.locator('.identity .word-mask')).toHaveCount(4)
  const nav = page.locator('#destinations')
  for (const id of ['work', 'lab']) {
    await page.locator('nav a[href="/#' + id + '"]').click()
    await expect(nav.locator('[aria-current]')).toHaveAttribute('href', id === 'lab' ? '/lab' : '/#' + id)
    await expect.poll(() => nav.evaluate(el => {
      const marker = getComputedStyle(el, '::after')
      const link = el.querySelector<HTMLElement>('[aria-current]')
      const matrix = new DOMMatrixReadOnly(marker.transform)
      return link && Math.abs(link.offsetLeft - matrix.e) < 1 && Math.abs(link.offsetWidth - matrix.a) < 1
    })).toBe(true)
  }
})

test('ambient pulses stop on pause, reduced motion and viewport exit', async ({page}) => {
  await page.goto('/')
  const drawing = page.locator('.drawing')
  await expect(drawing).toHaveAttribute('data-ambient', '')
  await expect(drawing).toHaveAttribute('data-pulsing', '', {timeout: 10500})
  await expect(drawing.locator('.connection .packet')).toHaveCount(2)
  await expect(drawing.locator('.connection').last().locator('.packet')).toHaveCount(0)
  await page.getByRole('button', {name:'Pause ambient pulses'}).click()
  await expect(drawing).not.toHaveAttribute('data-pulsing')
  await expect(drawing).not.toHaveAttribute('data-ambient')
  await page.getByRole('button', {name:'Resume ambient pulses'}).press('Enter')
  await expect(drawing).toHaveAttribute('data-ambient', '')
  await page.evaluate(() => scrollTo({top:document.body.scrollHeight,behavior:'instant'}))
  await expect(drawing).not.toHaveAttribute('data-ambient')
  await page.evaluate(() => scrollTo({top:0,behavior:'instant'}))
  await expect(drawing).toHaveAttribute('data-ambient', '')
  await page.emulateMedia({reducedMotion:'reduce'})
  await expect(drawing).not.toHaveAttribute('data-ambient')
  await expect(page.locator('.pulse-control')).toBeHidden()
  await expect(page.locator('h1 .line-mask > span').first()).toHaveCSS('animation-name', 'none')
  await expect(page.locator('.preview img').first()).toHaveCSS('translate', 'none')
})

async function progress(element: Locator, offset: number) {
  await element.evaluate((el, value) => scrollBy({top:el.getBoundingClientRect().top - value,behavior:'instant'}),offset)
  await expect.poll(() => element.evaluate(el => el.style.getPropertyValue('--travel'))).not.toBe('')
  await element.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))))
  return element.evaluate(el => Number(el.style.getPropertyValue('--travel')))
}

test('project depth, features and career rail respond to scroll in both directions', async ({page}) => {
  await page.goto('/')
  for (const selector of ['.flagship','.companion:has(img)','#experience']) {
    const story = page.locator(selector)
    const target = selector === '#experience' ? story.locator('.career') : story.locator('img')
    const sample = () => target.evaluate(el => el instanceof HTMLImageElement ? getComputedStyle(el).translate
      : getComputedStyle(el,'::after').transform)
    const first = await progress(story, 460)
    const start = await sample()
    const phase = await story.getAttribute('data-phase')
    const next = await progress(story,-120)
    expect(next).toBeGreaterThan(first)
    expect(await sample()).not.toEqual(start)
    expect(await story.getAttribute('data-phase')).not.toBe(phase)
    expect(await progress(story,460)).toBeCloseTo(first,2)
  }
  await expect(page.locator('.feature-index li')).toHaveText(['REST API','PostgreSQL search','Redis cache','OCI delivery'])
})

for (const width of [320,1440]) {
  test.describe('toolkit ' + width, () => {
    test.use({viewport:{width,height:844},hasTouch:width===320})
    test('all groups disclose practical use and evidence', async ({page}) => {
      await page.goto('/#toolkit')
      await expect(page.locator('.capability')).toHaveCount(6)
      for (const [index, entry] of areas.entries()) {
        const panel = page.locator('.capability').nth(index)
        const summary = panel.locator('summary')
        if (width === 320) await summary.tap()
        else await summary.press('Enter')
        await expect(panel).toHaveAttribute('open','')
        await expect(panel.getByText(entry.use)).toBeVisible()
        await expect(panel.locator('a')).toHaveAttribute('href',entry.href)
        if (width !== 320) {
          await page.keyboard.press('Tab')
          await expect(panel.locator('a')).toBeFocused()
        }
        if (width === 320) await summary.tap()
        else await summary.press('Space')
        await expect(panel).not.toHaveAttribute('open')
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
      }
    })
  })
}

test('filter transition preserves button focus and native details can close', async ({page}) => {
  await page.goto('/#work')
  const button = page.getByRole('button',{name:'Automation & AI'})
  await button.press('Enter')
  await expect(button).toBeFocused()
  await expect(page.locator('.work-list article')).toHaveCount(2)
  await expect(page).toHaveURL('/?category=automation')
  const detail = page.locator('.support-project details').first()
  await detail.locator('summary').press('Enter')
  await expect(detail).toHaveAttribute('open','')
  await expect(detail.locator('.prose')).toBeVisible()
  await detail.locator('summary').press('Space')
  await expect(detail).not.toHaveAttribute('open')
  await expect(detail.locator('summary')).toBeFocused()
  await page.goBack()
  await expect(page.locator('.work-list article')).toHaveCount(6)
})
