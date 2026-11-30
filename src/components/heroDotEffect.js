// Interaction hooks for the hero dot texture
// Adds a subtle vertical parallax based on scroll position and a slight opacity boost when the cursor approaches the hero stack.
// All motion respects prefers-reduced-motion and is throttled via requestAnimationFrame.

function initHeroDotEffect() {
  const root = document.documentElement;
  const heroStack = document.querySelector('.hero-stack');
  if (!heroStack) return; // nothing to animate

  // Parallax: move texture slower than page scroll (20% of scrollY)
  const updateParallax = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const translateY = window.scrollY * 0.2; // adjust factor as desired
    root.style.setProperty('--hero-dot-translate', `${translateY}px`);
    rafId = null;
  };
  let rafId = null;
  window.addEventListener('scroll', () => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(updateParallax);
  });

  // Cursor proximity: increase opacity when cursor is within 150px of the hero stack center.
  const proximityThreshold = 150;
  const maxBoost = 0.2; // 20% extra opacity (clamped to 1.2)
  const onPointerMove = (e) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = heroStack.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
    const boost = Math.max(0, (proximityThreshold - dist) / proximityThreshold) * maxBoost;
    const opacity = 1 + boost;
    root.style.setProperty('--hero-dot-opacity', opacity);
  };
  window.addEventListener('pointermove', onPointerMove);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initHeroDotEffect);
} else {
  initHeroDotEffect();
}
