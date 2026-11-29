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
];

export const caseStudyFor = (projectId) => caseStudies.find((study) => study.projectId === projectId);
