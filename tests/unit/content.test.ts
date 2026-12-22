import { labPages } from '../../src/content/lab'
import { existsSync } from 'node:fs'
import { expect, test } from 'vitest'
import { caseStudies } from '../../src/content/caseStudies'
import { filters, listUrl, readFilter } from '../../src/content/filters'
import { categories } from '../../src/content/models'
import { profile, employment, currentRole, education, toolkit } from '../../src/content/profile'
import { projects, featuredIds } from '../../src/content/projects'
import { homeSEO, archiveSEO, pageMetadata, origin, publicPaths, preview, person } from '../../src/content/seo'
import sitemap from '../../src/app/sitemap'
import robots from '../../src/app/robots'

test('project inventory and featured ordering', () => {
  expect(projects.map(p => p.id)).toEqual([11, 12, 13, 10, 1, 2, 3, 4, 5, 6, 7, 8, 9])
  expect(new Set(projects.map(p => p.slug)).size).toBe(13)
  expect(featuredIds).toEqual([10, 4, 1, 12, 13, 11])
  expect(featuredIds.map(id => projects.find(p => p.id === id)?.slug)).toEqual([
    'job-board', 'cocosmart', 'carebridge', 'solar-link-co-op', 'invoice-reader', 'atlas-workflow-automation',
  ])
  expect(categories.map(c => projects.filter(p => p.category === c.label).length)).toEqual([2, 8, 3])
  for (const project of projects) {
    expect(project.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    for (const field of [project.title, project.does, project.context, project.solution, ...project.tech]) {
      expect(field.trim()).not.toBe('')
    }
    expect(project.tech.length).toBeGreaterThan(0)
    expect(['implemented', 'in-development', 'interface']).toContain(project.implementation)
    expect(['unknown', 'owner-confirmed', 'verified']).toContain(project.deployment.state)
    for (const link of project.links) expect(new URL(link.href).protocol).toBe('https:')
    const contribution = project.contribution
    if ([1, 3, 4, 5, 6].includes(project.id)) {
      expect(contribution.kind).toBe('team')
      if (contribution.kind === 'team') {
        expect(contribution.responsibilities.length).toBeGreaterThan(0)
        for (const item of contribution.responsibilities) expect(item.trim()).not.toBe('')
      }
    } else expect(contribution.kind).toBe([2, 12].includes(project.id) ? 'team-only' : 'solo')
  }
})

test('owner-confirmed changes stay distinct from verification', () => {
  expect(projects.filter(p => p.deployment.state === 'owner-confirmed').map(p => p.id)).toEqual([10, 4])
  expect(projects.find(p => p.id === 11)?.implementation).toBe('in-development')
  expect(JSON.stringify(caseStudies)).not.toMatch(/currently paused|currently unavailable|Deployment planned/i)
  expect(JSON.stringify(caseStudies.find(s => s.projectId === 10))).toMatch(/CI\/CD.*Oracle Cloud Infrastructure/)
})

test('three studies resolve to the correct projects with complete sections', () => {
  expect(caseStudies.map(s => [s.slug, s.projectId])).toEqual([
    ['cocosmart', 4], ['job-board', 10], ['carebridge', 1],
  ])
  for (const study of caseStudies) {
    const project = projects.find(item => item.id === study.projectId)
    expect(project?.slug).toBe(study.slug)
    expect(project?.title).toBe(study.title)
    expect(study.sections.map(section => section.id)).toEqual([
      'overview', 'features', ...(project?.contribution.kind === 'team' ? ['contribution'] : []), 'engineering', 'status',
    ])
    for (const section of study.sections) {
      expect(section.label.trim()).not.toBe('')
      expect(section.groups?.length || section.text?.length || section.facts?.length).toBeTruthy()
    }
  }
})

test('assets exist and all images have descriptions', () => {
  const images = projects.flatMap(p => p.screenshot ? [p.screenshot] : [])
  expect(images.map(i => i.src)).toEqual(['/work/job-board.png', '/work/revolve.webp', '/work/cocosmart.webp'])
  const studyImages = caseStudies.flatMap(study => study.sections.flatMap(s => s.screenshots ?? []))
  expect(studyImages.map(i => i.src)).toEqual(['/work/cocosmart.webp', '/work/job-board.png'])
  for (const image of [...images, ...studyImages, profile.portrait, { src: preview.url, alt: preview.alt }]) {
    expect(image.alt.trim()).not.toBe('')
    expect(existsSync('public' + image.src)).toBe(true)
  }
  expect(existsSync('public' + profile.contact.resume)).toBe(true)
})

test('contact, education and professional facts agree', () => {
  expect(employment.map(job => job.role)).toEqual(['Associate Software Engineer', 'Software Engineer Intern'])
  expect(currentRole).toBe(employment.find(job => job.state === 'current')?.role)
  expect(education.state).toBe('ongoing')
  expect(education.institution).toBe('SLIIT')
  const skills = toolkit.flatMap(group => group.items)
  expect(skills).toHaveLength(21)
  expect(new Set(skills).size).toBe(21)
  expect(profile.availability.available).toBe(true)
  expect(profile.contact.email).toBe('shafnyhadhy@gmail.com')
  expect(person.name).toBe(profile.name)
  expect(person.jobTitle).toBe(currentRole)
  expect(person).not.toHaveProperty('alumniOf')
  expect(person.sameAs).toEqual(['https://www.linkedin.com/in/shafnyhadhy', 'https://github.com/ShafnyHadhy'])
})

test('metadata and crawlers cover only real page URLs', () => {
  expect(origin).toBe('https://www.shafnyhadhy.me')
  expect(publicPaths).toEqual(['/', '/projects', '/projects/cocosmart', '/projects/job-board', '/projects/carebridge', '/lab', '/lab/api-explorer', '/lab/caching-simulator', '/lab/pipeline-simulator'])
  expect(sitemap().map(item => item.url)).toEqual(publicPaths.map(path => origin + path))
  expect(robots().sitemap).toBe(origin + '/sitemap.xml')
  const records = [homeSEO, archiveSEO, ...caseStudies.map(s => s.meta), ...labPages.map(p => p.meta)]
  expect(new Set(records.map(record => record.title)).size).toBe(9)
  records.forEach((seo, index) => {
    expect(seo.title).toContain(profile.name)
    expect(seo.description.trim()).not.toBe('')
    const meta = pageMetadata(publicPaths[index], seo)
    expect(meta.alternates?.canonical).toBe(origin + publicPaths[index])
    expect(meta.openGraph?.title).toBe(seo.title)
    expect(meta.twitter?.description).toBe(seo.description)
  })
})

test('only recognized single category values filter the archive', () => {
  for (const filter of filters) expect(readFilter(new URL(listUrl(false, filter), origin).search)).toBe(filter)
  for (const value of ['?category=other', '?category=', '?category=web&category=mobile']) {
    expect(readFilter(value).key).toBe('all')
  }
})
