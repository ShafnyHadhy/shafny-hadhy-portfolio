import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SiGithub } from 'react-icons/si';

const EASE = [0.22, 1, 0.36, 1];

/** Fade-up once: 0.5s, 14px, ease-out. On load (hero) or when scrolled into view. Static under reduced motion. */
export const Reveal = ({ as = 'div', children, className = '', delay = 0, duration = 0.5, distance = 14, onLoad = false, ...rest }) => {
    const reduce = useReducedMotion();
    if (reduce) {
        const Plain = as;
        return <Plain className={className} {...rest}>{children}</Plain>;
    }
    const Tag = motion[as];
    const target = { opacity: 1, y: 0 };
    return (
        <Tag
            className={className}
            initial={{ opacity: 0, y: distance }}
            {...(onLoad ? { animate: target } : { whileInView: target, viewport: { once: true, amount: 'some' } })}
            transition={{ duration, ease: EASE, delay }}
            {...rest}
        >
            {children}
        </Tag>
    );
};

/** Section shell: lime-dashed label in the left column, content on the right. */
export const Section = ({ id, label, children, className = '' }) => (
    <section id={id} aria-labelledby={`${id}-label`} className={`border-t border-line py-[90px] md:py-[140px] ${className}`}>
        <div className="wrap grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-3">
                <Reveal>
                    <h2 id={`${id}-label`} className="label label-dash md:sticky md:top-24">{label}</h2>
                </Reveal>
            </div>
            <div className="md:col-span-9">{children}</div>
        </div>
    </section>
);

/** Directional arrow for in-site actions. */
export const Arrow = ({ className = '' }) => <ArrowRight className={`shrink-0 ${className}`} />;

/** Marks a link that opens in a new tab. Moves up and right when its `group` is hovered or focused. */
export const ExternalArrow = ({ className = '' }) => (
    <ArrowUpRight
        className={`shrink-0 transition-[transform,color] duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5 ${className}`}
    />
);

export const GitHubIcon = ({ className = '' }) => (
    <SiGithub aria-hidden="true" size={16} className={`shrink-0 ${className}`} />
);
