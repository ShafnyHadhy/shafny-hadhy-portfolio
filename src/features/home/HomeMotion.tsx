'use client'

import { useEffect } from 'react'

// Each target remains readable in its final position until its first intersection.
// The server owns the markup. No per-item React state or scroll listeners.
export function HomeMotion() {
  useEffect(() => {
    const root = document.querySelector('.home-content')
    if (!root || !('IntersectionObserver' in window)) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    if (reduced.matches) return

    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) {
          target.setAttribute('data-entered', '')
          observer.unobserve(target)
        }
      }
    })
    for (const target of root.querySelectorAll('[data-reveal], .section-title, .filter-bar')) {
      observer.observe(target)
    }
    function stop() {
      observer.disconnect()
      root?.querySelectorAll('[data-entered]').forEach(target => target.removeAttribute('data-entered'))
    }
    reduced.addEventListener('change', stop, { once: true })
    return () => {
      reduced.removeEventListener('change', stop)
      stop()
    }
  }, [])
  return null
}
