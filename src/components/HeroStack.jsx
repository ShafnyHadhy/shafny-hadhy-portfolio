import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Reveal } from './ui';
import { DURATION, EASE, VIEWPORT, canObserve } from '../motion';




/**
 * The hero's signature: the path through a full-stack app, drawn as a rail with a node per layer
 * (the same visual language as the experience timeline). Vertical beside the headline on large
 * screens, horizontal under the buttons below that. The rail draws once, top to bottom.
 */
const layers = [
    { name: 'Frontend', tech: ['React', 'Next.js'] },
    { name: 'Backend', tech: ['Laravel', 'Node.js'] },
    { name: 'Database', tech: ['MySQL', 'PostgreSQL'] },
];

const START = 0.4; // seconds: as the second headline line settles
const STEP = 0.25; // seconds between one layer and the next

/** One orientation of the lit line from a node to the next: a track, and the lime line drawn over it. */
const Line = ({ axis, delay, className }) => {
    const reduce = useReducedMotion();
    const lit = `block h-full w-full bg-lime/50 ${axis === 'scaleY' ? 'origin-top' : 'origin-left'}`;
    return (
        <span aria-hidden="true" className={`absolute bg-dot ${className}`}>
            {reduce || !canObserve ? (
                <span className={lit} />
            ) : (
                <motion.span
                    data-reveal=""
                    className={lit}
                    initial={{ [axis]: 0 }}
                    whileInView={{ [axis]: 1 }}
                    viewport={VIEWPORT}
                    transition={{ duration: DURATION.reveal, ease: EASE, delay }}
                />
            )}
        </span>
    );
};

const HeroStack = ({ className = '' }) => (
    <ul aria-label="Core stack" className={`hero-stack relative isolate grid grid-cols-3 gap-x-4 lg:flex lg:flex-col ${className}`}>
        {layers.map(({ name, tech }, i) => {
            const delay = START + i * STEP;
            const last = i === layers.length - 1;
            return (
                <li key={name} className={`relative pt-6 lg:pl-9 lg:pt-0 ${last ? '' : 'lg:flex-1 lg:pb-8'}`}>
                    {/* The segments reach from this node to the next one. */}
                    {!last && (
                        <>
                            {/* Hidden by wrapper, so the line itself never fights a display utility. */}
                            <span className="lg:hidden">
                                <Line axis="scaleX" delay={delay} className="left-[11px] top-[5px] h-px w-[calc(100%+5px)]" />
                            </span>
                            <span className="hidden lg:inline">
                                <Line axis="scaleY" delay={delay} className="-bottom-px left-[5px] top-[12px] w-px" />
                            </span>
                        </>
                    )}
                    <Reveal variant="in" delay={delay}>
                        <span aria-hidden="true" className="absolute left-0 top-0 flex h-[11px] w-[11px] items-center justify-center rounded-full border border-lime/50">
                            <span className="h-[5px] w-[5px] rounded-full bg-lime" />
                        </span>
                        <p className="font-sans text-[11px] font-medium uppercase leading-[11px] tracking-[0.14em] text-body sm:tracking-label">
                            {name}
                        </p>
                        <p className="mt-2 flex flex-col font-heading text-[16px] font-semibold leading-[1.45] tracking-[-0.01em] text-ink max-[359px]:text-[14px] sm:flex-row sm:flex-wrap sm:gap-x-3 lg:text-[18px]">
                            {tech.map((t) => (
                                <span key={t}>{t}</span>
                            ))}
                        </p>
                    </Reveal>
                </li>
            );
        })}
    </ul>
);

export default HeroStack;
