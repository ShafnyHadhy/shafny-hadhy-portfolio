'use client'

import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export function AmbientControl({ running }: { running: boolean }) {
  const button = useRef<HTMLButtonElement>(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const drawing = button.current?.parentElement
    if (!drawing || paused || running || !('IntersectionObserver' in window)) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let timer: number
    function reconcile() {
      if (!drawing) return
      clearTimeout(timer)
      delete drawing.dataset.pulsing
      const active = visible && !document.hidden && !reduced.matches
      drawing.toggleAttribute('data-ambient', active)
      if (!active) return
      timer = window.setTimeout(() => {
        drawing.dataset.pulsing = ''
        timer = window.setTimeout(reconcile, 2400)
      }, 6500)
    }
    const observer = new IntersectionObserver(([entry]) => {
      const next = entry.intersectionRatio >= .3
      if (visible && !next) drawing.closest('.explorer')?.setAttribute('data-interacted', '')
      visible = next
      reconcile()
    }, { threshold: .3 })
    observer.observe(drawing)
    reduced.addEventListener('change', reconcile)
    document.addEventListener('visibilitychange', reconcile)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
      reduced.removeEventListener('change', reconcile)
      document.removeEventListener('visibilitychange', reconcile)
      delete drawing.dataset.pulsing
      delete drawing.dataset.ambient
    }
  }, [paused, running])

  const Icon = paused ? Play : Pause
  const label = paused ? 'Resume ambient pulses' : 'Pause ambient pulses'
  return (
    <button type="button" ref={button} className="pulse-control" title={label} aria-label={label}
      onClick={() => setPaused(value => !value)}>
      <Icon size={15} aria-hidden="true" />
    </button>
  )
}
