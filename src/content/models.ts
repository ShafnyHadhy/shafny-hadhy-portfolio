export type Technology =
  | 'Laravel' | 'React' | 'TypeScript' | 'Inertia.js' | 'PostgreSQL' | 'Docker'
  | 'React Native' | 'Expo' | 'Drizzle ORM' | 'MySQL' | 'Tailwind CSS' | 'Gemini API'
  | 'Node.js' | 'Express' | 'JavaScript' | 'Prisma' | 'Redis' | 'JWT' | 'MongoDB'
  | 'n8n' | 'Google Maps API' | 'Supabase Storage' | 'PHP' | 'HTML' | 'CSS'
  | 'Bootstrap' | 'Java' | 'JSP' | 'Servlets' | 'Blade' | 'Kotlin' | 'XML'
  | 'Android Studio' | 'RecyclerView' | 'WorkManager' | 'MPAndroidChart' | 'Figma'
  | 'Material Design' | 'Next.js' | 'Express.js' | 'REST APIs' | 'Git'
  | 'Postman' | 'Vercel' | 'Claude API' | 'OCR'

export type CapabilityGroup = { group: string; items: Technology[] }
export type SocialLink = { label: 'LinkedIn' | 'GitHub'; href: `https://${string}` }
export type Availability = { available: true; roles: string[] } | { available: false }
export interface Profile {
  name: string
  headline: string
  city: string
  country: string
  countryCode: string
  availability: Availability
  contact: { email: `${string}@${string}`; social: SocialLink[]; resume: `/${string}.pdf` }
  portrait: { src: `/${string}`; alt: string }
  bio: string[]
}
export interface Employment {
  when: string
  state: 'current' | 'past'
  role: string
  company: string
  where: string
  step?: string
  summary: string
  points: string[]
  tech: Technology[]
}
export interface Education {
  when: string
  state: 'ongoing' | 'completed'
  degree: string
  institution: string
  grade: string
  summary: string
}

export const categories = [
  { key: 'automation', label: 'Automation & AI' },
  { key: 'web', label: 'Web App' },
  { key: 'mobile', label: 'Mobile App' },
] as const
export type Category = typeof categories[number]['label']
export type Contribution =
  | { kind: 'solo' }
  | { kind: 'team'; responsibilities: [string, ...string[]] }
  | { kind: 'team-only' }
export type Implementation = 'in-development' | 'implemented' | 'interface'
export type Deployment =
  | { state: 'unknown' }
  | { state: 'owner-confirmed'; backend: 'active' }
  | { state: 'verified'; checkedOn: string }
export type ProjectLink = {
  frontendCheckedOn?: string
  kind: 'github' | 'site'
  href: `https://${string}`
  label: string
}
export interface Screenshot {
  src: `/work/${string}`
  alt: string
  width: number
  height: number
  caption: string
}
export interface Project {
  id: number
  slug: string
  title: string
  context: string
  popupContext?: string
  does: string
  category: Category
  eyebrow: string
  problem?: string
  solution: string
  tech: Technology[]
  implementation: Implementation
  deployment: Deployment
  links: ProjectLink[]
  contribution: Contribution
  screenshot?: Screenshot
  details?: { heading: string; items: string[] }[]
}

export type SEO = { title: string; description: string }
export type SectionGroup = { heading: string } & ({ text: string } | { items: string[] })
export interface StudySection {
  id: 'overview' | 'features' | 'contribution' | 'engineering' | 'challenges' | 'status'
  label: string
  text?: string[]
  facts?: [string, string][]
  groups?: SectionGroup[]
  note?: string
  screenshots?: Screenshot[]
}
export interface CaseStudy {
  source?: ProjectLink
  projectId: number
  slug: 'job-board' | 'cocosmart' | 'carebridge'
  title: string
  summary: string
  meta: SEO
  sections: StudySection[]
}
