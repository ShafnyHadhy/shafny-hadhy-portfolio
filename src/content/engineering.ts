import type { CaseStudy } from './models'

export type Station = [name: string, detail: string]
export type Circuit = {
  title: string
  focus: string
  nodes: [column: number, row: number, ...Station][]
  paths: string[]
}

// Logical connections on a three by three canvas. Independent of physical hosting.
export const circuits: Record<CaseStudy['slug'], Circuit> = {
  'job-board': {
    title: 'Application architecture',
    focus: 'Public reads, protected writes',
    nodes: [
      [1,1,'React','The router separates employer and applicant views. Axios carries API calls and adds a bearer token when available.'],
      [2,1,'Express','Security headers, CORS, JSON parsing and request logging run before the resource routers.'],
      [3,1,'Routes','Each route chooses its own middleware. A feed read can end in Redis. Submitting an application requires a job seeker.'],
      [3,2,'Redis','The public feed uses URL keys. Protected submissions use a separate counter keyed by the applicant.'],
      [2,2,'Controller','The controller handles the business rule. An employer role alone does not establish ownership of a listing.'],
      [2,3,'Prisma','Prisma loads relations and runs parameterized SQL for full-text search. The controller restores ranked order.'],
      [1,3,'PostgreSQL','Relational constraints protect job applications from duplicates, even across concurrent submissions.'],
    ],
    paths: ['M50 50H250V150','M250 50H200V150H150V250H50'],
  },
  carebridge: {
    title: 'Service boundaries',
    focus: 'Appointments & consultations',
    nodes: [
      [2,1,'Gateway','The team gateway proxies configured paths. Appointments and telemedicine have distinct upstream handlers.'],
      [1,2,'Sessions','My telemedicine service stores meeting details against an appointment ID. It checks the caller before returning a link.'],
      [3,2,'Bookings','I built most of the appointment service. A teammate also worked on its controller. It coordinates several HTTP calls.'],
      [1,3,'Doctors','Team service. The appointment controller requests doctor information for scheduling.'],
      [2,3,'Patients','Team service. Appointment logic requests patient information over HTTP.'],
      [3,3,'Notifications','Team service. The appointment controller posts notification requests directly using Axios.'],
    ],
    paths: ['M150 50H50V150','M150 50H250V250','M250 150V200H50V250','M150 200V250'],
  },
  cocosmart: {
    title: 'Checkout integration',
    focus: 'From basket to ledger',
    nodes: [
      [1,1,'Cart','React stores the basket locally. Checkout sends product identifiers and quantities for server-side pricing.'],
      [2,1,'Checkout','The browser coordinates two requests. The order must succeed before the page requests an income entry.'],
      [1,2,'Orders','Express checks each product and creates a pending order with stored prices. An administrator can change its status.'],
      [1,3,'Inventory','After saving the order, the server decrements stock in separate MongoDB updates.'],
      [3,2,'Finance','A second call calculates margin from price, cost and quantity. A saved order alone does not confirm income was recorded.'],
      [3,3,'Report','The finance view filters income and expenses and exports a date-range PDF with grouped expenses.'],
    ],
    paths: ['M50 50H150V100H50V250','M150 100H250V250'],
  },
}

export const requests: {label: string; endpoint: string; stages: Station[]}[] = [
  {
    label: 'Cache hit', endpoint: 'GET /api/jobs?page=1',
    stages: [
      ['Route','Express matches the public list. This handler requires no role check.'],
      ['Lookup','Redis reads cache:/api/jobs?page=1. Changing the query string changes the key.'],
      ['Response','The middleware parses the cached JSON and returns it with _cache set to HIT. The controller never runs.'],
    ],
  },
  {
    label: 'Cache miss', endpoint: 'GET /api/jobs?search=react',
    stages: [
      ['Lookup','The public list middleware finds no value and wraps the JSON response before passing control on.'],
      ['Controller','The handler trims the search and bounds the page size to 1–50, defaulting to 10.'],
      ['Query','PostgreSQL ranks matching open jobs. Prisma fetches companies and jobs for those IDs.'],
      ['Response','A 200 response schedules a five-minute cache write. The browser receives the ordered list marked MISS.'],
    ],
  },
  {
    label: 'Apply', endpoint: 'POST /api/applications/:jobId',
    stages: [
      ['Identity','The application router verifies the bearer JWT and attaches the decoded identity.'],
      ['Role','Only the JOBSEEKER role can continue to the application handler.'],
      ['Limit','The applicant counter allows five submissions per 15 minutes. No listing cache runs here.'],
      ['Check','The controller looks up the job. Missing and closed jobs stop before insertion.'],
      ['Write','Prisma inserts the job and applicant pair. A unique conflict maps to HTTP 409.'],
      ['Response','On success the API returns HTTP 201 and the saved application. This local illustration sends no request.'],
    ],
  },
]

export const pipeline: Station[] = [
  ['Validate','Pushes and pull requests targeting main run Node 24, npm ci, Prisma validation and client generation, then node --check on source files. This checks syntax and schema compatibility.'],
  ['Gate','Only a successful CI run for a push to main in this repository qualifies. A passing pull request cannot trigger a release. One concurrency group keeps active deployments from overlapping.'],
  ['Pin','Checkout uses the CI head SHA. Comparing it with freshly fetched main rejects a stale release if a newer change has already landed.'],
  ['Package','The API archive omits .env, dependencies, generated output and Git history. Runtime configuration stays outside the release artifact.'],
  ['Connect','Tailscale provides private connectivity. SSH uses protected credentials and checks the target against known hosts before SCP transfers the archive.'],
  ['Deploy','SSH invokes a remote deployment script for the validated SHA. The workflow ends at this handoff. Server-side migrations, rollback and live topology remain unverified.'],
]

export const relations = [
  ['User', '1 → 0..1', 'Company', 'ownerId'],
  ['Company', '1 → many', 'Job', 'companyId'],
  ['Job', '1 → many', 'Application', 'jobId'],
  ['User', '1 → many', 'Application', 'userId'],
  ['User', '1 → many', 'Notification', 'userId'],
]
