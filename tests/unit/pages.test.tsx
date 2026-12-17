import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import Home from '../../src/app/page'
import NotFound from '../../src/app/not-found'

test('homepage identity is available without browser JavaScript', () => {
  const html = renderToStaticMarkup(<Home />)
  expect(html).toContain('Shafny Hadhy')
  expect(html).toContain('Software Engineer')
  expect(html).toContain('href="/resume.pdf"')
})

test('missing pages offer a return path', () => {
  const html = renderToStaticMarkup(<NotFound />)
  expect(html).toContain('Page not found')
  expect(html).toContain('href="/"')
})
