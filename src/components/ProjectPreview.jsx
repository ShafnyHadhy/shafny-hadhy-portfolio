import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useMediaQuery } from '../motion';

/**
 * A screenshot card for a project list. It follows the cursor, or sits beside the row that has
 * keyboard focus. Purely supplementary: the same screenshot is in the project dialog, so nothing
 * depends on it. Escape dismisses it.
 *
 * Usage: put `data-preview-id={project.id}` on each row and render
 * <ProjectPreview listRef={listRef} projects={visibleProjects} suspended={dialogIsOpen} />.
 *
 * React re-renders only when the hovered project changes. Movement is a transform written straight
 * to the DOM in requestAnimationFrame; sizes are read when the card appears, never per frame.
 */

// Wide screens only; below this nothing is mounted or loaded.
const WIDE = '(min-width: 1024px)';
// Cursor following also needs a mouse or trackpad, with motion welcome. Keyboard focus needs
// neither: that card does not move.
const FOLLOW = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

const GAP = 28; // between the cursor and the card
const EDGE = 16; // minimum distance from the viewport edges
const TOP = 76; // stays clear of the fixed header
const ROW_GAP = 12; // between a focused row and its card, clear of the focus ring
const MIN_WIDTH = 220; // a keyboard card is shrunk to fit beside its row, but not below this
const SMOOTHING = 55; // ms time constant: about 90% of the way there in 125ms

/** One project's face: a title card, covered by the screenshot once (and if) it loads. */
const Layer = ({ project, active, instant }) => {
    const [status, setStatus] = useState(project.screenshot ? 'loading' : 'none');
    // The incoming layer fades in on top while the outgoing one stays put beneath it, so there is
    // never a dark gap between two screenshots.
    const fade = instant ? '' : active ? 'transition-opacity duration-200' : 'transition-opacity delay-200 duration-0';

    return (
        <div
            data-layer={project.id}
            data-status={status}
            className={`absolute inset-0 bg-surface ${fade} ${active ? 'z-[2] opacity-100' : 'z-[1] opacity-0'}`}
        >
            <div className="flex h-full flex-col justify-end p-6">
                <p className="label label-dash">{project.category}</p>
                <p className="mt-3 font-heading text-[24px] font-semibold leading-[1.1] tracking-head text-ink">
                    {project.title}
                </p>
                {(status === 'none' || status === 'failed') && (
                    <p className="mt-2 text-[13px] text-faint">No screenshot available</p>
                )}
            </div>
            {(status === 'loading' || status === 'loaded') && (
                <img
                    src={project.screenshot}
                    alt=""
                    width="1440"
                    height="900"
                    decoding="async"
                    draggable="false"
                    onLoad={() => setStatus('loaded')}
                    onError={() => setStatus('failed')}
                    className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-200 ${status === 'loaded' ? 'opacity-100' : 'opacity-0'}`}
                />
            )}
        </div>
    );
};

const FloatingPreview = ({ listRef, projects, suspended, follows }) => {
    const [view, setView] = useState({ id: null, visible: false, instant: true });
    // Projects whose layer (and image) has been requested: the hovered ones and their neighbours.
    const [wanted, setWanted] = useState([]);
    const boxRef = useRef(null);
    const hideRef = useRef(() => {});
    const projectsRef = useRef(projects);
    const listKey = projects.map((p) => p.id).join();

    useEffect(() => {
        projectsRef.current = projects;
    });

    useEffect(() => {
        const list = listRef.current;
        const box = boxRef.current;
        if (!list || !box) return undefined;

        let visible = false;
        let activeId = null;
        let source = 'pointer'; // who placed the card: 'pointer' or 'keyboard'
        let focused = null; // the row with keyboard focus, until dismissed or left
        let usingKeyboard = false; // was the latest input a key (rather than a click or tap)?
        let frame = 0;
        let scrollFrame = 0;
        let last = 0;
        const pointer = { x: 0, y: 0 };
        const at = { x: 0, y: 0 };
        const to = { x: 0, y: 0 };
        const bounds = { vw: 0, vh: 0, w: 0, h: 0 };

        const measure = () => {
            bounds.vw = document.documentElement.clientWidth;
            bounds.vh = window.innerHeight;
            bounds.w = box.offsetWidth;
            bounds.h = box.offsetHeight;
        };
        // Right of the cursor, flipping to the left near the edge; vertically centred and clamped.
        const aim = () => {
            const { vw, vh, w, h } = bounds;
            let x = pointer.x + GAP;
            if (x + w > vw - EDGE) x = pointer.x - GAP - w;
            to.x = Math.min(Math.max(x, EDGE), vw - w - EDGE);
            to.y = Math.max(TOP, Math.min(pointer.y - h / 2, vh - h - EDGE));
        };
        const paint = () => {
            box.style.transform = `translate3d(${at.x}px, ${at.y}px, 0)`;
        };
        const step = (now) => {
            // A frame's timestamp can predate the event that requested it, so clamp both ends.
            const k = 1 - Math.exp(-Math.min(Math.max(now - last, 8), 64) / SMOOTHING);
            last = now;
            at.x += (to.x - at.x) * k;
            at.y += (to.y - at.y) * k;
            const settled = Math.abs(to.x - at.x) < 0.5 && Math.abs(to.y - at.y) < 0.5;
            if (settled) {
                at.x = to.x;
                at.y = to.y;
            }
            paint();
            frame = settled ? 0 : requestAnimationFrame(step);
        };
        const glide = () => {
            aim();
            if (frame) return;
            last = performance.now();
            frame = requestAnimationFrame(step);
        };

        const hide = () => {
            cancelAnimationFrame(frame);
            frame = 0;
            if (!visible) return;
            visible = false;
            activeId = null;
            setView((v) => ({ ...v, visible: false }));
        };
        const reveal = (id, appearing) => {
            visible = true;
            activeId = id;
            const items = projectsRef.current;
            const i = items.findIndex((p) => p.id === id);
            const near = [items[i - 1], items[i], items[i + 1]].filter(Boolean).map((p) => p.id);
            setWanted((have) => (near.every((n) => have.includes(n)) ? have : [...new Set([...have, ...near])]));
            setView({ id, visible: true, instant: appearing });
        };
        const show = (id) => {
            if (visible && source === 'pointer' && id === activeId) return;
            const appearing = !visible || source !== 'pointer';
            source = 'pointer';
            focused = null; // the mouse has taken over
            if (appearing) {
                // Appear beside the cursor; never fly in from the last position.
                box.style.width = '';
                measure();
                aim();
                at.x = to.x;
                at.y = to.y;
                paint();
            }
            reveal(id, !visible);
        };
        // Keyboard: below the focused row, else above it, right edges aligned. It never covers that
        // row; on a short screen it shrinks, and if it still cannot fit it stays away.
        const anchor = (row) => {
            cancelAnimationFrame(frame);
            frame = 0;
            source = 'keyboard';
            box.style.width = '';
            measure();
            // Clear of the whole list item, including any link under the row.
            const b = row.getBoundingClientRect();
            const item = (row.closest('li') ?? row).getBoundingClientRect();
            const r = { top: b.top, bottom: Math.max(b.bottom, item.bottom), right: b.right };
            const below = bounds.vh - EDGE - r.bottom - ROW_GAP;
            const above = r.top - ROW_GAP - TOP;
            const useBelow = below >= bounds.h || below >= above;
            const room = useBelow ? below : above;
            const width = Math.min(bounds.w, Math.floor(room * 1.6));
            if (r.bottom <= TOP || r.top >= bounds.vh || width < MIN_WIDTH) {
                hide();
                return;
            }
            if (width < bounds.w) {
                box.style.width = `${width}px`;
                measure();
            }
            at.x = Math.max(EDGE, Math.min(r.right - bounds.w, bounds.vw - bounds.w - EDGE));
            at.y = useBelow ? r.bottom + ROW_GAP : r.top - ROW_GAP - bounds.h;
            paint();
            reveal(Number(row.dataset.previewId), !visible);
        };
        const rowAt = (node) => {
            const row = node?.closest?.('[data-preview-id]');
            return row && list.contains(row) ? Number(row.dataset.previewId) : null;
        };

        const onMove = (e) => {
            if (e.pointerType === 'touch') {
                hide();
                return;
            }
            // Only real movement takes the card back from the keyboard.
            if (source === 'keyboard' && e.clientX === pointer.x && e.clientY === pointer.y) return;
            pointer.x = e.clientX;
            pointer.y = e.clientY;
            const id = rowAt(e.target);
            // Over a link in the list (not a row): put the card away so the link is unobstructed.
            if (id === null && e.target.closest?.('a')) {
                hide();
                return;
            }
            if (id !== null) show(id);
            if (visible && source === 'pointer') glide();
        };
        const onLeave = () => {
            if (source === 'pointer') hide();
        };
        const onFocusIn = (e) => {
            const row = e.target.closest?.('[data-preview-id]');
            if (!row) {
                // Focus moved to something else in the list, such as a case-study link.
                focused = null;
                if (source === 'keyboard') hide();
                return;
            }
            // Clicks and taps focus rows too; only keyboard focus (with its visible ring) counts.
            if (!usingKeyboard || !row.matches(':focus-visible')) return;
            focused = row;
            // Next frame, after the browser has scrolled the row into view.
            cancelAnimationFrame(scrollFrame);
            scrollFrame = requestAnimationFrame(() => {
                scrollFrame = 0;
                if (focused) anchor(focused);
            });
        };
        const onFocusOut = (e) => {
            if (list.contains(e.relatedTarget)) return;
            focused = null;
            if (source === 'keyboard') hide();
        };
        const onKeyDown = (e) => {
            usingKeyboard = true;
            if (e.key === 'Escape' && visible) {
                focused = null;
                hide();
            }
        };
        const onPointerDown = () => {
            usingKeyboard = false;
        };
        // A keyboard card stays with its row. Under a still cursor, scrolling switches or hides the
        // card, but never opens it.
        const onScroll = () => {
            if (scrollFrame || !(visible || focused)) return;
            scrollFrame = requestAnimationFrame(() => {
                scrollFrame = 0;
                if (focused) {
                    anchor(focused);
                    return;
                }
                if (!visible) return;
                const id = rowAt(document.elementFromPoint(pointer.x, pointer.y));
                if (id === null) hide();
                else show(id);
            });
        };

        // A click (or Enter on a row) opens the dialog, which takes over.
        const dismiss = () => {
            focused = null;
            hide();
        };
        const onResize = () => (focused ? anchor(focused) : hide());

        hideRef.current = dismiss;
        if (follows) {
            list.addEventListener('pointermove', onMove, { passive: true });
            list.addEventListener('pointerleave', onLeave);
        }
        list.addEventListener('click', dismiss);
        list.addEventListener('focusin', onFocusIn);
        list.addEventListener('focusout', onFocusOut);
        window.addEventListener('keydown', onKeyDown, true);
        window.addEventListener('pointerdown', onPointerDown, true);
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onResize, { passive: true });
        window.addEventListener('blur', hide);
        return () => {
            hide();
            cancelAnimationFrame(scrollFrame);
            list.removeEventListener('pointermove', onMove);
            list.removeEventListener('pointerleave', onLeave);
            list.removeEventListener('click', dismiss);
            list.removeEventListener('focusin', onFocusIn);
            list.removeEventListener('focusout', onFocusOut);
            window.removeEventListener('keydown', onKeyDown, true);
            window.removeEventListener('pointerdown', onPointerDown, true);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onResize);
            window.removeEventListener('blur', hide);
        };
        // listKey: filtering swaps the rows, so start again (and hide).
    }, [listRef, listKey, follows]);

    useEffect(() => {
        if (suspended) hideRef.current();
    }, [suspended]);

    return (
        <div ref={boxRef} aria-hidden="true" data-visible={view.visible} className="project-preview">
            <div className="project-preview__frame">
                {projects
                    .filter((p) => wanted.includes(p.id))
                    .map((p) => (
                        <Layer key={p.id} project={p} active={p.id === view.id} instant={view.instant} />
                    ))}
            </div>
        </div>
    );
};

const ProjectPreview = (props) => {
    const wide = useMediaQuery(WIDE);
    const follows = useMediaQuery(FOLLOW);
    return wide ? createPortal(<FloatingPreview {...props} follows={follows} />, document.body) : null;
};

export default ProjectPreview;
