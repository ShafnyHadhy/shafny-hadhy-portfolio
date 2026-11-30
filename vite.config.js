import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import { PAGES } from './src/seo.js'

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/**
 * Social crawlers do not run JavaScript, so every page in PAGES other than home gets its own HTML
 * file: the built index.html with that page's metadata, served at its path by vercel.json. The
 * build fails if a tag or a rewrite it expects is missing, so it cannot silently go stale.
 */
const routeHtml = () => ({
  name: 'route-html',
  apply: 'build',
  enforce: 'post',
  generateBundle(_, bundle) {
    const { rewrites } = JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url), 'utf8'))
    const source = String(bundle['index.html'].source)

    for (const [path, page] of Object.entries(PAGES)) {
      if (path === '/') continue
      const fileName = `${path.slice(1)}.html`
      if (!rewrites.some((r) => r.source === path && r.destination === `/${fileName}`)) {
        this.error(`vercel.json needs a rewrite from ${path} to /${fileName}`)
      }
      this.emitFile({ type: 'asset', fileName, source: pageHtml.call(this, source, page) })
    }
  },
})

function pageHtml(source, { title, description, url }) {
  let html = source

  const swap = (pattern, value) => {
    const found = html.match(new RegExp(pattern, 'g'))?.length ?? 0
    if (found !== 1) this.error(`${url}: expected one match for ${pattern}, found ${found}`)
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

  return html
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), routeHtml()],
})
