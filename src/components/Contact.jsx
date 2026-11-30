import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, FileText, Mail, TriangleAlert } from 'lucide-react';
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

// One entry per state of the copy button.
const COPY_STATES = {
    idle: { label: 'Copy email address', Icon: Copy, tone: '', message: '' },
    copied: { label: 'Copied', Icon: Check, tone: 'text-lime', message: 'Email address copied.' },
    failed: {
        label: 'Copy failed',
        Icon: TriangleAlert,
        tone: 'text-ink',
        message: 'Copying is blocked in this browser. The address above is selected, so you can copy it yourself.',
    },
};

/** Clipboard API first; the older command covers insecure origins and denied permission. */
const writeClipboard = async (text) => {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        const previous = document.activeElement;
        const field = document.createElement('textarea');
        field.value = text;
        field.setAttribute('readonly', '');
        field.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
        document.body.appendChild(field);
        field.select();
        let ok = false;
        try {
            ok = document.execCommand('copy');
        } catch {
            ok = false;
        }
        field.remove();
        previous?.focus?.({ preventScroll: true });
        return ok;
    }
};

// Every icon and label sits in the same spot, so states cross-fade and the button never resizes.
const swap = (on) => `[grid-area:1/1] transition-[opacity,transform,visibility] duration-200 ${on ? '' : 'invisible scale-75 opacity-0'}`;

const Contact = () => {
    const [status, setStatus] = useState('idle');
    const addressRef = useRef(null);
    const timer = useRef(0);

    useEffect(() => () => clearTimeout(timer.current), []);

    const copy = async () => {
        clearTimeout(timer.current); // a second click restarts the countdown
        const ok = await writeClipboard(emailAddress);
        if (!ok) window.getSelection()?.selectAllChildren(addressRef.current);
        setStatus(ok ? 'copied' : 'failed');
        timer.current = setTimeout(() => setStatus('idle'), ok ? 2000 : 6000);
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
                    <span ref={addressRef} className="min-w-0 break-all underline decoration-transparent decoration-2 underline-offset-8 transition-colors duration-150 group-hover:decoration-lime group-focus-visible:decoration-lime">
                        {emailAddress}
                    </span>
                </a>
                <div className="mt-6">
                    <button
                        type="button"
                        onClick={copy}
                        data-state={status}
                        className={`btn-outline group min-h-[44px] w-full sm:w-auto ${status === 'copied' ? '!border-lime' : ''}`}
                    >
                        <span aria-hidden="true" className="grid transition-transform duration-150 motion-safe:group-hover:scale-110 motion-safe:group-focus-visible:scale-110">
                            {Object.entries(COPY_STATES).map(([key, state]) => (
                                <state.Icon key={key} size={18} className={`${swap(status === key)} ${state.tone}`} />
                            ))}
                        </span>
                        <span className="grid justify-items-start">
                            {Object.entries(COPY_STATES).map(([key, { label }]) => (
                                <span key={key} className={swap(status === key)}>{label}</span>
                            ))}
                        </span>
                    </button>
                    {/* Always present so screen readers hear changes; visible only when copying fails. */}
                    <p role="status" className={status === 'failed' ? 'mt-3 max-w-[32rem] text-[14px] text-body' : 'sr-only'}>
                        {COPY_STATES[status].message}
                    </p>
                </div>
            </Reveal>

            <ul className="mt-14 max-w-[36rem]">
                {channels.map(({ label, href, icon }, i) => (
                    <Reveal as="li" key={label} delay={staggerDelay(i)} className="border-t border-line last:border-b">
                        <a
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            className="press-wide row-accent group relative -mx-4 flex min-h-[56px] [--accent-inset:1rem] items-center justify-between rounded-md px-4 text-[16px] text-body hover:bg-hover hover:text-white focus-visible:bg-hover focus-visible:text-white"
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
