import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Reveal, Arrow, ExternalArrow, GitHubIcon } from './ui';
import HeroStack from './HeroStack';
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
const TAGLINE = ['Building web apps that solve real problems.'];

// Choreography: name, then the four headline lines 80ms apart, then the copy and buttons while the
// last line is still settling. All text has started by 0.45s.
const COPY = 0.36;
const ACTIONS = 0.44;

const Hero = () => (
    <section id="top" aria-labelledby="hero-title" className="flex min-h-[100svh] items-center pb-16 pt-24 md:pb-24 md:pt-28">
        <div className="wrap">
            {/* Who: the name leads, the place follows (on its own line when there is no room). */}
            <Reveal onLoad variant="in" className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <p className="flex items-center gap-3 font-heading text-[17px] font-semibold tracking-[-0.01em] text-ink md:text-[19px]">
                    <span aria-hidden="true" className="h-0.5 w-6 bg-lime" />
                    Shafny Hadhy
                </p>
                <p className="label pl-9 sm:pl-0">Colombo, Sri Lanka</p>
            </Reveal>

            <div className="mt-6 md:mt-10 lg:grid lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-9">
                    {/* What: the role is the display line; the sentence under it is clearly secondary. */}
                    <h1
                        id="hero-title"
                        className="text-[clamp(54px,17vw,72px)] leading-[0.95] md:text-[clamp(60px,min(11vw,13vh),108px)] lg:text-[clamp(60px,min(8.6vw,13vh),108px)]"
                    >
                        <span className="block text-white">
                            <Mask delay={0}>Full-Stack</Mask>
                        </span>{' '}
                        <span className="block text-lime">
                            <Mask delay={0.08}>Developer.</Mask>
                        </span>{' '}
                        <span className="mt-4 block text-[clamp(22px,6.4vw,26px)] leading-[1.25] tracking-[-0.02em] text-grey md:mt-5 md:text-[32px] lg:text-[34px]">
                            {TAGLINE.map((line, i) => (
                                <React.Fragment key={line}>
                                    <span className="block">
                                        <Mask delay={0.16 + i * 0.08}>{line}</Mask>
                                    </span>{' '}
                                </React.Fragment>
                            ))}
                        </span>
                    </h1>

                    <Reveal onLoad delay={COPY}>
                        <p className="mt-4 max-w-[35rem] text-[16px] md:mt-4 md:text-[17px]">
                            <span className="font-medium text-ink">Associate Software Engineer</span> in Colombo, Sri
                            Lanka, working with React, Next.js, Laravel, and Node.js. I build frontend interfaces,
                            backend APIs, and database-driven features for applications used in day-to-day workflows.
                        </p>
                    </Reveal>

                    {/* Side by side at every width, the primary action wider. */}
                    <Reveal onLoad delay={ACTIONS} className="mt-6 grid grid-cols-[3fr_2fr] gap-3 sm:flex md:mt-9">
                        <a href="#work" className="btn-primary group min-h-[48px] whitespace-nowrap px-4 hover:bg-lime focus-visible:bg-lime md:min-h-[52px] md:px-7">
                            View work
                            <Arrow className="transition-transform duration-150 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
                        </a>
                        <a href="https://github.com/ShafnyHadhy" target="_blank" rel="noreferrer" className="btn-outline group min-h-[48px] whitespace-nowrap border-[#3F3F46] px-4 hover:border-[#52525B] focus-visible:border-[#52525B] md:min-h-[52px] md:px-6">
                            <GitHubIcon className="transition-transform duration-150 motion-safe:group-hover:scale-110 motion-safe:group-focus-visible:scale-110" />
                            GitHub
                            <ExternalArrow className="text-faint group-hover:text-lime group-focus-visible:text-lime max-[359px]:hidden" />
                        </a>
                    </Reveal>
                </div>

                {/* How: beside the headline on large screens (spanning headline to buttons), below it otherwise. */}
                <HeroStack className="mt-12 border-t border-line pt-8 md:mt-16 lg:col-span-3 lg:mb-1 lg:mt-3 lg:border-t-0 lg:pt-0" />
            </div>
        </div>
    </section>
);

export default Hero;
