import { expect, test } from '@playwright/test'
import { gzipSync } from 'node:zlib'

for (const width of [1440, 390]) {
  test('measure homepage ' + width, async ({page}) => {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 })
    await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'no-preference' })
    const assets = new Map<string, Promise<Buffer>>()
    page.on('response', response => {
      if (/\.(js|css)(\?|$)/.test(response.url()) && response.status() === 200) {
        assets.set(response.url(), response.body())
      }
    })
    await page.addInitScript(() => {
      const shifts: { time: number; value: number; sources: string[] }[] = []
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          if ('hadRecentInput' in entry && !entry.hadRecentInput && 'value' in entry && typeof entry.value === 'number') {
            const sources: string[] = []
            if ('sources' in entry && Array.isArray(entry.sources)) {
              for (const source of entry.sources) {
                if (source.node instanceof Element) sources.push(source.node.outerHTML.slice(0, 60))
              }
            }
            shifts.push({ time: entry.startTime, value: entry.value, sources })
          }
        }
      }).observe({ type: 'layout-shift', buffered: true })
      Object.assign(window, { shifts })
    })
    await page.goto('/')
    await expect(page.locator('.theme-toggle')).toBeEnabled()
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(3100)
    const metrics = await page.evaluate(async () => {
      const root = document.documentElement
      const startHeight = root.scrollHeight
      const start = performance.now()
      let frames = 0
      await new Promise<void>(resolve => {
        function tick(now: number) {
          frames++
          const ratio = Math.min(1, (now - start) / 10000)
          scrollTo({ top: ratio * (startHeight - innerHeight), behavior: 'instant' })
          if (ratio < 1) requestAnimationFrame(tick)
          else resolve()
        }
        requestAnimationFrame(tick)
      })
      await new Promise(resolve => setTimeout(resolve, 1300))
      return { startHeight, endHeight: root.scrollHeight, frames, scrollStart: start,
        shifts: Reflect.get(window, 'shifts'), paints: performance.getEntriesByType('paint').map(e => [e.name,e.startTime]) }
    })
    console.log(JSON.stringify({ width, ...metrics }))
    for (const type of ['js', 'css']) {
      const files = await Promise.all(Array.from(assets).filter(([url]) => url.split('?')[0].endsWith('.' + type)).map(([, file]) => file))
      expect(files.length).toBeGreaterThan(0)
      console.log({ width, type, files: files.length, bytes: files.reduce((n,b) => n + b.length,0),
        gzip: files.reduce((n,b) => n + gzipSync(b).length,0) })
    }
  })
}
