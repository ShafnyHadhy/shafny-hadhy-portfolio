import type { MetadataRoute } from 'next'
import { origin, publicPaths } from '../content/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.map(path => ({
    url: new URL(path, origin).href,
    changeFrequency: 'monthly',
    priority: path === '/' ? 1 : path === '/projects' ? 0.8 : 0.7,
  }))
}
