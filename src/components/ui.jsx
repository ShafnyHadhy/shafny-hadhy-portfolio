import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { DISTANCE, DURATION, EASE, VIEWPORT, canObserve, fadeIn, fadeUp } from '../motion';

/**
 * Reveal once: fade-up (default) or a plain fade (variant="in"). On load (hero) or when scrolled
 * into view. Static under reduced motion. `data-reveal` lets CSS force it visible (keyboard focus,
 * print, reduced motion switched on mid-visit).
 */
export const Reveal = ({
    as = 'div', variant = 'up', children, className = '', delay = 0, duration = DURATION.reveal, distance = DISTANCE,
    onLoad = false, ...rest
}) => {
    const reduce = useReducedMotion();
    if (reduce || (!onLoad && !canObserve)) {
        const Plain = as;
        return <Plain className={className} {...rest}>{children}</Plain>;
    }
    const Tag = motion[as];
    return (
        <Tag
            data-reveal=""
            className={className}
            variants={variant === 'in' ? fadeIn : fadeUp(distance)}
            initial="hidden"
            {...(onLoad ? { animate: 'shown' } : { whileInView: 'shown', viewport: VIEWPORT })}
            transition={{ duration, ease: EASE, delay }}
            {...rest}
        >
            {children}
        </Tag>
    );
};

/** Section shell: lime-dashed label in the left column, content on the right. */
export const Section = ({ id, label, children, className = '', spacing = 'py-[90px] md:py-[140px]' }) => (
    <section id={id} aria-labelledby={`${id}-label`} className={`border-t border-line ${spacing} ${className}`}>
        <div className="wrap grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 lg:grid-cols-[190px_minmax(0,1fr)]">
            <div className="md:col-span-3 lg:col-span-1">
                <Reveal variant="in">
                    <h2 id={`${id}-label`} className="label label-dash md:sticky md:top-24">{label}</h2>
                </Reveal>
            </div>
            <div className="md:col-span-9 lg:col-span-1">{children}</div>
        </div>
    </section>
);

/** Directional arrow for in-site actions. */
export const Arrow = ({ className = '' }) => <ArrowRight className={`shrink-0 ${className}`} />;

/** Marks a link that opens in a new tab. Moves up and right when its `group` is hovered or focused. */
export const ExternalArrow = ({ className = '' }) => (
    <ArrowUpRight
        className={`shrink-0 transition-[transform,color] duration-150 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5 motion-safe:group-focus-visible:-translate-y-0.5 motion-safe:group-focus-visible:translate-x-0.5 ${className}`}
    />
);

export const GitHubIcon = ({ className = '' }) => (
    <SiGithub aria-hidden="true" size={16} className={`shrink-0 ${className}`} />
);
