import type { CapabilityGroup, Technology } from './models'
import { toolkit } from './profile'

export const homeOrder = [10, 1, 4, 11, 13, 12]

export const introduction = {
  headline: ['Building software', 'Connecting systems'],
  summary: ['I build full-stack applications,', 'backend services and automated workflows', '— from the first request', 'to production deployment.'],
}

export const capabilities = [
  ['Backend engineering', 'Job Board REST API', '/projects/job-board#engineering'],
  ['Full-stack development', 'CocoSmart marketplace', '/projects/cocosmart#contribution'],
  ['Intelligent automation', 'Receipt processing', '#experience'],
  ['Cloud & delivery', 'Job Board deployments', '/projects/job-board#status'],
] as const

export const highlights = {
  'job-board': {
    title: 'Job Board SaaS Platform', role: 'Solo development',
    summary: 'I built a REST API that lets employers publish openings and job seekers search and apply. JWT authentication and role checks keep their permissions separate.',
    evidence: 'PostgreSQL full-text search finds relevant openings. Redis caches repeated searches and clears stale results after writes.',
    delivery: 'Docker packaging, CI/CD and automated deployments to Oracle Cloud Infrastructure (OCI).',
  },
  carebridge: {
    title: 'CareBridge', role: 'Team project · Microservices',
    summary: 'Our team split healthcare workflows into services behind an API gateway. I built telemedicine and most of the appointment service.',
    evidence: 'A teammate also contributed to the appointment controller.',
  },
  cocosmart: {
    title: 'CocoSmart', role: 'Team lead · Full-stack',
    summary: 'I led a five-person team building a plantation management app. I coordinated integration, reviewed pull requests and built marketplace features and the finance module.',
    evidence: 'I set up initial authentication. A teammate wrote or extended most of the current implementation.',
  },
}

export const experiments = [
  ['API Explorer', 'Follow a sample API request from its inputs to a structured response.'],
  ['Redis Caching Simulator', 'Compare a cache hit with a miss and see when cached data expires.'],
]

export const research = {
  topic: 'An Uncertainty-Aware, Multilingual and Multimodal Civic Issue Reporting and Triage System for Local Authorities in Sri Lanka',
  focus: 'Evidence Reliability-Aware Civic Issue Prioritization Under Uncertainty',
}

export const workExamples = {
  current: [
    ['Student document processing', 'I maintain OCR features that extract student portal data from documents using Claude and Mistral APIs.'],
    ['Access to application data', 'I connect React and Next.js interfaces to Laravel and Node.js APIs, working with role-based access and MySQL records.'],
  ],
  past: [
    ['Receipt entry', 'I built a Gemini API workflow that converts receipt images into structured transactions for finance and POS applications.'],
    ['Transaction synchronization', 'I automated transaction updates from bank notification emails using n8n workflows.'],
  ],
}

function skills(group: string) {
  const entry = toolkit.find(item => item.group === group)
  if (!entry) throw new Error('Missing capability group ' + group)
  return entry.items
}
const delivery: Technology[] = ['Docker', 'Vercel']
export const areas: (CapabilityGroup & { use: string; example: string; href: string })[] = [
  { group: 'Interface development', items: skills('Frontend'), use: 'Connect responsive screens to application data and APIs.', example: 'Portal interfaces', href: '#experience' },
  { group: 'Backend & APIs', items: skills('Backend'), use: 'Separate appointment booking from telemedicine and connect the services over REST.', example: 'CareBridge services', href: '/projects/carebridge#contribution' },
  { group: 'Data & persistence', items: skills('Database'), use: 'Index job listings for full-text search and enforce one application per person per opening.', example: 'Job Board search', href: '/projects/job-board#engineering' },
  { group: 'Automation & integrations', items: skills('Automation & AI Integration'), use: 'Extract structured fields from receipts and documents for data entry.', example: 'Document processing', href: '#experience' },
  { group: 'Infrastructure & delivery', items: delivery, use: 'Package the API with Docker and automate deployments to Oracle Cloud Infrastructure.', example: 'Job Board delivery', href: '/projects/job-board#status' },
  { group: 'Engineering tools', items: skills('Tools').filter(tool => !delivery.includes(tool)), use: 'Review pull requests, resolve merge conflicts and integrate work across modules.', example: 'Team integration', href: '/projects/cocosmart#contribution' },
]
