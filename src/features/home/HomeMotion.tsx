'use client'

import { useEffect } from 'react'
import { trackStories } from './ScrollEffects'

export function HomeMotion() {
  useEffect(() => {
    const root = document.querySelector('.home-content')
    if (!root || !('IntersectionObserver' in window)) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    function reveal(entries: IntersectionObserverEntry[], observer: IntersectionObserver) {
      for (const { target, isIntersecting, intersectionRatio } of entries) {
        if (isIntersecting && intersectionRatio >= observer.thresholds[0]) {
          target.setAttribute('data-entered', '')
          observer.unobserve(target)
        }
      }
    }
    const observer = new IntersectionObserver(reveal)
    // Let the leading edge of artwork cross the fold before the mask opens.
    const artwork = new IntersectionObserver(reveal, { threshold: .18 })
    let stopTracking: (() => void) | undefined
    const setup = () => {
      stopTracking?.()
      observer.disconnect()
      artwork.disconnect()
      if (reduced.matches) {
        root.querySelectorAll('[data-entered]').forEach(target => target.removeAttribute('data-entered'))
        return
      }
      for (const target of root.querySelectorAll('[data-reveal], .section-title, .filter-bar')) {
        if (target.hasAttribute('data-entered')) continue
        const watcher = target.matches('.preview, .services') ? artwork : observer
        watcher.observe(target)
      }
      stopTracking = trackStories(root)
    }
    setup()
    const list = root.querySelector('.work-list')
    const changes = new MutationObserver(setup)
    if (list) changes.observe(list, { childList: true })
    reduced.addEventListener('change', setup)
    return () => {
      reduced.removeEventListener('change', setup)
      changes.disconnect()
      observer.disconnect()
      artwork.disconnect()
      stopTracking?.()
    }
  }, [])
  return null
}
