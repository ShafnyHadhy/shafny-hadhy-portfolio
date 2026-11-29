/**
 * Route metadata, shared by the app (client-side navigation) and vite.config.js (static HTML).
 * index.html holds the home page's copy of these values: keep the two in step.
 */
export const SITE_URL = 'https://www.shafnyhadhy.me';

export const ROUTE_META = {
    home: {
        url: `${SITE_URL}/`,
        title: 'Shafny Hadhy | Associate Software Engineer & Full-Stack Developer',
        description:
            'Shafny Hadhy is an Associate Software Engineer in Colombo, Sri Lanka, building full-stack web apps with React, Next.js, Laravel, Node.js, and MySQL.',
    },
    projects: {
        url: `${SITE_URL}/projects`,
        title: 'Projects | Shafny Hadhy, Associate Software Engineer',
        description:
            'Projects built by Shafny Hadhy across React, Next.js, Laravel, Node.js, PostgreSQL, MySQL, and mobile development.',
    },
};
