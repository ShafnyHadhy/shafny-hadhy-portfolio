import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { DURATION, EASE, canObserve } from '../motion';

const links = [
    { href: 'about', label: 'About' },
    { href: 'work', label: 'Work' },
    { href: 'experience', label: 'Experience' },
    { href: 'contact', label: 'Contact' },
];

const Available = () => (
    <span className="inline-flex h-7 items-center gap-2 rounded-full border border-line bg-surface px-2 min-[360px]:px-3 text-[12px] text-body">
        <span aria-hidden="true" className="motion-safe:animate-pulse h-1.5 w-1.5 rounded-full bg-lime" />
        <span className="hidden sm:inline">Available for work</span>
        <span className="sm:hidden">Available</span>
    </span>
);

// A link to a home page section: a plain in-page anchor on the home page, a router link elsewhere
// (so leaving /projects does not reload the app).
const SectionLink = ({ section, away, children, ...props }) =>
    away ? (
        <Link to={`/#${section}`} {...props}>{children}</Link>
    ) : (
        <a href={`#${section}`} {...props}>{children}</a>
    );

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState('');
    const { pathname } = useLocation();
    const reduce = useReducedMotion();
    const toggleRef = useRef(null);
    const onProjectsPage = pathname.startsWith('/projects');

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Underline the link of the section nearest the top of the viewport.
    const current = onProjectsPage ? 'work' : active;
    useEffect(() => {
        if (onProjectsPage) return undefined;
        const sections = links.map((l) => document.getElementById(l.href)).filter(Boolean);
        if (!sections.length || !canObserve) return;
        const io = new IntersectionObserver(
            (entries) => {
                const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
                if (hit) setActive(hit.target.id);
                else if (window.scrollY < window.innerHeight * 0.5) setActive('');
            },
            { rootMargin: '-40% 0px -55% 0px' }
        );
        sections.forEach((s) => io.observe(s));
        return () => io.disconnect();
    }, [pathname, onProjectsPage]);

    // While the mobile menu is open: lock scrolling, take the covered page out of the tab order,
    // close on Escape, and close if the viewport grows to the desktop layout.
    useEffect(() => {
        if (!open) return undefined;
        const covered = document.querySelectorAll('#main, footer');
        const desktop = window.matchMedia('(min-width: 768px)');
        const onKey = (e) => {
            if (e.key !== 'Escape') return;
            setOpen(false);
            toggleRef.current?.focus();
        };
        const onResize = (e) => e.matches && setOpen(false);
        document.body.style.overflow = 'hidden';
        covered.forEach((el) => el.setAttribute('inert', ''));
        window.addEventListener('keydown', onKey);
        desktop.addEventListener('change', onResize);
        return () => {
            document.body.style.overflow = '';
            covered.forEach((el) => el.removeAttribute('inert'));
            window.removeEventListener('keydown', onKey);
            desktop.removeEventListener('change', onResize);
        };
    }, [open]);

    // The menu is a sibling of <header>, not a child: the header's backdrop-filter would otherwise
    // become the containing block of the fixed menu and collapse it to zero height.
    return (
        <>
            <header
                className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
                    scrolled || open ? 'border-line bg-bg/85 backdrop-blur-md' : 'border-transparent bg-bg/0'
                }`}
            >
                <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-bg">
                    Skip to content
                </a>
                <nav aria-label="Primary" className="wrap flex h-16 items-center justify-between">
                    <SectionLink section="top" away={onProjectsPage} onClick={() => setOpen(false)} className="press-wide group -my-2 flex min-h-[44px] shrink-0 items-center whitespace-nowrap font-heading text-[19px] font-bold tracking-[-0.02em] text-white">
                        Shafny Hadhy<span className="inline-block text-lime transition-transform duration-150 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-focus-visible:-translate-y-0.5">.</span>
                    </SectionLink>

                    <div className="hidden items-center gap-8 md:flex">
                        <ul className="flex items-center gap-7">
                            {links.map(({ href, label }) => {
                                const on = current === href;
                                return (
                                    <li key={href}>
                                        <SectionLink
                                            section={href}
                                            away={onProjectsPage}
                                            aria-current={on ? 'true' : undefined}
                                            className={`press-wide group relative flex h-16 items-center text-[14px] hover:text-white focus-visible:text-white ${on ? 'text-white' : 'text-body'}`}
                                        >
                                            {/* Hover line: draws in from the left, leaves to the right. Hidden on the active link. */}
                                            <span className={`nav-draw relative ${on ? 'nav-draw--off' : ''}`}>{label}</span>
                                            {/* Active section: a still 2px lime bar at the bar's bottom edge. */}
                                            {on && <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-lime" />}
                                        </SectionLink>
                                    </li>
                                );
                            })}
                        </ul>
                        <Available />
                    </div>

                    <div className="flex items-center gap-2 min-[360px]:gap-3 md:hidden">
                        <Available />
                        <button
                            ref={toggleRef}
                            type="button"
                            onClick={() => setOpen(!open)}
                            aria-expanded={open}
                            aria-controls="mobile-menu"
                            aria-label={open ? 'Close menu' : 'Open menu'}
                            className="press -mr-2.5 flex h-11 w-11 items-center justify-center text-white"
                        >
                            {/* Both icons share one spot and turn into each other. */}
                            <span className="relative h-6 w-6">
                                <Menu size={24} className={`absolute inset-0 transition-[opacity,transform] duration-200 ${open ? 'rotate-90 scale-75 opacity-0' : ''}`} />
                                <X size={24} className={`absolute inset-0 transition-[opacity,transform] duration-200 ${open ? '' : '-rotate-90 scale-75 opacity-0'}`} />
                            </span>
                        </button>
                    </div>
                </nav>
            </header>

            {/* Mobile menu: covers everything under the 64px bar. A tap anywhere in it closes it. */}
            <AnimatePresence>
                {open && (
                    <motion.nav
                        id="mobile-menu"
                        aria-label="Mobile"
                        onClick={() => setOpen(false)}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: reduce ? 0 : DURATION.menu, ease: EASE }}
                        className="fixed inset-x-0 bottom-0 top-16 z-30 overflow-y-auto overscroll-contain bg-bg md:hidden"
                    >
                        <motion.ul
                            initial={{ y: reduce ? 0 : -8 }}
                            animate={{ y: 0 }}
                            exit={{ y: reduce ? 0 : -8 }}
                            transition={{ duration: reduce ? 0 : DURATION.menu, ease: EASE }}
                            className="wrap flex flex-col py-4"
                        >
                            {links.map(({ href, label }) => (
                                <li key={href} className="border-b border-line">
                                    <SectionLink
                                        section={href}
                                        away={onProjectsPage}
                                        className="press-wide flex min-h-[56px] items-center font-heading text-[28px] font-semibold tracking-head text-ink transition-transform motion-safe:focus-visible:translate-x-1"
                                    >
                                        {label}
                                    </SectionLink>
                                </li>
                            ))}
                        </motion.ul>
                    </motion.nav>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
