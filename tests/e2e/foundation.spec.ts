import { labPages } from '../../src/content/lab'
import { expect, type Page } from '@playwright/test'
import { test, missingPaths } from './fixture'
import { readFile } from 'node:fs/promises'
import { caseStudies } from '../../src/content/caseStudies'
import { projects } from '../../src/content/projects'
import { employment, profile, toolkit } from '../../src/content/profile'
import { homeSEO, archiveSEO, origin, publicPaths } from '../../src/content/seo'

test('404 responses and keyboard recovery', async ({ page }) => {
  for (const path of missingPaths) {
    expect((await page.goto(path))?.status()).toBe(404)
    await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
  }
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Return home' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { name: profile.name })).toBeVisible()
})

test('public files and generated crawler endpoints', async ({ request }) => {
  for (const file of ['me-240.webp', 'me2.png', 'resume.pdf', 's-logo.svg', 'social-preview.jpg', 'studio-share.png', 'apple-touch-icon.png',
    'work/cocosmart.webp', 'work/job-board.png', 'work/revolve.webp']) {
    const response = await request.get('/' + file)
    expect(response.status(), file).toBe(200)
    expect((await response.body()).equals(await readFile('public/' + file)), file).toBe(true)
    if (file === 'resume.pdf') expect(response.headers()['content-type']).toContain('application/pdf')
  }
  const robots = await request.get('/robots.txt')
  expect(robots.status()).toBe(200)
  expect(await robots.text()).toContain('Sitemap: ' + origin + '/sitemap.xml')
  const sitemap = await request.get('/sitemap.xml')
  expect(sitemap.status()).toBe(200)
  const urls = Array.from((await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g), match => match[1])
  expect(urls).toEqual(publicPaths.map(path => origin + path))
})

test.describe('HTML without JavaScript', () => {
  test.use({ javaScriptEnabled: false })
  test('content and metadata are present on every direct route', async ({ page }) => {
    const records = [homeSEO, archiveSEO, ...caseStudies.map(s => s.meta), ...labPages.map(p => p.meta)]
    for (const [index, path] of publicPaths.entries()) {
      expect((await page.goto(path))?.status(), path).toBe(200)
      const seo = records[index]
      await expect(page).toHaveTitle(seo.title)
      // Next serializes the root URL as the bare origin.
      const canonical = path === '/' ? origin : origin + path
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', canonical)
      expect(new URL(canonical).href).toBe(origin + path)
      for (const [key, value] of Object.entries({
        description: seo.description, robots: 'index, follow',
        'og:title': seo.title, 'og:description': seo.description, 'og:url': canonical,
        'og:image': origin + '/studio-share.png', 'twitter:image': origin + '/studio-share.png',
        'twitter:card': 'summary_large_image', 'twitter:description': seo.description, 'twitter:title': seo.title,
      })) {
        const attr = key.startsWith('og:') ? 'property' : 'name'
        await expect(page.locator(`meta[${attr}="${key}"]`)).toHaveAttribute('content', value)
      }
      const ids = await page.locator('[id]').evaluateAll(elements => elements.map(e => e.id))
      expect(new Set(ids).size).toBe(ids.length)
      const main = page.locator('main')
      if (path === '/') {
        await expect(main).toContainText(profile.headline)
        for (const job of employment) await expect(main).toContainText(job.role)
        for (const skill of toolkit.flatMap(group => group.items)) await expect(main).toContainText(skill)
        await expect(main.getByText('Resume (PDF)')).toHaveAttribute('href', '/resume.pdf')
        const data = await page.locator('script[type="application/ld+json"]').innerText()
        expect(JSON.parse(data)).toMatchObject({ '@type': 'Person', name: profile.name })
        expect(data).not.toContain('alumniOf')
      } else if (path === '/projects') {
        for (const project of projects) {
          await expect(main).toContainText(project.does)
          await expect(main).toContainText(project.solution)
        }
      } else {
        if (path.startsWith('/lab')) {
          await expect(main.locator('h1')).toContainText(path === '/lab' ? 'Explore how' : labPages[index-2-caseStudies.length].name)
          await expect(main).toContainText(/fictional/i)
          continue
        }
        const study = caseStudies[index - 2]
        await expect(main).toContainText(study.summary)
        for (const section of study.sections) {
          const block = main.locator('#' + section.id)
          const texts = [section.label, ...section.text ?? [], ...section.facts?.flat() ?? [],
            ...section.groups?.flatMap(g => [g.heading, ...('text' in g ? [g.text] : g.items)]) ?? [],
            section.note ?? '']
          for (const text of texts.filter(Boolean)) await expect(block).toContainText(text)
        }
      }
    }
  })
})

async function checkLayout(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  expect(await page.evaluate(() => document.getAnimations().filter(a => a.playState === 'running').length)).toBe(0)
}

async function checkImage(page: Page, src: string) {
  const image = page.locator(`img[src="${src}"]`)
  await image.scrollIntoViewIfNeeded()
  await expect.poll(() => image.evaluate(el => el instanceof HTMLImageElement && el.naturalWidth > 0)).toBe(true)
}

test('normal motion, responsive reading and fresh navigation', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('[data-project]')).toHaveCount(6)
  for (const width of [320, 768, 1024]) {
    await page.setViewportSize({ width, height: 800 })
    // Resizing can queue an intersection reveal after the first idle frame.
    // Require two consecutive idle paints before checking the layout again.
    await expect.poll(() => page.evaluate(async () => {
      const frame = () => new Promise<number>(resolve =>
        requestAnimationFrame(() => resolve(document.getAnimations().length)))
      return [await frame(), await frame()]
    })).toEqual([0, 0])
    await checkLayout(page)
  }
  await page.getByRole('link', { name: 'Explore all projects' }).click()
  await page.locator('[data-study=job-board]').click()
  await expect(page.locator('#status')).toContainText('Backend active according to the project owner')
  await expect(page.locator('#status')).toContainText('Oracle Cloud Infrastructure')
  await page.getByRole('navigation', { name: 'Main' }).getByText('Work').click()
  await expect(page.locator('#work')).toBeInViewport()
  await page.getByRole('link', { name: 'Explore all projects' }).click()
  await expect(page).toHaveURL('/projects')
  await expect(page.getByRole('heading', { name: 'All projects' })).toBeInViewport()
  await expect(page.getByRole('button', { name: 'All', exact: true })).toHaveAttribute('aria-pressed', 'true')
})

for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  test.describe(`${viewport.width}px reduced motion`, () => {
    test.use({ viewport, reducedMotion: 'reduce' })

    test('home, filters, shareable URLs and keyboard details', async ({ page }) => {
      await page.goto('/#about')
      await expect(page.locator('#about')).toBeInViewport()
      await checkImage(page, '/me-240.webp')
      await checkLayout(page)
      for (const id of ['main', 'top', 'about', 'work', 'lab', 'toolkit', 'experience', 'contact']) {
        if (viewport.width < 960 && !['main', 'top', 'toolkit', 'experience', 'lab'].includes(id)) {
          await page.getByRole('button', { name: 'Open navigation' }).click()
        }
        const link = id === 'main' ? page.locator('a[href="#main"]') : page.locator(`nav a[href="/#${id}"]`)
        await link.focus()
        await page.keyboard.press('Enter')
        await expect(page).toHaveURL(new RegExp('#' + id + '$'))
        await expect(page.locator('#' + id)).toBeInViewport()
      }
      await page.getByRole('link', { name: 'Explore all projects' }).click()
      await expect(page.locator('[data-project]')).toHaveCount(13)
      for (const [label, key, count] of [
        ['Automation & AI', 'automation', 2], ['Web App', 'web', 8], ['Mobile App', 'mobile', 3], ['All', '', 13],
      ] as const) {
        const button = page.getByRole('button', { name: label, exact: true })
        await button.focus()
        await page.keyboard.press('Enter')
        await expect(page).toHaveURL('/projects' + (key ? '?category=' + key : ''))
        await expect(button).toHaveAttribute('aria-pressed', 'true')
        await expect(page.locator('[data-project]')).toHaveCount(count)
        await page.reload()
        await expect(button).toHaveAttribute('aria-pressed', 'true')
        await expect(page.locator('[data-project]')).toHaveCount(count)
      }
      await page.goto('/projects?category=invalid')
      await expect(page.locator('[data-project]')).toHaveCount(13)
      const revolve = page.locator('[data-project=revolve]')
      await revolve.locator('summary').focus()
      await page.keyboard.press('Enter')
      await checkImage(page, '/work/revolve.webp')
      await expect(revolve.getByText('My contribution')).toBeVisible()
      await expect(revolve.getByText('Source code')).toHaveAttribute('href', /github.com/)
      await checkLayout(page)
    })

    test('direct study links, anchors, screenshots and fallback return', async ({ page }) => {
      for (const study of caseStudies) {
        await page.goto('/projects/' + study.slug + '#engineering')
        await expect(page.locator('#engineering')).toBeInViewport()
        await expect(page.getByRole('heading', { name: study.title, exact: true })).toBeVisible()
        const nav = page.getByRole('navigation', { name: 'Case study' })
        for (const section of study.sections) {
          await nav.getByText(section.label, { exact: true }).click()
          await expect(page.locator('#' + section.id)).toBeInViewport()
          await expect(page).toHaveURL(new RegExp('#' + section.id + '$'))
          for (const shot of section.screenshots ?? []) await checkImage(page, shot.src)
        }
        await checkLayout(page)
        await expect(page.getByText('Back to all projects').first()).toHaveAttribute('href', '/projects')
      }
    })

    test('return from a featured study to the filtered homepage', async ({ page }) => {
      await page.goto('/#work')
      await page.getByRole('button', { name: 'Web App' }).click()
      await expect(page).toHaveURL('/?category=web')
      const link = page.locator('[data-study=carebridge]')
      await link.evaluate(el => el.scrollIntoView({ block: 'center' }))
      const before = await page.evaluate(() => scrollY)
      await link.click()
      await expect(page).toHaveURL('/projects/carebridge')
      await page.getByText('Back to home').first().click()
      await expect(page).toHaveURL('/?category=web')
      await expect(page.getByRole('button', { name: 'Web App' })).toHaveAttribute('aria-pressed', 'true')
      await expect(link).toBeFocused()
      const after = await page.evaluate(() => scrollY)
      console.log({ home: viewport.width, before, after })
      expect(Math.abs(after - before)).toBeLessThanOrEqual(2)
    })

    for (const action of ['explicit', 'Back']) {
      test(`filtered scroll restoration via ${action}`, async ({ page }) => {
        await page.goto('/projects')
        await page.getByRole('button', { name: 'Web App' }).click()
        await expect(page.locator('[data-project]')).toHaveCount(8)
        await page.locator('[data-project=revolve] summary').click()
        const link = page.locator('[data-study=cocosmart]')
        await link.evaluate(el => el.scrollIntoView({ block: 'center' }))
        const before = await page.evaluate(() => scrollY)
        expect(before).toBeGreaterThan(300)
        await link.click()
        await expect(page).toHaveURL('/projects/cocosmart')
        const back = page.getByText('Back to all projects').first()
        await expect(back).toHaveAttribute('href', '/projects?category=web')
        if (action === 'explicit') await back.click()
        else await page.goBack()
        await expect(page).toHaveURL('/projects?category=web')
        await expect(page.locator('[data-project]')).toHaveCount(8)
        await expect(page.locator('[data-project=revolve] details')).toHaveAttribute('open', '')
        await expect(link).toBeFocused()
        await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))))
        const after = await page.evaluate(() => scrollY)
        const delta = Math.abs(after - before)
        console.log({ width: viewport.width, action, before, after, delta })
        expect(delta).toBeLessThanOrEqual(2)
      })
    }
  })
}
