import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

export function useNavigation() {
  const path = usePathname()
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const top = document.getElementById('top')
    const shadow = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting))
    if (top) shadow.observe(top)
    return () => shadow.disconnect()
  }, [])

  useEffect(() => {
    if (path !== '/' || !('IntersectionObserver' in window)) return
    const sections = Array.from(document.querySelectorAll<HTMLElement>('.home-content > section[id]'))
    const end = document.getElementById('page-end')
    let observer: IntersectionObserver
    // A narrow band below the sticky header works for both short and tall sections.
    // At the bottom, Contact may never be able to reach that band.
    function track() {
      observer?.disconnect()
      const line = Math.min(innerHeight - 1, (document.querySelector('header')?.offsetHeight ?? 0) + 56)
      const update = () => {
        const last = end && end.getBoundingClientRect().top <= innerHeight
        const section = sections.find(item => {
          const rect = item.getBoundingClientRect()
          return rect.top <= line + 1 && rect.bottom > line
        })
        setActive(last ? 'contact' : section?.id ?? '')
      }
      observer = new IntersectionObserver(update, {
        rootMargin: `-${line}px 0px -${innerHeight - line - 1}px 0px`,
      })
      sections.forEach(section => observer.observe(section))
      return update
    }
    let update = track()
    const bottom = new IntersectionObserver(() => update())
    if (end) bottom.observe(end)
    const resize = () => { update = track() }
    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('resize', resize)
      observer.disconnect()
      bottom.disconnect()
    }
  }, [path])

  const current = path === '/' ? active : path === '/projects' || path.startsWith('/projects/') ? 'work' : path === '/lab' || path.startsWith('/lab/') ? 'lab' : ''
  return { inLab: path === '/lab' || path.startsWith('/lab/'), active: ['experience', 'toolkit'].includes(current) ? 'about' : current, scrolled }
}
