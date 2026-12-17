import { expect, test } from 'vitest'
import { areas, homeOrder, capabilities } from '../../src/content/home'
import { layers, lifecycle } from '../../src/content/explorer'
import { featuredIds } from '../../src/content/projects'
import { toolkit } from '../../src/content/profile'
import { caseStudies } from '../../src/content/caseStudies'

test('presentation reorders only the original six and preserves every skill', () => {
  expect(homeOrder).toEqual([10, 1, 4, 11, 13, 12])
  expect([...homeOrder].sort()).toEqual([...featuredIds].sort())
  expect(areas).toHaveLength(6)
  expect(areas.flatMap(group => group.items).sort()).toEqual(toolkit.flatMap(group => group.items).sort())
})

test('evidence reaches documented sections and deployment stays out of the request', () => {
  const valid = new Set(['#experience', ...caseStudies.flatMap(item =>
    item.sections.map(section => '/projects/' + item.slug + '#' + section.id))])
  for (const href of [...layers.map(layer => layer.href), ...areas.map(area => area.href),
    ...capabilities.map(entry => entry[2])]) expect(valid.has(href), href).toBe(true)
  expect(lifecycle.map(step => layers[step.layer].name)).toEqual([
    'Interface', 'Application', 'Data', 'Application', 'Interface',
  ])
})
