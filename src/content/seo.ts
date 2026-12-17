import { labPages } from './lab'
import type { Metadata } from 'next'
import { caseStudies } from './caseStudies'
import type { SEO } from './models'
import { currentRole, location, profile, toolkit } from './profile'

export const origin = 'https://www.shafnyhadhy.me'
export const preview = {
  url: '/studio-share.png',
  type: 'image/png',
  width: 1200,
  height: 630,
  alt: `${profile.name} — ${profile.headline}. Building software. Connecting systems.`,
}
export const homeSEO: SEO = {
  title: `${profile.name} | ${profile.headline}`,
  description: `${profile.name} is an ${currentRole} in ${location}, building full-stack web apps with React, Next.js, Laravel, Node.js, and MySQL.`,
}
export const archiveSEO: SEO = {
  title: `Projects | ${profile.name}`,
  description: `Projects built by ${profile.name} across React, Next.js, Laravel, Node.js, PostgreSQL, MySQL, and mobile development.`,
}
export const studyPath = (slug: string) => `/projects/${slug}`
export const publicPaths = ['/', '/projects', ...caseStudies.map(({ slug }) => studyPath(slug)), ...labPages.map(item => item.path)]

export function pageMetadata(path: string, seo: SEO): Metadata {
  const url = new URL(path, origin).href
  return {
    ...seo,
    alternates: { canonical: url },
    robots: process.env.VERCEL_ENV === 'preview' ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      ...seo, url, type: 'website', locale: 'en_US', siteName: profile.name, images: [preview],
    },
    twitter: { ...seo, card: 'summary_large_image', images: [preview] },
  }
}

export const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: origin,
  jobTitle: currentRole,
  address: { '@type': 'PostalAddress', addressLocality: profile.city, addressCountry: profile.countryCode },
  sameAs: profile.contact.social.map(link => link.href),
  knowsAbout: ['Software Engineering', 'Full-Stack Development', ...toolkit.flatMap(group => group.items)],
}
