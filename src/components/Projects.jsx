import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { projects, categories, featuredIds } from '../data/projects';
import { caseStudyFor } from '../data/caseStudies';
import { Reveal, Section, Arrow, ExternalArrow, GitHubIcon } from './ui';
import { dialogMotion, staggerDelay } from '../motion';
import ProjectPreview from './ProjectPreview';
import { useRememberedFilter } from '../listMemory';

const hasLink = (url) => url && url !== '#';

// Featured projects first, in their order; everything else follows as listed (the sort is stable).
const rank = (p) => (featuredIds.includes(p.id) ? featuredIds.indexOf(p.id) : featuredIds.length);
const featuredFirst = (list) => [...list].sort((a, b) => rank(a) - rank(b));

const Filters = ({ active, onChange }) => (
    <div role="group" aria-label="Filter projects" className="-mx-2.5 flex flex-wrap gap-x-0 gap-y-0 sm:-mx-3 sm:gap-x-1">
        {categories.map((c) => {
            const on = c === active;
            return (
                <button
                    key={c}
                    type="button"
                    aria-pressed={on}
                    onClick={() => onChange(c)}
                    className={`press lift group relative inline-flex min-h-[44px] min-w-[44px] items-center px-2.5 text-[13px] sm:gap-2 sm:px-3 ${on ? 'text-white' : 'text-body hover:text-white focus-visible:text-white'}`}
                >
                    <span aria-hidden="true" className={`absolute left-px h-1.5 w-1.5 rounded-full bg-lime transition-opacity duration-150 sm:static ${on ? 'opacity-100' : 'opacity-0 group-hover:opacity-40 group-focus-visible:opacity-40'}`} />
                    {c}
                </button>
            );
        })}
    </div>
);

const Row = ({ project, index, onOpen }) => {
    const study = caseStudyFor(project.id);
    const { pathname } = useLocation();

    return (
        <Reveal as="li" delay={staggerDelay(index)} className="border-t border-line bg-transparent last:border-b">
            <button
                type="button"
                onClick={(e) => {
                    // Safari does not focus buttons on click; the dialog returns focus to whatever had it.
                    e.currentTarget.focus();
                    onOpen(project);
                }}
                aria-haspopup="dialog"
                data-preview-id={project.id}
                className="press-wide row-accent group relative -mx-4 grid w-[calc(100%+2rem)] grid-cols-1 gap-4 rounded-md bg-transparent px-4 py-7 text-left hover:bg-hover focus-visible:bg-hover lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10"
            >
                <span className="flex min-w-0 gap-4">
                    <span aria-hidden="true" className="w-6 shrink-0 pt-[7px] font-sans text-[12px] font-medium tabular-nums text-lime">
                        {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0">
                        <span className="block font-heading text-[22px] font-semibold leading-[1.05] tracking-head text-ink transition-transform duration-200 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1 md:text-[26px]">
                            {project.title}
                        </span>
                        {/* Involvement or status, only where a visitor could otherwise assume wrongly. */}
                        {project.context && (
                            <span className="mt-2 block text-[13px] font-medium leading-[1.5] text-ink">{project.context}</span>
                        )}
                        <span className="mt-2 block text-[16px] leading-[1.65] text-body">{project.does}</span>
                    </span>
                </span>
                <span className="flex items-center justify-between gap-6 pl-10 lg:justify-end lg:pl-0">
                    <span className="flex flex-wrap gap-1.5 lg:flex-nowrap lg:justify-end">
                        {project.tech.slice(0, 3).map((t) => (
                            <span key={t} className="pill">{t}</span>
                        ))}
                        {project.tech.length > 3 && (
                            <span className="pill text-faint">+{project.tech.length - 3}</span>
                        )}
                    </span>
                    <Arrow className="shrink-0 text-faint transition-[transform,color] duration-150 motion-safe:group-hover:translate-x-1 group-hover:text-lime motion-safe:group-focus-visible:translate-x-1 group-focus-visible:text-lime" />
                </span>
            </button>
            {/* Outside the button: its own link, straight to the case study. */}
            {study && (
                <Link
                    to={`/projects/${study.slug}`}
                    state={{ from: pathname }}
                    aria-label={`Read case study: ${project.title}`}
                    className="press-wide group -mt-4 mb-3 ml-10 inline-flex min-h-[44px] items-center gap-2 text-[14px] font-medium text-ink underline decoration-lime/60 underline-offset-[6px] hover:text-lime hover:decoration-lime focus-visible:text-lime focus-visible:decoration-lime"
                >
                    Read case study
                    <Arrow className="text-lime transition-transform duration-150 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
                </Link>
            )}
        </Reveal>
    );
};

const renderInline = (text) =>
    text.split(/\*\*(.*?)\*\*/g).map((part, j) =>
        j % 2 === 1 ? (
            <strong key={j} className="font-semibold text-ink">
                {part}
            </strong>
        ) : (
            part
        )
    );

const Details = ({ text }) => (
    <div className="space-y-4">
        {text.split(/\n\s*\n/).map((block, i) => {
            const lines = block
                .split('\n')
                .map((l) => l.trim())
                .filter(Boolean);
            const bullets = lines.filter((l) => l.startsWith('- '));
            const prose = lines.filter((l) => !l.startsWith('- '));

            return (
                <div key={i} className="space-y-2">
                    {prose.map((line, k) => (
                        <p key={k} className="text-[15px] leading-[1.7] text-body">
                            {renderInline(line)}
                        </p>
                    ))}
                    {bullets.length > 0 && (
                        <ul className="space-y-2">
                            {bullets.map((line, k) => (
                                <li
                                    key={k}
                                    className="relative pl-5 text-[15px] leading-[1.65] text-body before:absolute before:left-0 before:top-[0.78em] before:h-px before:w-2.5 before:bg-faint"
                                >
                                    {renderInline(line.slice(2))}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            );
        })}
    </div>
);

// Native modal <dialog> makes the page behind it inert, but still lets Tab leave for the browser
// toolbar, so wrap focus at both ends.
const wrapTab = (e) => {
    if (e.key !== 'Tab') return;
    const items = [...e.currentTarget.querySelectorAll('a[href], button:not([disabled])')].filter(
        (el) => el.getClientRects().length // skips the copies hidden at this breakpoint
    );
    const first = items[0];
    const last = items[items.length - 1];
    const edge = e.shiftKey ? first : last;
    if (document.activeElement === edge || !items.includes(document.activeElement)) {
        e.preventDefault();
        (e.shiftKey ? last : first)?.focus();
    }
};

const ProjectDialog = ({ project, onClose }) => {
    const dialogRef = useRef(null);
    const closeRef = useRef(null);
    // Under reduced motion there are no motion props at all: it opens and closes instantly.
    const reduce = useReducedMotion();
    const animated = !reduce;

    const isPresent = useIsPresent(); // false while the exit animation runs

    useLayoutEffect(() => {
        const dialog = dialogRef.current;
        const trigger = document.activeElement;
        dialog.showModal();
        closeRef.current?.focus();
        document.body.style.overflow = 'hidden';
        return () => {
            dialog.close(); // first: the trigger cannot take focus while the modal is open
            document.body.style.overflow = document.querySelector('dialog[open]') ? 'hidden' : '';
            trigger?.focus?.();
        };
    }, []);

    // A second Escape can make the browser close the dialog itself mid-exit. If the same project is
    // then reopened, this instance comes back, so it has to become modal again.
    useLayoutEffect(() => {
        const dialog = dialogRef.current;
        if (!isPresent || dialog.open) return;
        dialog.showModal();
        closeRef.current?.focus();
        document.body.style.overflow = 'hidden';
    }, [isPresent]);

    const study = caseStudyFor(project.id);
    const { pathname } = useLocation();
    const hasActions = Boolean(study) || hasLink(project.live) || hasLink(project.github);
    const caseStudyLink = study && (
        <Link
            to={`/projects/${study.slug}`}
            state={{ from: pathname }}
            className="btn-outline group min-h-[44px] border-lime/60 hover:border-lime focus-visible:border-lime"
        >
            Read case study
            <Arrow className="transition-transform duration-150 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
        </Link>
    );

    return (
        // The dialog element is the full-screen backdrop; the panel inside it holds the content.
        <motion.dialog
            ref={dialogRef}
            {...(animated && { variants: dialogMotion.backdrop, initial: 'hidden', animate: 'shown', exit: 'exit' })}
            aria-labelledby="project-title"
            onCancel={(e) => {
                e.preventDefault(); // Escape: let React unmount it
                onClose();
            }}
            onClose={(e) => !e.currentTarget.open && onClose()}
            onKeyDown={wrapTab}
            onClick={(e) => e.target === e.currentTarget && onClose()}
            className="fixed inset-0 z-50 m-0 h-full max-h-none w-full max-w-none items-end justify-center bg-black/80 text-body backdrop-blur-sm backdrop:bg-transparent open:flex md:items-center md:p-6"
        >
            <motion.div
                variants={animated ? dialogMotion.panel : undefined}
                className="max-h-[92svh] w-full max-w-3xl lg:max-w-5xl xl:max-w-6xl overflow-y-auto overscroll-contain rounded-t-lg border border-line bg-surface md:rounded-lg"
            >
                {/* Modal Header */}
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-surface px-6 py-4 md:px-8 lg:px-10">
                    <p className="label label-dash">{project.category}</p>
                    <button
                        ref={closeRef}
                        type="button"
                        onClick={onClose}
                        className="press -mr-2 min-h-[44px] rounded-md px-3 text-[13px] text-body hover:bg-hover hover:text-white focus-visible:bg-hover focus-visible:text-white"
                    >
                        Close
                    </button>
                </div>

                <motion.div
                    data-reveal={animated ? '' : undefined}
                    variants={animated ? dialogMotion.content : undefined}
                    className="px-6 pb-10 pt-8 md:px-8 lg:px-10 lg:py-10"
                >
                    {/* Responsive Grid: Vertical on mobile, Horizontal 2-columns on large screens */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-10">
                        {/* Left Column on Desktop / Top Section on Mobile */}
                        <div className="lg:col-span-5 flex flex-col justify-between">
                            <div>
                                <h3 id="project-title" className="text-[28px] md:text-[36px] font-heading font-semibold text-ink leading-[1.1] tracking-head">
                                    {project.title}
                                </h3>
                                {(project.context || project.eyebrow) && (
                                    <p className="mt-2 text-[15px] text-body">{project.popupContext || project.context || project.eyebrow}</p>
                                )}

                                {project.screenshot && (
                                    <img
                                        src={project.screenshot}
                                        alt={`${project.title} application interface screenshot`}
                                        width="1440"
                                        height="900"
                                        loading="lazy"
                                        className="mt-6 aspect-[16/10] w-full rounded-md border border-line object-cover object-top"
                                    />
                                )}

                                {/* Desktop Stack: Displayed in left column */}
                                <div className="hidden lg:block mt-8">
                                    <h4 className="label label-dash mb-3">Stack</h4>
                                    <div className="flex flex-wrap gap-1.5">
                                        {project.tech.map((t) => (
                                            <span key={t} className="pill">{t}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Desktop Actions: Displayed at bottom of left column */}
                            {hasActions && (
                                <div className="hidden lg:flex flex-col gap-3 border-t border-line pt-6 mt-8">
                                    {caseStudyLink}
                                    {hasLink(project.live) && (
                                        <a href={project.live} target="_blank" rel="noreferrer" className="btn-primary group min-h-[44px]">
                                            {project.liveLabel ?? 'Open live demo'} <ExternalArrow />
                                        </a>
                                    )}
                                    {hasLink(project.github) && (
                                        <a href={project.github} target="_blank" rel="noreferrer" className="btn-outline group min-h-[44px]">
                                            <GitHubIcon className="transition-transform duration-150 motion-safe:group-hover:scale-110 motion-safe:group-focus-visible:scale-110" /> View source
                                        </a>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Right Column on Desktop / Content on Mobile */}
                        <div className="lg:col-span-7 space-y-8 border-t border-line pt-8 mt-8 lg:mt-0 lg:border-t-0 lg:pt-0 lg:border-l lg:border-line lg:pl-10">
                            {project.problem && (
                                <div>
                                    <h4 className="label label-dash mb-2">Problem</h4>
                                    <p className="text-[16px] leading-[1.65] text-ink">{project.problem}</p>
                                </div>
                            )}

                            <div>
                                <h4 className="label label-dash mb-2">Solution</h4>
                                <p className="text-[16px] leading-[1.65] text-ink">{project.solution}</p>
                            </div>

                            {/* Personal work, kept apart from the description of the whole project. */}
                            {project.contribution && (
                                <div>
                                    <h4 className="label label-dash mb-2">My contribution</h4>
                                    {Array.isArray(project.contribution) ? (
                                        <ul className="space-y-2">
                                            {project.contribution.map((item) => (
                                                <li key={item} className="relative pl-5 text-[16px] leading-[1.65] text-ink before:absolute before:left-0 before:top-[0.78em] before:h-px before:w-2.5 before:bg-faint">
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <p className="text-[16px] leading-[1.65] text-ink">{project.contribution}</p>
                                    )}
                                </div>
                            )}

                            {project.details && (
                                <div>
                                    <h4 className="label label-dash mb-3">Technical details</h4>
                                    <Details text={project.details} />
                                </div>
                            )}

                            {/* Mobile Stack: Kept in vertical reading order */}
                            <div className="lg:hidden">
                                <h4 className="label label-dash mb-3">Stack</h4>
                                <div className="flex flex-wrap gap-1.5">
                                    {project.tech.map((t) => (
                                        <span key={t} className="pill">{t}</span>
                                    ))}
                                </div>
                            </div>

                            {/* Mobile Actions: Kept in vertical reading order */}
                            {hasActions && (
                                <div className="lg:hidden flex flex-col gap-3 border-t border-line pt-6 sm:flex-row">
                                    {caseStudyLink}
                                    {hasLink(project.live) && (
                                        <a href={project.live} target="_blank" rel="noreferrer" className="btn-primary group min-h-[44px]">
                                            {project.liveLabel ?? 'Open live demo'} <ExternalArrow />
                                        </a>
                                    )}
                                    {hasLink(project.github) && (
                                        <a href={project.github} target="_blank" rel="noreferrer" className="btn-outline group min-h-[44px]">
                                            <GitHubIcon className="transition-transform duration-150 motion-safe:group-hover:scale-110 motion-safe:group-focus-visible:scale-110" /> View source
                                        </a>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </motion.dialog>
    );
};

const Projects = ({ limit = 6, showViewMore = true, isFullPage = false }) => {
    const [filter, setFilter] = useRememberedFilter();
    const [open, setOpen] = useState(null);
    const listRef = useRef(null);
    const close = useCallback(() => setOpen(null), []);
    const list = filter === 'All' ? projects : projects.filter((p) => p.category === filter);
    // The limited (homepage) list leads with the featured work; the full list keeps its own order.
    const shown = limit ? featuredFirst(list).slice(0, limit) : list;

    // Full dedicated archive page (/projects) matching 12-column system
    if (isFullPage) {
        return (
            <div className="pt-28 pb-24 md:pt-36 md:pb-32">
                <div className="wrap">
                    <Link
                        to="/#work"
                        state={{ restore: true }}
                        className="press-wide group inline-flex min-h-[44px] items-center gap-2 text-[14px] text-body hover:text-white focus-visible:text-white mb-6"
                    >
                        <ArrowLeft className="transition-transform duration-150 motion-safe:group-hover:-translate-x-1 motion-safe:group-focus-visible:-translate-x-1" />
                        Back to home
                    </Link>

                    <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 pb-12 border-b border-line">
                        <div className="md:col-span-9">
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
                                <h1 className="text-[36px] md:text-[54px] font-heading font-semibold text-ink leading-none tracking-head">
                                    All Projects<span className="text-lime">.</span>
                                </h1>
                                <span className="label text-faint">
                                    {list.length} {list.length === 1 ? 'project' : 'projects'}
                                </span>
                            </div>
                            <p className="mt-4 max-w-[42rem] text-[17px] text-body leading-relaxed">
                                Web, mobile and automation projects, including team, academic and in-progress work.
                            </p>
                            <div className="mt-8">
                                <Filters active={filter} onChange={setFilter} />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 pt-8">
                        <div className="hidden md:block md:col-span-2">
                            <span className="label text-faint sticky top-28">01 — {String(list.length).padStart(2, '0')}</span>
                        </div>
                        <div className="md:col-span-9">
                            <h2 className="sr-only">Project list</h2>
                            <ul ref={listRef} className="border-t border-line">
                                {list.map((p, i) => (
                                    <Row key={`${filter}-${p.id}`} project={p} index={i} onOpen={setOpen} />
                                ))}
                            </ul>
                            <ProjectPreview listRef={listRef} projects={list} suspended={Boolean(open)} />

                            {list.length === 0 && (
                                <p className="py-16 text-[15px] text-body">
                                    No projects in this category.
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                <AnimatePresence>
                    {open && <ProjectDialog key={open.id} project={open} onClose={close} />}
                </AnimatePresence>
            </div>
        );
    }

    // Homepage section view
    return (
        <Section id="work" label="Selected work">
            <Reveal>
                <Filters active={filter} onChange={setFilter} />
            </Reveal>
            <ul ref={listRef} className="mt-8">
                {shown.map((p, i) => (
                    <Row key={`${filter}-${p.id}`} project={p} index={i} onOpen={setOpen} />
                ))}
            </ul>
            <ProjectPreview listRef={listRef} projects={shown} suspended={Boolean(open)} />
            {showViewMore && list.length > shown.length && (
                <Reveal>
                    <Link to="/projects" className="press-wide group mt-8 inline-flex min-h-[44px] items-center gap-2 text-[15px] text-ink hover:text-lime focus-visible:text-lime">
                        All projects
                        <Arrow className="transition-transform duration-150 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
                    </Link>
                </Reveal>
            )}
            <AnimatePresence>
                {open && <ProjectDialog key={open.id} project={open} onClose={close} />}
            </AnimatePresence>
        </Section>
    );
};

export default Projects;
