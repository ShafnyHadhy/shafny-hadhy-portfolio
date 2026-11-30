/**
 * Motion foundation: the one place for timing, easing, reveal variants and media queries.
 *
 * - Entrances (reveal, stagger, menu) use Framer Motion with the values below.
 * - Hover and tap feedback is CSS (.btn, .press, .press-wide, .lift in index.css): it needs no
 *   JavaScript and follows the pointer media queries.
 */
import { useCallback, useSyncExternalStore } from 'react';

export const EASE = [0.22, 1, 0.36, 1];

/** Seconds. */
export const DURATION = {
    menu: 0.2,
    reveal: 0.5,
    mask: 0.7, // hero headline lines
    draw: 0.9, // experience timeline rail
    dialogIn: 0.24,
    dialogOut: 0.16, // leaving is quicker than arriving
};

/** Pixels a fade-up travels. */
export const DISTANCE = 14;

const STAGGER_STEP = 0.06;
const STAGGER_CAP = 3;

/**
 * Delay for the item at `index` in a group. Capped, so the tenth row of a list never waits
 * longer than the fourth (each item still triggers only when it scrolls into view).
 */
export const staggerDelay = (index) => Math.min(index, STAGGER_CAP) * STAGGER_STEP;

export const fadeIn = {
    hidden: { opacity: 0 },
    shown: { opacity: 1 },
};

export const fadeUp = (distance = DISTANCE) => ({
    hidden: { opacity: 0, y: distance },
    shown: { opacity: 1, y: 0 },
});

/**
 * Project dialog. The parent sets the state name and the children follow: the backdrop fades,
 * the panel rises, then its content settles.
 */
export const dialogMotion = {
    backdrop: {
        hidden: { opacity: 0 },
        shown: { opacity: 1, transition: { duration: DURATION.dialogIn, ease: EASE } },
        exit: { opacity: 0, transition: { duration: DURATION.dialogOut, ease: EASE } },
    },
    panel: {
        hidden: { y: 20 },
        shown: { y: 0, transition: { duration: DURATION.dialogIn, ease: EASE } },
        exit: { y: 12, transition: { duration: DURATION.dialogOut, ease: EASE } },
    },
    content: {
        hidden: { opacity: 0, y: 8 },
        shown: { opacity: 1, y: 0, transition: { duration: 0.28, ease: EASE, delay: 0.08 } },
    },
};

/** Reveal once, when the element is at least 40px inside the bottom of the viewport. */
export const VIEWPORT = { once: true, amount: 'some', margin: '0px 0px -40px 0px' };

/** Without IntersectionObserver nothing could trigger a reveal, so content is rendered static. */
export const canObserve = typeof window !== 'undefined' && 'IntersectionObserver' in window;

/** A media query that stays current when the setting or input device changes. */
export const useMediaQuery = (query) => {
    const subscribe = useCallback(
        (onChange) => {
            const list = window.matchMedia(query);
            list.addEventListener('change', onChange);
            return () => list.removeEventListener('change', onChange);
        },
        [query]
    );
    return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
};
