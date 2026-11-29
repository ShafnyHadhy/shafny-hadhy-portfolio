import React from 'react';
import { ArrowUp } from 'lucide-react';

// A button, not an anchor: /projects has no #top section. Focus moves up with the view
// (smooth scrolling is skipped under reduced motion).
const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('main')?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
};

const Footer = () => (
    <footer className="border-t border-line">
        {/* The closing word: the name set across the page, with the logo's lime dot. Decorative. */}
        <div className="wrap overflow-hidden pt-14 md:pt-20">
            <p
                aria-hidden="true"
                className="close-name select-none whitespace-nowrap pb-[0.14em] font-heading font-bold leading-[0.9] tracking-[-0.045em] text-ink"
            >
                Shafny Hadhy<span className="text-lime">.</span>
            </p>
        </div>
        <div className="wrap flex flex-col gap-2 py-6 text-[13px] text-body sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Shafny Hadhy</p>
            <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
                <p>Colombo, Sri Lanka</p>
                <button type="button" onClick={toTop} className="press lift group inline-flex min-h-[44px] items-center gap-2 hover:text-white focus-visible:text-white">
                    Back to top
                    <ArrowUp className="transition-[transform,color] duration-150 motion-safe:group-hover:-translate-y-0.5 group-hover:text-lime motion-safe:group-focus-visible:-translate-y-0.5 group-focus-visible:text-lime" />
                </button>
            </div>
        </div>
    </footer>
);

export default Footer;
