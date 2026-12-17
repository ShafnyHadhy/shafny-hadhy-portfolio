'use client'

import { ArrowLeft } from 'lucide-react'
import { useSyncExternalStore } from 'react'
import { listUrl, readFilter } from '../../content/filters'

// Native case-study links retain the originating list URL in the same-origin referrer.
// Rebuild only known internal paths, never navigate to arbitrary referrer URLs.
function previousList() {
  if (!document.referrer) return '/projects'
  const from = new URL(document.referrer)
  if (from.origin !== location.origin || !['/', '/projects'].includes(from.pathname)) return '/projects'
  return listUrl(from.pathname === '/', readFilter(from.search))
}

const subscribe = () => () => {}

export function ReturnLink() {
  const href = useSyncExternalStore(subscribe, previousList, () => '/projects')
  return (
    <a className="text-link" href={href} onClick={event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || !document.referrer) return
      try {
        sessionStorage.setItem('portfolio:return', href)
      } catch {
        // The link retains the filter even without storage.
      }
    }}>
      <ArrowLeft size={16} aria-hidden="true" />
      {href.startsWith('/projects') ? 'Back to all projects' : 'Back to home'}
    </a>
  )
}
