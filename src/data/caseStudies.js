/**
 * Case studies. Optional: a project without an entry here simply has no case-study page.
 *
 * To add one: add an entry below, add its rewrite to vercel.json (the build fails without it) and
 * its URL to public/sitemap.xml. Everything else (route, popup button, metadata) follows.
 *
 * Section blocks, all optional and combinable: `facts`, `text`, `groups`, `note`, `screenshots`.
 * A screenshot without `src` renders as an empty slot until a genuine image is added.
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
                    'CocoSmart is a full-stack platform that combines a marketplace with financial management for coconut plantation operations.',
                ],
                facts: [
                    ['Type', 'Plantation management and e-commerce platform'],
                    ['My role', 'Team Lead & Full-Stack Developer'],
                    ['Team size', '5 members'],
                ],
            },
            {
                id: 'product',
                label: 'The product',
                text: ['The platform our team built brings two areas together.'],
                groups: [
                    { heading: 'Marketplace', text: 'The e-commerce side of the platform.' },
                    { heading: 'Financial management', text: 'Managing the finances of coconut plantation operations.' },
                ],
            },
            {
                id: 'contributions',
                label: 'My role & contributions',
                text: ['I led the team and also developed parts of the application. This section covers my own work.'],
                groups: [
                    {
                        heading: 'Engineering',
                        items: [
                            'Aligned the system architecture and database schema across team modules.',
                            'Built user authentication.',
                            'Built backend validation connected to RESTful APIs.',
                            'Developed the marketplace, including the B2B and B2C catalog and order flows.',
                            'Developed the plantation finance tracking module.',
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
                id: 'technology',
                label: 'Technology',
                facts: [
                    ['Frontend', 'React'],
                    ['Backend', 'Node.js, Express'],
                    ['Database', 'MongoDB'],
                    ['Image storage', 'Supabase Storage'],
                ],
            },
            {
                id: 'deployment',
                label: 'Deployment',
                facts: [
                    ['Frontend', 'Deployed on Vercel'],
                    ['Backend', 'Was deployed on Railway; currently paused'],
                    ['Images', 'Supabase Storage'],
                ],
                note: 'While the backend is paused, features that depend on it are unavailable on the deployed frontend.',
            },
            {
                id: 'screenshots',
                label: 'Screenshots',
                screenshots: [
                    {
                        src: '/work/cocosmart.webp',
                        alt: 'CocoSmart landing page: navigation bar above a coconut palm banner with Shop Now and Learn More buttons',
                        caption: 'Landing page',
                    },
                    { caption: 'Marketplace' },
                    { caption: 'Financial management' },
                ],
            },
        ],
    },
    {
        slug: 'job-board',
        projectId: 10,
        title: 'Job Board SaaS API',
        summary: 'A job board REST API with separate employer and job-seeker roles, built with Node.js, Express, PostgreSQL and Redis.',
        meta: {
            title: 'Job Board API Case Study | Shafny Hadhy',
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
                    'Employers create a company and publish jobs; job seekers search the listings and apply. I built it as a personal project to deepen backend fundamentals alongside my day-to-day full-stack work.',
                    'I independently developed the frontend, backend, API, database integration and infrastructure.',
                ],
                facts: [
                    ['Type', 'Personal project'],
                    ['My role', 'Solo Developer'],
                    ['Built', 'June–July 2026'],
                    ['Scope', 'REST API with a React frontend'],
                ],
            },
            {
                id: 'capabilities',
                label: 'What it does',
                groups: [
                    {
                        heading: 'Anyone',
                        items: [
                            'Browse open jobs page by page and view a job’s details.',
                            'Search job titles and descriptions.',
                            'Filter listings by location and job type through the API.',
                        ],
                    },
                    {
                        heading: 'Employers',
                        items: [
                            'Create and update one company profile.',
                            'Create, edit and delete their own job listings.',
                            'Review applicants and set the status of each application.',
                        ],
                    },
                    {
                        heading: 'Job seekers',
                        items: [
                            'Apply to an open job with an optional cover letter.',
                            'Track their own applications.',
                        ],
                    },
                ],
            },
            {
                id: 'api',
                label: 'API design',
                groups: [
                    {
                        heading: 'Routes',
                        items: [
                            '/api/auth: register and sign in.',
                            '/api/companies: public profiles; employers create and update their own.',
                            '/api/jobs: public listing and detail; employers create, update and delete.',
                            '/api/applications: apply, list own applications, review applicants, set status.',
                            '/health: health check.',
                        ],
                    },
                    {
                        heading: 'Requests and errors',
                        items: [
                            'Job and application lists are paginated: 10 results by default, 50 at most, with total and page counts.',
                            'Required fields and allowed values are checked in the controllers.',
                            'Failures return specific status codes, including 400, 401, 403, 404, 409 and 429.',
                            'Unknown routes and unhandled errors go through central handlers; stack traces are returned only in development.',
                        ],
                    },
                ],
            },
            {
                id: 'access',
                label: 'Authentication & access',
                groups: [
                    {
                        heading: 'Signing in',
                        items: [
                            'Passwords are hashed with bcrypt (cost factor 12).',
                            'Sign-in returns a JSON Web Token that expires after seven days.',
                        ],
                    },
                    {
                        heading: 'Authorisation',
                        items: [
                            'Middleware verifies the token, then checks the route’s required role: employer or job seeker.',
                            'Ownership checks stop employers changing another company’s profile, jobs or applications.',
                        ],
                    },
                ],
            },
            {
                id: 'data',
                label: 'Data & search',
                groups: [
                    {
                        heading: 'PostgreSQL with Prisma',
                        items: [
                            'The schema models users, companies, jobs, applications and notifications.',
                            'A unique constraint allows one application per user per job; a repeat attempt returns 409.',
                            'Each employer can own only one company, enforced by the database.',
                            'Job title, location, status and company are indexed.',
                        ],
                    },
                    {
                        heading: 'Full-text search',
                        items: [
                            'Parameterised SQL matches open jobs on title and description; every search word must match.',
                            'A GIN index, added in a SQL migration, covers the searched text.',
                            'Results are ranked with ts_rank, then loaded through Prisma in the same order.',
                        ],
                    },
                ],
            },
            {
                id: 'performance',
                label: 'Caching & rate limiting',
                groups: [
                    {
                        heading: 'Caching the job list',
                        items: [
                            'Redis caches successful job list responses for five minutes, keyed by the full request URL.',
                            'Creating, updating or deleting a job clears the cached lists.',
                            'If reading the cache fails, the request continues to the database.',
                        ],
                    },
                    {
                        heading: 'Rate limits',
                        items: [
                            'Fixed-window counters in Redis.',
                            'Register and sign-in share a limit of 10 requests per 15 minutes per IP address.',
                            'Applications are limited to 5 per 15 minutes per user.',
                            'Responses carry rate limit headers, and requests over the limit receive 429.',
                            'If Redis returns an error, the limiter lets the request through.',
                        ],
                    },
                ],
            },
            {
                id: 'infrastructure',
                label: 'Infrastructure',
                facts: [
                    ['Runtime', 'Node.js 22, Express 5'],
                    ['Data', 'PostgreSQL, Prisma 7'],
                    ['Cache', 'Redis'],
                    ['Containers', 'Multi-stage Dockerfile; Docker Compose with the API, PostgreSQL 16 and Redis 7'],
                    ['Migrations', 'Applied when the API starts'],
                    ['Security headers', 'Helmet'],
                    ['Logging', 'One JSON entry per request: request ID, method, URL, status, duration and user ID, among others'],
                ],
            },
            {
                id: 'deployment',
                label: 'Deployment',
                facts: [
                    ['Frontend', 'Deployed on Vercel'],
                    ['API', 'Currently unavailable'],
                    ['Oracle Cloud', 'Deployment planned; not yet completed'],
                ],
            },
            {
                id: 'limitations',
                label: 'Current limitations',
                groups: [
                    {
                        heading: 'Not yet in place',
                        items: [
                            'There are no automated tests.',
                            'Search input is not sanitised for query operator characters.',
                            'The notification model has no endpoints that use it.',
                        ],
                    },
                ],
                note: 'The repository also has a design note on scaling, covering read replicas, a search service and background workers. None of that is implemented.',
            },
        ],
    },
];

export const caseStudyFor = (projectId) => caseStudies.find((study) => study.projectId === projectId);
