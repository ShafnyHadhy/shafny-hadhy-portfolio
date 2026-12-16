import { expect, test } from 'vitest'
import { projects, featuredIds } from '../../src/data/projects.js'
import { caseStudies } from '../../src/data/caseStudies.js'

test('legacy project references remain intact', () => {
  const ids = new Set(projects.map(project => project.id))
  expect(projects).toHaveLength(13)
  expect(ids.size).toBe(13)
  expect(featuredIds).toEqual([10, 4, 1, 12, 13, 11])
  expect(featuredIds.every(id => ids.has(id))).toBe(true)
  expect(caseStudies.map(({ slug, projectId }) => [slug, projectId])).toEqual([
    ['cocosmart', 4], ['job-board', 10], ['carebridge', 1],
  ])
})
