import { expect, test, vi } from 'vitest'
import config from '../../next.config'
import { homeSEO, origin, pageMetadata } from '../../src/content/seo'

test('preview indexing protection includes the résumé and preserves production canonicals', async () => {
  try {
    vi.stubEnv('VERCEL_ENV', 'preview')
    const preview = pageMetadata('/', homeSEO)
    expect(preview.robots).toEqual({ index: false, follow: false })
    expect(preview.alternates?.canonical).toBe(origin + '/')
    const rules = await config.headers?.()
    expect(rules?.find(rule => rule.source === '/:path*')?.headers).toContainEqual({
      key: 'X-Robots-Tag', value: 'noindex, nofollow',
    })
    expect(rules?.find(rule => rule.source === '/resume.pdf')?.headers).toContainEqual({
      key: 'Content-Disposition', value: 'inline; filename="Shafny_Hadhy_Resume.pdf"',
    })

    vi.stubEnv('VERCEL_ENV', 'production')
    expect(pageMetadata('/', homeSEO).robots).toEqual({ index: true, follow: true })
    const production = await config.headers?.()
    expect(production?.flatMap(rule => rule.headers).some(header => header.key === 'X-Robots-Tag')).toBe(false)
  } finally {
    vi.unstubAllEnvs()
  }
})
