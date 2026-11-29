/**
 * Remembers where a visitor was in a project list (filter and scroll position), so that coming back
 * from a case study does not start them again at the top. Held in memory only: a reload starts fresh.
 *
 * A page is restored on browser Back/Forward, or when a link asks for it with
 * `state={{ restore: true }}`. Any other visit starts clean.
 */
import { useLayoutEffect, useState } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const memory = new Map(); // pathname -> { filter, y }

const keyFor = (pathname) => pathname.replace(/\/+$/, '').toLowerCase() || '/';

/** What was remembered for this page, if this visit is a return to it. Decided once, on mount. */
const useReturning = () => {
    const { pathname, state } = useLocation();
    const type = useNavigationType();
    const [saved] = useState(() => {
        const entry = memory.get(keyFor(pathname));
        return entry && (type === 'POP' || state?.restore) ? { ...entry } : null;
    });
    return saved;
};

/** The list filter, restored on return and remembered as it changes. */
export const useRememberedFilter = () => {
    const { pathname } = useLocation();
    const saved = useReturning();
    const [filter, setFilter] = useState(saved?.filter ?? 'All');
    useLayoutEffect(() => {
        const key = keyFor(pathname);
        memory.set(key, { ...memory.get(key), filter });
    }, [pathname, filter]);
    return [filter, setFilter];
};

/**
 * For the page that holds a list: puts the scroll position back on return and keeps recording it.
 * Returns true if this visit restored a position, so the page can skip its own initial scrolling.
 */
export const useRememberedScroll = () => {
    const { pathname } = useLocation();
    const saved = useReturning();
    const y = saved?.y;

    // Layout effects: they run before the browser paints, and their cleanup runs before the next
    // page can move the scroll position.
    useLayoutEffect(() => {
        if (y !== undefined) window.scrollTo({ top: y, left: 0, behavior: 'instant' });
    }, [y]);

    useLayoutEffect(() => {
        const key = keyFor(pathname);
        // A fresh visit starts at the top, whatever was remembered from an earlier one.
        memory.set(key, { ...memory.get(key), y: y ?? 0 });
        const record = () => {
            // The address changes before the old page is gone; ignore scrolling in that gap.
            if (keyFor(window.location.pathname) !== key) return;
            memory.set(key, { ...memory.get(key), y: window.scrollY });
        };
        window.addEventListener('scroll', record, { passive: true });
        return () => window.removeEventListener('scroll', record);
    }, [pathname, y]);

    return y !== undefined;
};
