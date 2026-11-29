import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { ROUTE_META } from './src/seo.js'

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/**
 * Social crawlers do not run JavaScript, so /projects gets its own HTML file: the built
 * index.html with that route's metadata. vercel.json serves it at /projects. The build fails if
 * any tag it expects is missing or duplicated, so it cannot silently go stale.
 */
const projectsHtml = () => ({
  name: 'projects-route-html',
  apply: 'build',
  enforce: 'post',
  generateBundle(_, bundle) {
    const { title, description, url } = ROUTE_META.projects
    let html = String(bundle['index.html'].source)

    const swap = (pattern, value) => {
      const found = html.match(new RegExp(pattern, 'g'))?.length ?? 0
      if (found !== 1) this.error(`projects.html: expected one match for ${pattern}, found ${found}`)
      html = html.replace(new RegExp(pattern), (_match, before, after) => before + escapeHtml(value) + after)
    }
    const meta = (key, value) => swap(`(<meta\\s+(?:name|property)="${key}"\\s+content=")[^"]*(")`, value)

    swap('(<title>)[^<]*(</title>)', title)
    swap('(<link\\s+rel="canonical"\\s+href=")[^"]*(")', url)
    meta('title', title)
    meta('description', description)
    meta('og:url', url)
    meta('og:title', title)
    meta('og:description', description)
    meta('twitter:title', title)
    meta('twitter:description', description)

    this.emitFile({ type: 'asset', fileName: 'projects.html', source: html })
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), projectsHtml()],
})
