/**
 * Route metadata, shared by the app (client-side navigation) and vite.config.js (static HTML).
 * index.html holds the home page's copy of these values: keep the two in step.
 */
import { caseStudies } from './data/caseStudies.js';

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

/** Every page with its own metadata, by path. */
export const PAGES = {
    '/': ROUTE_META.home,
    '/projects': ROUTE_META.projects,
    ...Object.fromEntries(
        caseStudies.map(({ slug, meta }) => [`/projects/${slug}`, { url: `${SITE_URL}/projects/${slug}`, ...meta }])
    ),
};

/** Matches paths as the router does; anything unknown renders, and is canonically, the home page. */
export const metaFor = (pathname) => PAGES[pathname.replace(/\/+$/, '').toLowerCase() || '/'] ?? PAGES['/'];
