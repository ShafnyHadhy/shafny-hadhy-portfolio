import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Reveal, Section, ExternalArrow, GitHubIcon } from './ui';
import { staggerDelay } from '../motion';

// Back to where the visitor came from (filter and position intact); the project list otherwise.
const BackLink = ({ className = '' }) => {
    const fromHome = useLocation().state?.from === '/';
    return (
        <Link
            to={fromHome ? '/' : '/projects'}
            state={{ restore: true }}
            className={`press-wide group inline-flex min-h-[44px] items-center gap-2 text-[14px] text-body hover:text-white focus-visible:text-white ${className}`}
        >
            <ArrowLeft className="transition-transform duration-150 motion-safe:group-hover:-translate-x-1 motion-safe:group-focus-visible:-translate-x-1" />
            {fromHome ? 'Back to home' : 'Back to all projects'}
        </Link>
    );
};

/** Label and value rows, separated by hairlines. */
const Facts = ({ facts }) => (
    <dl className="max-w-[42rem]">
        {facts.map(([term, value]) => (
            <div key={term} className="grid gap-1 border-t border-line py-4 last:border-b sm:grid-cols-[160px_1fr] sm:items-baseline sm:gap-6">
                <dt className="label">{term}</dt>
                <dd className="text-[16px] text-ink">{value}</dd>
            </div>
        ))}
    </dl>
);

const Groups = ({ groups }) => (
    <div className="grid max-w-[42rem] gap-10">
        {groups.map(({ heading, text, items }) => (
            <div key={heading}>
                <h3 className="text-[22px] md:text-[24px]">{heading}</h3>
                {text && <p className="mt-3 text-[16px]">{text}</p>}
                {items && (
                    <ul className="mt-4 space-y-3">
                        {items.map((item) => (
                            <li key={item} className="relative pl-5 text-[16px] before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2.5 before:bg-faint">
                                {item}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        ))}
    </div>
);

/** A genuine screenshot, or a clearly empty slot waiting for one. */
const Shot = ({ src, alt, caption }) => (
    <figure>
        {src ? (
            <img src={src} alt={alt} width="1440" height="900" loading="lazy" decoding="async" className="aspect-[16/10] w-full rounded-lg border border-line object-cover object-top" />
        ) : (
            <div className="flex aspect-[16/10] w-full items-center justify-center rounded-lg border border-dashed border-[#3F3F46] bg-surface px-6 text-center text-[14px] text-faint">
                Screenshot not yet added
            </div>
        )}
        <figcaption className="label mt-3 leading-[1.6]">{caption}</figcaption>
    </figure>
);

const Block = ({ text, facts, groups, note, screenshots }) => (
    <Reveal className="flex flex-col gap-8">
        {text && (
            <div className="max-w-[42rem] space-y-4">
                {text.map((p) => (
                    <p key={p} className="text-[18px] leading-[1.6] text-ink">
                        {p}
                    </p>
                ))}
            </div>
        )}
        {facts && <Facts facts={facts} />}
        {groups && <Groups groups={groups} />}
        {note && <p className="max-w-[42rem] border-l-2 border-lime pl-4 text-[15px]">{note}</p>}
        {screenshots && (
            <div className="grid gap-10">
                {screenshots.map((shot, i) => (
                    <Reveal key={shot.caption} delay={staggerDelay(i)}>
                        <Shot {...shot} />
                    </Reveal>
                ))}
            </div>
        )}
    </Reveal>
);

const CaseStudy = ({ study }) => {
    // A new page: start at the top, with keyboard and screen-reader focus on its content.
    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        document.getElementById('main')?.focus({ preventScroll: true });
    }, [study.slug]);

    return (
        <article>
            <header className="pb-16 pt-28 md:pb-24 md:pt-36">
                <div className="wrap">
                    <BackLink className="mb-6" />
                    <Reveal onLoad>
                        <p className="label label-dash">Case study</p>
                        <h1 className="mt-6 break-words text-[44px] leading-none md:text-[72px]">
                            {study.title}
                            <span className="text-lime">.</span>
                        </h1>
                        <p className="mt-6 max-w-[38rem] text-[18px] md:text-[20px]">{study.summary}</p>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            {study.links.map(({ label, href, kind }) => (
                                <a
                                    key={href}
                                    href={href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn-outline group min-h-[48px] border-[#3F3F46] hover:border-[#52525B] focus-visible:border-[#52525B]"
                                >
                                    {kind === 'github' && <GitHubIcon />}
                                    {label}
                                    <ExternalArrow className="text-faint group-hover:text-lime group-focus-visible:text-lime" />
                                </a>
                            ))}
                        </div>
                        {study.linkNote && <p className="mt-4 text-[14px] text-faint">{study.linkNote}</p>}
                    </Reveal>
                </div>
            </header>

            {study.sections.map(({ id, label, ...block }) => (
                <Section key={id} id={id} label={label}>
                    <Block {...block} />
                </Section>
            ))}

            <div className="border-t border-line py-10">
                <div className="wrap">
                    <BackLink />
                </div>
            </div>
        </article>
    );
};

export default CaseStudy;
