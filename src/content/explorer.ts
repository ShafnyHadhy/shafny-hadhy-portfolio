import type { Technology } from './models'

export const layers = [
  { name: 'Interface', tools: ['React', 'Next.js', 'TypeScript'],
    explanation: 'Build screens that turn user input into API requests.', example: 'CocoSmart marketplace', href: '/projects/cocosmart#contribution' },
  { name: 'Application', tools: ['Node.js', 'Express', 'Laravel'],
    explanation: 'Design APIs that check permissions and apply business rules.', example: 'Job Board API', href: '/projects/job-board#engineering' },
  { name: 'Data', tools: ['PostgreSQL', 'MySQL', 'Redis'],
    explanation: 'Index searchable records and cache repeated queries.', example: 'Job Board search', href: '/projects/job-board#engineering' },
  { name: 'Infrastructure', tools: ['Docker', 'GitHub Actions', 'Oracle Cloud Infrastructure'],
    explanation: 'Package and deploy services outside the request path.', example: 'Job Board delivery', href: '/projects/job-board#status' },
] satisfies { name: string; tools: (Technology | 'GitHub Actions' | 'Oracle Cloud Infrastructure')[]
  explanation: string; example: string; href: string }[]

export const lifecycle = [
  { layer: 0, description: 'The interface sends a job search.' },
  { layer: 1, description: 'The API checks the search filters.' },
  { layer: 2, description: 'The database finds matching jobs.' },
  { layer: 1, description: 'The API prepares a response.' },
  { layer: 0, description: 'The interface displays the results.' },
]
