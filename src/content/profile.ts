import type { CapabilityGroup, Education, Employment, Profile } from './models'

const city = 'Colombo'
const country = 'Sri Lanka'
const employer = 'IT Starter Pvt Ltd'
export const location = `${city}, ${country}`

export const employment: Employment[] = [
  {
    when: '03/2026 — Present',
    state: 'current',
    role: 'Associate Software Engineer',
    company: employer,
    where: location,
    step: 'Promoted from intern',
    summary: 'Developing and maintaining full-stack features across React, Next.js, Laravel, Node.js, and MySQL applications.',
    points: [
      'Build responsive user interfaces in React, Next.js, and TypeScript and integrate them with Laravel and Node.js APIs.',
      'Work with backend business logic, authentication, role-based access controls, and MySQL data.',
      'Develop and maintain AI-powered OCR and document data extraction features using Claude and Mistral APIs in a student portal.',
      'Investigate bugs, validate fixes before release, and participate in code reviews and technical discussions with engineers.',
    ],
    tech: ['React', 'Next.js', 'TypeScript', 'Laravel', 'Node.js', 'MySQL'],
  },
  {
    when: '09/2025 — 02/2026',
    state: 'past',
    role: 'Software Engineer Intern',
    company: employer,
    where: location,
    summary: 'Built full-stack features for finance and POS applications using React, Laravel, Node.js, and MySQL.',
    points: [
      'Implemented REST APIs, backend business logic, and authentication flows backed by MySQL.',
      'Built a Gemini API receipt-scanning workflow to extract structured transaction data and reduce manual entry.',
      'Automated bank transaction synchronization using n8n workflows connected to incoming bank notification emails.',
      'Worked within an engineering team using Git and GitHub pull requests and code reviews.',
    ],
    tech: ['React', 'Laravel', 'Node.js', 'MySQL', 'Gemini API', 'n8n'],
  },
]
export const currentRole = employment[0].role

export const education: Education = {
  when: '2023 — Present',
  state: 'ongoing',
  degree: 'BSc (Hons) in IT, Software Engineering',
  institution: 'SLIIT',
  grade: 'CGPA 3.6+',
  summary: 'Undergraduate degree covering software engineering fundamentals, data structures and algorithms, databases, and full-stack development.',
}

export const toolkit: CapabilityGroup[] = [
  { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Laravel', 'Node.js', 'Express.js', 'Java', 'REST APIs'] },
  { group: 'Database', items: ['MySQL', 'PostgreSQL', 'MongoDB'] },
  { group: 'Tools', items: ['Git', 'Docker', 'Postman', 'Vercel'] },
  {
    group: 'Automation & AI Integration',
    items: ['n8n', 'Gemini API', 'Claude API', 'OCR'],
  },
]

const name = 'Shafny Hadhy'
export const profile: Profile = {
  name,
  headline: 'Software Engineer',
  city,
  country,
  countryCode: 'LK',
  portrait: { src: '/me-240.webp', alt: `Portrait of ${name}` },
  availability: {
  available: true,
  roles: [currentRole, 'Junior Full-Stack Developer', 'Associate Backend Engineer', 'Software Engineer Intern'],
  },
  contact: {
  email: 'shafnyhadhy@gmail.com',
  resume: '/resume.pdf',
  social: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shafnyhadhy' },
      { label: 'GitHub', href: 'https://github.com/ShafnyHadhy' },
  ],
  },
  bio: [
  `I am a Software Engineering undergraduate at ${education.institution} and an ${currentRole} working across the frontend and backend of web applications.`,
  'Day to day, I build user interfaces, write backend business logic and REST APIs, and work with relational databases. I enjoy breaking down practical engineering problems into straightforward, maintainable code.',
  'I work closely with teammates through code reviews and technical discussions, and I am focused on strengthening my software engineering fundamentals through hands-on product work.',
  ],
}
