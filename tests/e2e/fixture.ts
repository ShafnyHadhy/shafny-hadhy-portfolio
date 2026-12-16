import { test as base, expect } from '@playwright/test'

export const test = base.extend<{ consoleCheck: void }>({
  consoleCheck: [async ({ page }, use) => {
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => {
      if (message.type() !== 'error') return
      const expected404 = missingPaths.some(path =>
        message.location().url === new URL(path, page.url()).href && message.text().includes('404'))
      if (!expected404) errors.push(message.text())
    })
    await use()
    expect(errors).toEqual([])
  }, { auto: true }],
})

export const missingPaths = ['/missing', '/projects/revolve', '/projects/missing']
