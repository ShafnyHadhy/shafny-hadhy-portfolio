import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { Reveal, Section } from './ui';
import { DURATION, EASE, canObserve, staggerDelay } from '../motion';

/**
 * A connected, laddered timeline. One rail runs through every entry; the current role is a lit
 * lime node, and the rail segment from the internship up to it is lit to show the promotion.
 */
const items = [
    {
        when: '03/2026 — Present',
        state: 'current',
        role: 'Associate Software Engineer',
        company: 'IT Starter Pvt Ltd',
        where: 'Colombo, Sri Lanka',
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
        company: 'IT Starter Pvt Ltd',
        where: 'Colombo, Sri Lanka',
        summary: 'Built full-stack features for finance and POS applications using React, Laravel, Node.js, and MySQL.',
        points: [
            'Implemented REST APIs, backend business logic, and authentication flows backed by MySQL.',
            'Built a Gemini API receipt-scanning workflow to extract structured transaction data and reduce manual entry.',
            'Automated bank transaction synchronization using n8n workflows connected to incoming bank notification emails.',
            'Worked within an engineering team using Git and GitHub pull requests and code reviews.',
        ],
        tech: ['React', 'Laravel', 'Node.js', 'MySQL', 'Gemini API', 'n8n'],
    },
    {
        when: '2023 — Present',
        state: 'study',
        role: 'BSc (Hons) in IT, Software Engineering',
        company: 'SLIIT',
        where: 'CGPA 3.6+',
        summary: 'Undergraduate degree covering software engineering fundamentals, data structures and algorithms, databases, and full-stack development.',
        points: [],
        tech: [],
    },
];

/** The node on the rail: lit (current role) or unlit. A dark ring masks the rail behind it. */
const Node = ({ state, active }) => (
    <span aria-hidden="true" className={`absolute left-0 top-[3px] z-10 flex h-[17px] w-[17px] items-center justify-center rounded-full bg-bg transition-shadow duration-200 ${active ? 'ring-2 ring-lime/30' : ''}`}>
        {state === 'current' ? (
            <span className="flex h-[17px] w-[17px] items-center justify-center rounded-full border border-lime/50">
                <span className="h-[9px] w-[9px] rounded-full bg-lime" />
            </span>
        ) : state === 'past' ? (
            <span className="flex h-[17px] w-[17px] items-center justify-center rounded-full border border-[#3F3F46]">
                <span className="h-[7px] w-[7px] rounded-full bg-[#52525B]" />
            </span>
        ) : (
            <span className="h-[11px] w-[11px] rounded-full border border-[#3F3F46]" />
        )}
    </span>
);

/** Rail segment from this node down to the next one. Draws downward once when it scrolls into view. */
const Segment = ({ lit, delay }) => {
    const reduce = useReducedMotion();
    // Outer span has the real height so in-view detection works; only the inner line scales.
    const box = 'absolute left-[8px] top-[20px] -bottom-[3px] w-px';
    const line = `block h-full w-full origin-top ${lit ? 'bg-lime/70' : 'bg-[#2A2A2E]'}`;
    if (reduce || !canObserve) {
        return (
            <span aria-hidden="true" className={box}>
                <span className={line} />
            </span>
        );
    }
    return <DrawnSegment box={box} line={line} delay={delay} />;
};

const DrawnSegment = ({ box, line, delay }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
    return (
        <span ref={ref} aria-hidden="true" className={box}>
            <motion.span
                data-reveal=""
                className={line}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: inView ? 1 : 0 }}
                transition={{ duration: DURATION.draw, ease: EASE, delay }}
            />
        </span>
    );
};

const Experience = () => {
    const [openEntry, setOpenEntry] = useState(null);
    const [activeEntry, setActiveEntry] = useState('current');
    const listRef = useRef(null);
    const entryRefs = useRef([]);
    const reduce = useReducedMotion();

    useEffect(() => {
        const list = listRef.current;
        if (!list) return undefined;

        let frame = 0;
        const updateActiveEntry = () => {
            frame = 0;
            const bounds = list.getBoundingClientRect();
            if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;

            const center = window.innerHeight / 2;
            const nearest = entryRefs.current
                .filter(Boolean)
                .map((entry) => ({
                    id: entry.dataset.experienceId,
                    distance: Math.abs((entry.getBoundingClientRect().top + entry.getBoundingClientRect().bottom) / 2 - center),
                }))
                .sort((a, b) => a.distance - b.distance)[0];

            if (nearest) setActiveEntry(nearest.id);
        };
        const scheduleUpdate = () => {
            if (!frame) frame = window.requestAnimationFrame(updateActiveEntry);
        };

        scheduleUpdate();
        window.addEventListener('scroll', scheduleUpdate, { passive: true });
        window.addEventListener('resize', scheduleUpdate);
        return () => {
            window.cancelAnimationFrame(frame);
            window.removeEventListener('scroll', scheduleUpdate);
            window.removeEventListener('resize', scheduleUpdate);
        };
    }, []);

    return (
        <Section id="experience" label="Experience">
            <ol ref={listRef}>
                {items.map((it, i) => {
                    const next = items[i + 1];
                    // The promotion path (intern -> associate) is the lit rung of the ladder.
                    const lit = it.state === 'current' && next?.state === 'past';
                    const study = it.state === 'study';
                    const Kind = study ? GraduationCap : Briefcase;
                    const hasDetails = it.points.length > 0 || it.tech.length > 0;
                    const isOpen = openEntry === it.state;
                    const detailsId = `experience-${it.state}-details`;
                    return (
                        <li
                            key={it.role}
                            ref={(element) => { entryRefs.current[i] = element; }}
                            data-experience-id={it.state}
                            onPointerEnter={(event) => {
                                if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
                                setOpenEntry(hasDetails ? it.state : null);
                                setActiveEntry(it.state);
                            }}
                            onPointerLeave={(event) => {
                                if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
                                if (event.relatedTarget?.closest?.('[data-experience-id]')) return;
                                setOpenEntry(null);
                            }}
                            className="relative pb-16 pl-10 last:pb-0 md:pl-12"
                        >
                            <Node state={it.state} active={activeEntry === it.state} />
                            {next && <Segment lit={lit} delay={0.15} />}

                            <Reveal delay={staggerDelay(i)} className="grid gap-4 md:grid-cols-[200px_1fr] md:gap-10">
                                {/* Meta: when and where. */}
                                <div>
                                    <p className={`label ${activeEntry === it.state ? 'text-ink' : ''}`}>{it.when}</p>
                                    <p className="mt-3 flex items-start gap-2 text-[15px] font-medium text-ink/80">
                                        <Kind className="mt-1 shrink-0 text-faint" />
                                        {it.company}
                                    </p>
                                    {/* The degree's second line is a grade, not a place: indent it, no pin. */}
                                    <p className={`flex items-start gap-2 text-[14px] text-body ${study ? 'pl-6' : ''}`}>
                                        {!study && <MapPin className="mt-1 shrink-0 text-faint" />}
                                        {it.where}
                                    </p>
                                </div>

                                {/* The story: role, one-line summary, proof, stack. */}
                                <div>
                                    <h3 className={`${study ? 'text-[20px]' : 'text-[22px] md:text-[24px]'}`}>
                                        {hasDetails ? (
                                            <button
                                                type="button"
                                                aria-expanded={isOpen}
                                                aria-controls={detailsId}
                                                onClick={(event) => {
                                                    const hoverPointer = event.nativeEvent.pointerType === 'mouse' || event.nativeEvent.pointerType === 'pen';
                                                    setOpenEntry(hoverPointer ? it.state : (isOpen ? null : it.state));
                                                    setActiveEntry(it.state);
                                                }}
                                                className="flex min-h-11 w-full items-center text-left text-ink hover:text-white focus-visible:text-white"
                                            >
                                                {it.role}
                                            </button>
                                        ) : it.role}
                                    </h3>
                                    <p className="mt-3 max-w-[42rem] text-[16px] text-ink/90">{it.summary}</p>
                                    {hasDetails && (
                                        <motion.div
                                            id={detailsId}
                                            aria-hidden={!isOpen}
                                            initial={false}
                                            animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                                            transition={{ duration: reduce ? 0 : 0.42, ease: EASE }}
                                            className="overflow-hidden"
                                        >
                                            <div className="pt-4">
                                                {it.points.length > 0 && (
                                                    <ul className="max-w-[42rem] space-y-3">
                                                        {it.points.map((p) => (
                                                            <li key={p} className="relative pl-5 text-[16px] before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2.5 before:bg-faint">
                                                                {p}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                )}
                                                {it.tech.length > 0 && (
                                                    <div className="mt-5 flex flex-wrap gap-1.5">
                                                        {it.tech.map((t) => (
                                                            <span key={t} className="pill">{t}</span>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </motion.div>
                                    )}
                                </div>
                            </Reveal>
                        </li>
                    );
                })}
            </ol>
        </Section>
    );
};

export default Experience;
