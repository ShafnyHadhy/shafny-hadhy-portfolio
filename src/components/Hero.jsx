import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Reveal, Arrow, GitHubIcon } from './ui';
import { DURATION, EASE } from '../motion';

/**
 * A word (or phrase) that rises out of its own clipped mask, once, on load.
 * The padding/negative margin pairs enlarge the clip box without moving the text: the bottom keeps
 * descenders (p, y, g) inside at line-height 1; the sides keep edge glyphs (the final "k") whole,
 * because negative letter-spacing pulls the box in tighter than the last letter.
 */
const Mask = ({ children, delay, className = '' }) => {
    const reduce = useReducedMotion();
    return (
        <span className={`inline-block overflow-hidden px-[0.08em] -mx-[0.08em] pb-[0.14em] -mb-[0.14em] align-bottom ${className}`}>
            {reduce ? (
                <span className="inline-block">{children}</span>
            ) : (
                <motion.span
                    data-reveal=""
                    className="inline-block will-change-transform"
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: DURATION.mask, ease: EASE, delay }}
                >
                    {children}
                </motion.span>
            )}
        </span>
    );
};

// The grey sentence is set as two fixed lines so each can rise on its own, at every width.
const TAGLINE = ['Building web apps that', 'solve real problems.'];

// Lines rise 80ms apart; the rest follows from ~halfway through the last line (0.24 + 0.35).
const AFTER = 0.58;

const Hero = () => (
    <section id="top" aria-labelledby="hero-title" className="flex min-h-[100svh] items-center pb-16 pt-24 sm:pt-[110px] md:pb-24 md:pt-28">
        <div className="wrap">
            <Reveal onLoad duration={0.52} distance={12}>
                <p className="label label-dash">Shafny Hadhy — Colombo, Sri Lanka</p>
            </Reveal>

            <h1 id="hero-title" className="mt-6 text-[48px] leading-none sm:mt-8 md:text-[72px]">
                <span className="block text-white">
                    <Mask delay={0}>Full-Stack</Mask>
                    <br className="md:hidden" />
                    <span className="hidden md:inline"> </span>
                    <Mask delay={0.08} className="text-lime text-[56px] leading-none md:text-[72px]">Developer.</Mask>
                </span>
                <span className="mt-2 block text-[clamp(28px,8vw,32px)] leading-[1.15] text-grey md:mt-0 md:text-[72px] md:leading-none">
                    {TAGLINE.map((line, i) => (
                        <React.Fragment key={line}>
                            <span className="block">
                                <Mask delay={0.16 + i * 0.08}>{line}</Mask>
                            </span>{' '}
                        </React.Fragment>
                    ))}
                </span>
            </h1>

            <Reveal onLoad delay={AFTER} duration={0.52} distance={12}>
                <p className="mt-6 max-w-[38rem] text-[17px] sm:mt-8 md:text-[18px]">
                    Associate Software Engineer in Colombo, Sri Lanka, working with React, Next.js, Laravel, and
                    Node.js. I build frontend interfaces, backend APIs, and database-driven features for applications
                    used in day-to-day workflows.
                </p>
            </Reveal>

            <div className="mt-6 flex flex-col gap-3 sm:mt-10 sm:flex-row">
                <Reveal onLoad delay={AFTER + 0.06} duration={0.52} distance={12} className="flex">
                    <a href="#work" className="btn-primary group min-h-[48px] w-full sm:min-h-[44px] sm:w-auto">
                        View work
                        <Arrow className="transition-transform duration-150 group-hover:translate-x-1 group-focus-visible:translate-x-1" />
                    </a>
                </Reveal>
                <Reveal onLoad delay={AFTER + 0.12} duration={0.52} distance={12} className="flex">
                    <a href="https://github.com/ShafnyHadhy" target="_blank" rel="noreferrer" className="btn-outline group min-h-[48px] w-full border-[#3F3F46] hover:border-[#52525B] sm:min-h-[44px] sm:w-auto">
                        <GitHubIcon className="transition-transform duration-150 group-hover:scale-110 group-focus-visible:scale-110" />
                        GitHub
                    </a>
                </Reveal>
            </div>
        </div>
    </section>
);

export default Hero;
