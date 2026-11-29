import React, { useState } from 'react';
import { Check, Copy, FileText, Mail } from 'lucide-react';
import { SiGithub, SiLinkedin } from 'react-icons/si';
import { Reveal, Section, ExternalArrow } from './ui';
import { staggerDelay } from '../motion';

const emailAddress = 'shafnyhadhy@gmail.com';

const roles = [
    'Associate Software Engineer',
    'Junior Full-Stack Developer',
    'Associate Backend Engineer',
    'Software Engineer Intern',
];

const channels = [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shafnyhadhy', icon: <SiLinkedin size={18} aria-hidden="true" /> },
    { label: 'GitHub', href: 'https://github.com/ShafnyHadhy', icon: <SiGithub size={18} aria-hidden="true" /> },
    { label: 'Resume (PDF)', href: '/resume.pdf', icon: <FileText size={18} /> },
];

// Copy and Check share one spot, so the confirmation cross-fades in place.
const CopyIcon = ({ done }) => (
    <span className="relative h-[18px] w-[18px] transition-transform duration-150 group-hover:scale-110 group-focus-visible:scale-110">
        <Copy size={18} className={`absolute inset-0 transition-[opacity,transform] duration-200 ${done ? 'scale-50 opacity-0' : ''}`} />
        <Check size={18} className={`absolute inset-0 text-lime transition-[opacity,transform] duration-200 ${done ? '' : 'scale-50 opacity-0'}`} />
    </span>
);

const Contact = () => {
    const [copied, setCopied] = useState(false);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(emailAddress);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${emailAddress}`;
        }
    };

    return (
        <Section id="contact" label="Contact">
            <Reveal>
                <h3 className="max-w-[40rem] text-balance text-[32px] md:text-[44px]">Open to software engineering opportunities.</h3>
                <p className="mt-5 max-w-[36rem] text-[16px]">
                    Based in Colombo, Sri Lanka. Email is the best way to reach me—my resume, GitHub, and LinkedIn are
                    linked below.
                </p>

                <ul className="mt-8 grid max-w-[40rem] grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                    {roles.map((r) => (
                        <li key={r} className="flex items-center gap-3 text-[16px] text-ink">
                            <span aria-hidden="true" className="h-px w-3 shrink-0 bg-lime" />
                            {r}
                        </li>
                    ))}
                </ul>
            </Reveal>

            <Reveal className="mt-14">
                <a
                    href={`mailto:${emailAddress}`}
                    className="press-wide group inline-flex max-w-full flex-col items-start gap-3 py-2 font-heading text-[clamp(1.75rem,4.2vw,3.25rem)] font-semibold leading-[1.05] tracking-head text-ink sm:flex-row sm:items-center sm:gap-4"
                >
                    <Mail size={24} className="shrink-0 text-faint transition-colors duration-150 group-hover:text-lime group-focus-visible:text-lime" />
                    <span className="min-w-0 break-all underline decoration-transparent decoration-2 underline-offset-8 transition-colors duration-150 group-hover:decoration-lime">
                        {emailAddress}
                    </span>
                </a>
                <div className="mt-6">
                    <button type="button" onClick={copy} className="btn-outline group min-h-[44px] w-full sm:w-auto">
                        <CopyIcon done={copied} />
                        <span aria-live="polite">{copied ? 'Copied' : 'Copy email address'}</span>
                    </button>
                </div>
            </Reveal>

            <ul className="mt-14 max-w-[36rem]">
                {channels.map(({ label, href, icon }, i) => (
                    <Reveal as="li" key={label} delay={staggerDelay(i)} className="border-t border-line last:border-b">
                        <a
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            className="press-wide group -mx-4 flex min-h-[56px] items-center justify-between rounded-md px-4 text-[16px] text-body hover:bg-hover hover:text-white"
                        >
                            <span className="flex items-center gap-3">
                                <span className="shrink-0 text-faint transition-colors duration-150 group-hover:text-lime group-focus-visible:text-lime">{icon}</span>
                                {label}
                            </span>
                            <ExternalArrow className="text-faint group-hover:text-lime group-focus-visible:text-lime" />
                        </a>
                    </Reveal>
                ))}
            </ul>
        </Section>
    );
};

export default Contact;
