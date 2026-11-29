import React, { useEffect, useRef } from 'react';
import { useMediaQuery } from '../motion';

// Mouse or trackpad only, and only when motion is welcome.
const QUERY = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

/** The glow itself. Moves by writing to the DOM once per frame, so React never re-renders. */
const Glow = () => {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        let frame = 0;
        let x = 0;
        let y = 0;
        const paint = () => {
            frame = 0;
            el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
            el.style.opacity = '1';
        };
        const hide = () => {
            cancelAnimationFrame(frame);
            frame = 0;
            el.style.opacity = '0';
        };
        const onPointer = (e) => {
            // Touch on a hybrid laptop: put the glow away.
            if (e.pointerType === 'touch') {
                hide();
                return;
            }
            x = e.clientX;
            y = e.clientY;
            if (!frame) frame = requestAnimationFrame(paint);
        };
        const root = document.documentElement;
        window.addEventListener('pointermove', onPointer, { passive: true });
        window.addEventListener('pointerdown', onPointer, { passive: true });
        window.addEventListener('blur', hide);
        root.addEventListener('pointerleave', hide);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('pointermove', onPointer);
            window.removeEventListener('pointerdown', onPointer);
            window.removeEventListener('blur', hide);
            root.removeEventListener('pointerleave', hide);
        };
    }, []);

    return <div ref={ref} aria-hidden="true" className="cursor-glow" />;
};

const CursorGlow = () => (useMediaQuery(QUERY) ? <Glow /> : null);

export default CursorGlow;
