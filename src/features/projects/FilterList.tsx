'use client'

import { useLayoutEffect, useRef, useSyncExternalStore, type ReactNode } from 'react'
import type { Category } from '../../content/models'
import { filters, listUrl, readFilter } from '../../content/filters'

type Entry = { id: number; category: Category; content: ReactNode }

function subscribe(update: () => void) {
  window.addEventListener('popstate', update)
  window.addEventListener('categorychange', update)
  return () => {
    window.removeEventListener('popstate', update)
    window.removeEventListener('categorychange', update)
  }
}

function positionKey(url: string) {
  return 'portfolio:list:' + url
}

// Server-render the default list. Restore only after the URL's actual filter is applied.
export function FilterList({ home, entries }: { home: boolean; entries: Entry[] }) {
  const search = useSyncExternalStore(subscribe, () => window.location.search, () => '')
  const selected = readFilter(search)
  const list = useRef<HTMLDivElement>(null)
  const initialized = useRef(false)
  const previous = useRef<Map<Element, DOMRect> | null>(null)
  const matches = entries.filter(entry => selected.key === 'all' || entry.category === selected.label)
  const shown = home ? matches.slice(0, 6) : matches
  const url = listUrl(home, selected)

  // FLIP only direct filter changes. History and explicit returns use stable document coordinates.
  useLayoutEffect(() => {
    const before = previous.current
    previous.current = null
    if (!before || !list.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    for (const item of list.current.children) {
      const prior = before.get(item)
      const box = item.getBoundingClientRect()
      if (box.top > innerHeight || box.bottom < 0) continue
      if (prior) {
        const x = prior.left - box.left
        const y = prior.top - box.top
        if (x || y) item.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }],
          { duration: 400, easing: 'cubic-bezier(.2,.7,.25,1)' })
      } else {
        item.animate([{ clipPath: 'inset(0 0 85% 0)' }, { clipPath: 'inset(0)' }], { duration: 400, easing: 'ease-out' })
      }
    }
  }, [url])

  useLayoutEffect(() => {
    if (search !== window.location.search || initialized.current || !list.current) return
    initialized.current = true
    const navigation = performance.getEntriesByType('navigation')[0]
    const back = navigation instanceof PerformanceNavigationTiming && navigation.type === 'back_forward'
    if (location.hash && !back) return
    try {
      const key = positionKey(url)
      const explicit = sessionStorage.getItem('portfolio:return') === url
      sessionStorage.removeItem('portfolio:return')
      if (!back && !explicit) return
      const y = sessionStorage.getItem(key)
      if (y === null || !Number.isFinite(Number(y))) return
      const open = sessionStorage.getItem(key + ':open')?.split(',') ?? []
      for (const detail of list.current.querySelectorAll('details')) {
        detail.open = open.includes(detail.closest('article')?.dataset.project ?? '')
      }
      const slug = sessionStorage.getItem(key + ':focus')
      for (const link of list.current.querySelectorAll<HTMLAnchorElement>('a[data-study]')) {
        if (link.dataset.study === slug) link.focus({ preventScroll: true })
      }
      window.scrollTo({ top: Number(y), behavior: 'instant' })
      sessionStorage.removeItem(key)
      sessionStorage.removeItem(key + ':focus')
      sessionStorage.removeItem(key + ':open')
    } catch {
      // Native history restoration still works when storage is unavailable.
    }
  }, [search, url])

  return (
    <>
      <div className="filter-bar">
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map(filter => (
            <button key={filter.key} type="button" aria-pressed={filter.key === selected.key}
              onClick={() => {
                if (filter.key === selected.key) return
                if (list.current && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
                  previous.current = new Map(Array.from(list.current.children, item => [item, item.getBoundingClientRect()]))
                }
                window.history.pushState(null, '', listUrl(home, filter))
                window.dispatchEvent(new Event('categorychange'))
              }}>
              {filter.label}
            </button>
          ))}
        </div>
        <p className="label" role="status">{shown.length} projects</p>
      </div>
      <div className={home ? "work-list" : "project-grid"} ref={list} onClickCapture={event => {
        const target = event.target
        if (!(target instanceof Element)) return
        const link = target.closest<HTMLAnchorElement>('a[data-study]')
        if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return
        const open = Array.from(event.currentTarget.querySelectorAll('details[open]'),
          detail => detail.closest('article')?.dataset.project)
        try {
          const key = positionKey(url)
          sessionStorage.setItem(key, String(window.scrollY))
          sessionStorage.setItem(key + ':focus', link.dataset.study ?? '')
          sessionStorage.setItem(key + ':open', open.join(','))
        } catch {
          // Keep navigation usable in browsers with storage disabled.
        }
      }}>
        {shown.map(entry => <div key={entry.id}>{entry.content}</div>)}
      </div>
    </>
  )
}
