/**
 * Case studies. Optional: a project without an entry here simply has no case-study page.
 *
 * To add one: add an entry below, add its rewrite to vercel.json (the build fails without it) and
 * its URL to public/sitemap.xml. Everything else (route, popup button, metadata) follows.
 *
 * Sections, in this order, each only if there is something real to say:
 *   overview      what it is, why, and the key facts
 *   features      what the complete application does
 *   contribution  personal work, for team projects (a solo project says so in the overview)
 *   engineering   technical decisions that can be checked against the code
 *   challenges    only genuine, confirmed ones
 *   status        what is deployed, known limitations, and plans labelled as plans
 *
 * Section blocks, all optional and combinable: `text`, `facts`, `groups`, `note`, `screenshots`.
 * Add a screenshot only once the genuine image exists.
 */
export const caseStudies = [
    {
        slug: 'cocosmart',
        projectId: 4,
        title: 'CocoSmart',
        summary: 'A coconut plantation management and e-commerce platform, built by a team of five.',
        meta: {
            title: 'CocoSmart Case Study | Shafny Hadhy',
            description:
                'CocoSmart, a coconut plantation management and e-commerce platform built by a team of five, with Shafny Hadhy as Team Lead and Full-Stack Developer.',
        },
        links: [
            { label: 'Open frontend', href: 'https://cocosmart.vercel.app/', kind: 'site' },
            { label: 'Frontend source', href: 'https://github.com/ShafnyHadhy/cocosmart-frontend', kind: 'github' },
        ],
        linkNote: 'The backend is currently paused.',
        sections: [
            {
                id: 'overview',
                label: 'Overview',
                text: [
                    'CocoSmart brings a marketplace and the management of coconut plantation operations, including their finances, into one web application.',
                ],
                facts: [
                    ['My role', 'Team Lead & Full-Stack Developer'],
                    ['Team', '5 members'],
                    ['Stack', 'React, Node.js, Express, MongoDB, Supabase Storage'],
                ],
                screenshots: [
                    {
                        src: '/work/cocosmart.webp',
                        alt: 'CocoSmart landing page: navigation bar above a coconut palm banner with Shop Now and Learn More buttons',
                        caption: 'Landing page',
                    },
                ],
            },
            {
                id: 'features',
                label: 'What it does',
                text: ['The complete platform, built by the team.'],
                groups: [
                    { heading: 'Marketplace', text: 'Customers browse products, fill a cart and place orders. Administrators manage products and orders.' },
                    { heading: 'Finance', text: 'Administrators record income and expenses and produce finance reports.' },
                    { heading: 'Operations', text: 'Further modules cover plantations, inventory and suppliers, workers and tasks, deliveries and customer feedback.' },
                ],
            },
            {
                id: 'contribution',
                label: 'My contribution',
                text: ['I led the team and also developed parts of the application. This section covers my own work.'],
                groups: [
                    {
                        heading: 'Engineering',
                        items: [
                            'Aligned the system architecture and database schema across team modules.',
                            'Set up the initial authentication; a teammate later wrote or extended most of the current implementation.',
                            'Built backend validation connected to RESTful APIs.',
                            'Developed marketplace features: product catalogue, cart, checkout and order creation.',
                            'Developed the finance module for income, expenses and reports.',
                        ],
                    },
                    {
                        heading: 'Leadership',
                        items: [
                            'Coordinated the five-member team.',
                            'Reviewed pull requests.',
                            'Resolved merge conflicts.',
                            'Integrated the team’s work.',
                        ],
                    },
                ],
                note: 'The platform as a whole was the work of the five-person team.',
            },
            {
                id: 'engineering',
                label: 'Engineering decisions',
                text: ['How the parts I worked on behave.'],
                groups: [
                    {
                        heading: 'Sign-in and roles',
                        items: [
                            'Passwords are hashed with bcrypt, and sign-in returns a JSON Web Token.',
                            'Middleware reads the token, and role checks restrict actions such as changing finance records to administrators.',
                        ],
                    },
                    {
                        heading: 'Orders',
                        items: [
                            'The server prices each order from the stored products, not from amounts sent by the browser.',
                            'An order is rejected if a product is missing or has too little stock; accepted orders reduce stock.',
                        ],
                    },
                    {
                        heading: 'Keeping finances consistent',
                        items: [
                            'Creating an expense also creates a linked finance record, and later edits or deletions apply to both.',
                            'The finance endpoints refuse to edit or delete those linked records, so changes go through the expense.',
                            'After checkout, the margin on the order (price minus cost) is recorded as income.',
                            'The finance page filters by type and month, and exports a PDF report for a date range with expenses grouped by category.',
                        ],
                    },
                    {
                        heading: 'Product images',
                        items: ['Images upload to Supabase Storage; MongoDB keeps their addresses with the product.'],
                    },
                ],
            },
            {
                id: 'status',
                label: 'Current status',
                facts: [
                    ['Frontend', 'Deployed on Vercel'],
                    ['Backend', 'Was deployed on Railway; currently paused'],
                ],
                groups: [
                    {
                        heading: 'Known limitations',
                        items: [
                            'Saving an order and reducing stock are separate writes, not one database transaction. The same applies to an expense and its finance record.',
                            'The income entry for an order is a second request from the checkout page, so an order can be saved without it.',
                            'There are no automated tests.',
                        ],
                    },
                ],
                note: 'While the backend is paused, features that depend on it are unavailable on the deployed frontend.',
            },
        ],
    },
    {
        slug: 'job-board',
        projectId: 10,
        title: 'Jobboard SaaS Platform',
        summary: 'A REST API and React frontend for a job board, where employers publish jobs and job seekers apply.',
        meta: {
            title: 'Jobboard SaaS Platform Case Study | Shafny Hadhy',
            description:
                'A Node.js and Express job board API with PostgreSQL full-text search, Prisma, Redis caching, rate limiting and Docker, built by Shafny Hadhy.',
        },
        links: [
            { label: 'Open frontend', href: 'https://jobboard-api-navy.vercel.app/', kind: 'site' },
            { label: 'Source code', href: 'https://github.com/ShafnyHadhy/jobboard-api', kind: 'github' },
        ],
        linkNote: 'The API is currently unavailable, so the frontend may not load any data.',
        sections: [
            {
                id: 'overview',
                label: 'Overview',
                text: [
                    'I built this personal project to deepen backend fundamentals alongside my day-to-day full-stack work. It focuses on what sits behind a job board: two kinds of user with different permissions, search, and protection against repeated requests.',
                    'I independently developed the frontend, backend, API, database integration and infrastructure.',
                ],
                facts: [
                    ['My role', 'Solo Developer'],
                    ['Built', 'June–July 2026'],
                    ['Stack', 'Node.js, Express, PostgreSQL, Prisma, Redis, Docker, JWT; React frontend'],
                ],
                screenshots: [
                    {
                        src: '/work/job-board.png',
                        alt: 'Jobboard SaaS Platform browse jobs page with job title and location search, work-type filters, and opening cards',
                        caption: 'Browse jobs',
                    },
                ],
            },
            {
                id: 'features',
                label: 'What it does',
                groups: [
                    { heading: 'Anyone', text: 'Browses open jobs page by page, reads their details and searches titles and descriptions. The API can also filter the listing by location and job type.' },
                    { heading: 'Employers', text: 'Create and update their company profile, manage their own job listings, review applicants and set the status of each application.' },
                    { heading: 'Job seekers', text: 'Apply to open jobs with an optional cover letter and track their applications.' },
                ],
            },
            {
                id: 'engineering',
                label: 'Engineering decisions',
                groups: [
                    {
                        heading: 'API design',
                        items: [
                            'REST routes are grouped by resource: auth, companies, jobs and applications, plus a health check.',
                            'The public job list and application lists are paginated: 10 results by default and 50 at most, with total and page counts.',
                            'Controllers check required fields and allowed values, and failures return specific status codes such as 400, 403, 404 and 409.',
                            'Unknown routes and unhandled errors go through central handlers; stack traces are returned only in development.',
                        ],
                    },
                    {
                        heading: 'Authentication and access',
                        items: [
                            'Passwords are hashed with bcrypt (cost factor 12), and sign-in returns a JSON Web Token valid for seven days.',
                            'A failed sign-in gives the same message whether the email or the password was wrong.',
                            'Middleware checks the token and the route’s required role; ownership checks stop employers changing another company’s data.',
                        ],
                    },
                    {
                        heading: 'Data model',
                        items: [
                            'The database itself enforces one application per user per job and one company per employer, so a repeat application returns 409.',
                            'Job title, location, status and company each have an index.',
                        ],
                    },
                    {
                        heading: 'Full-text search',
                        items: [
                            'Parameterised SQL matches open jobs containing every search word, ranked with ts_rank and backed by a GIN index.',
                            'The query returns ranked IDs; Prisma then loads the jobs with their companies, and the ranking order is restored.',
                        ],
                    },
                    {
                        heading: 'Caching',
                        items: [
                            'Redis keeps job list responses for five minutes, keyed by the full request URL.',
                            'Creating, updating or deleting a job clears every cached list, using a key scan.',
                            'If reading the cache fails, the request continues to the database.',
                        ],
                    },
                    {
                        heading: 'Rate limiting',
                        items: [
                            'Fixed-window counters in Redis: 10 requests per 15 minutes per IP address for register and sign-in combined, and 5 applications per 15 minutes per user.',
                            'Responses carry rate limit headers, and requests over the limit receive 429.',
                            'The app trusts one proxy hop, so that per-IP limits see the client’s address behind a hosting proxy.',
                            'If Redis returns an error, the limiter lets the request through, favouring availability over strict limiting.',
                        ],
                    },
                    {
                        heading: 'Running it',
                        items: [
                            'A multi-stage Dockerfile, and Docker Compose for the API, PostgreSQL 16 and Redis 7.',
                            'Database migrations run when the API starts.',
                            'Helmet sets security headers, and each request is logged as one JSON entry with its ID, status and duration.',
                        ],
                    },
                ],
            },
            {
                id: 'status',
                label: 'Current status',
                facts: [
                    ['Frontend', 'Deployed on Vercel'],
                    ['API', 'Currently unavailable'],
                    ['Oracle Cloud', 'Deployment planned; not yet completed'],
                ],
                groups: [
                    {
                        heading: 'Known limitations',
                        items: [
                            'There are no automated tests.',
                            'Search input is not cleaned of query operator characters, so some searches fail.',
                            'Location and job type filters are ignored when a search term is given.',
                            'Deleting a job that already has applications fails.',
                            'Company profile changes do not clear cached job lists, which can show old details for up to five minutes.',
                            'The notification model has no endpoints that use it.',
                        ],
                    },
                ],
                note: 'The repository also has a design note on scaling, covering read replicas, a search service and background workers. None of that is implemented.',
            },
        ],
    },
    {
        slug: 'carebridge',
        projectId: 1,
        title: 'CareBridge',
        summary: 'A team-built healthcare platform with separate services for appointment scheduling and remote consultations.',
        meta: {
            title: 'CareBridge Case Study | Shafny Hadhy',
            description:
                'A team-built healthcare microservices platform. Shafny developed the telemedicine service and most of the appointment service.',
        },
        links: [
            {
                label: 'Source code',
                href: 'https://github.com/ShafnyHadhy/health_care_appointment-microservices',
                kind: 'github',
            },
        ],
        sections: [
            {
                id: 'overview',
                label: 'Overview',
                text: [
                    'CareBridge is a healthcare web application for patient and doctor workflows, appointment scheduling, and remote consultations. Its backend separates these areas into services behind an API gateway.',
                ],
                facts: [
                    ['My role', 'Appointment and telemedicine services'],
                    ['Project', 'Team project'],
                    ['Stack', 'React, Node.js, Express, MongoDB, Docker'],
                ],
            },
            {
                id: 'features',
                label: 'What it does',
                text: [
                    'The team platform includes patient and doctor services alongside appointments and telemedicine. The gateway routes frontend requests to the corresponding backend service.',
                ],
                groups: [
                    {
                        heading: 'Appointment scheduling',
                        text: 'Patients can search doctors by specialty, check available slots, book appointments, and view or cancel their bookings.',
                    },
                    {
                        heading: 'Remote consultations',
                        text: 'The telemedicine service creates a Jitsi session for an appointment and lets its authorized participants retrieve the meeting link.',
                    },
                ],
            },
            {
                id: 'contribution',
                label: 'My contribution',
                text: [
                    'I developed the telemedicine service and implemented most of the appointment service. A teammate also contributed to the appointment controller; the wider platform was built by the team.',
                ],
                groups: [
                    {
                        heading: 'Appointment service',
                        text: 'My work covered most of the service. Its API handles appointment booking, slot lookup, status, and cancellation.',
                    },
                    {
                        heading: 'Telemedicine service',
                        text: 'I built this service myself. It creates and stores Jitsi meeting links against appointments and checks who may retrieve a session.',
                    },
                ],
            },
            {
                id: 'engineering',
                label: 'Engineering decisions',
                groups: [
                    {
                        heading: 'Service communication',
                        text: 'The Express gateway proxies each API path to a separately configured service. The appointment service also uses REST requests to fetch doctor and patient details and to notify the notification service.',
                    },
                    {
                        heading: 'Appointment records',
                        text: 'Mongoose stores appointment records in MongoDB, including the patient, doctor, date, time slot, status, and payment state.',
                    },
                    {
                        heading: 'Jitsi sessions',
                        text: 'Each session is stored against a unique appointment ID. The service generates a Jitsi URL with a random suffix and sets a two-hour expiry by default.',
                    },
                ],
            },
            {
                id: 'status',
                label: 'Current status',
                text: [
                    'The repository includes Docker Compose configuration for running the frontend, gateway, and backend services. A current public deployment or live availability is not confirmed by the available source.',
                ],
            },
        ],
    },
];

export const caseStudyFor = (projectId) => caseStudies.find((study) => study.projectId === projectId);
