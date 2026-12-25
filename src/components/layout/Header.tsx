'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Container, LinkButton } from '../ui'
import { useNavigation } from './useNavigation'
import { ThemeToggle } from './ThemeToggle'

const destinations = [
  ['Work', '/#work'], ['Lab', '/lab'], ['About', '/#about'],
  ['Contact', '/#contact'],
]

export function Header({ resume }: { resume: string }) {
  const home = usePathname() === '/'
  const { active, scrolled, inLab } = useNavigation()
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const bar = menu.current
    if (!bar) return
    const move = () => {
      const link = bar.querySelector<HTMLElement>('[aria-current]')
      if (!link) return
      const { offsetLeft, offsetWidth } = link
      bar.style.setProperty('--marker-x', offsetLeft + 'px')
      bar.style.setProperty('--marker-width', String(offsetWidth))
    }
    move()
    const resize = new ResizeObserver(move)
    resize.observe(bar)
    for (const link of bar.querySelectorAll('a')) resize.observe(link)
    return () => resize.disconnect()
  }, [active, inLab])

  useEffect(() => {
    if (!open) return
    menu.current?.querySelector('a')?.focus({ preventScroll: true })
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !menu.current?.contains(event.target)
        && !trigger.current?.contains(event.target)) setOpen(false)
    }
    const wide = matchMedia('(min-width: 60rem)')
    const close = () => setOpen(false)
    wide.addEventListener('change', close)
    window.addEventListener('pointerdown', dismiss)
    return () => {
      wide.removeEventListener('change', close)
      window.removeEventListener('pointerdown', dismiss)
    }
  }, [open])

  return (
    <header data-scrolled={scrolled} className="site-header">
      <Container>
        <nav aria-label="Main" className="navigation" onKeyDown={event => {
          if (open && event.key === 'Escape') {
            setOpen(false)
            trigger.current?.focus()
          }
        }} onBlur={event => {
          if (!menu.current?.contains(event.relatedTarget) && event.relatedTarget !== trigger.current) setOpen(false)
        }}>
          <Link prefetch={false} className="wordmark" href="/#top" aria-label="Shafny Hadhy home"
            onClick={event => {
              if (!home || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
              // End an in-flight section scroll before the router handles the top fragment.
              window.scrollTo({ top: 0, behavior: 'instant' })
            }}>
            shafny<span>.</span>
          </Link>
          <button ref={trigger} type="button" className="menu-trigger" aria-expanded={open}
            aria-label={open ? 'Close navigation' : 'Open navigation'} aria-controls="destinations"
            onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <div id="destinations" data-lab={inLab} ref={menu} className="destinations" data-open={open}>
            {destinations.map(([title, href]) => (
              <a key={href} href={href} aria-current={active === title.toLowerCase() ? 'location' : undefined}
                onClick={() => setOpen(false)}>{title}</a>
            ))}
          </div>
          <div className="nav-tools">
            <ThemeToggle />
            <LinkButton href={resume} variant="outline" target="_blank" rel="noreferrer" prefetch={false}>
              Résumé <ArrowUpRight size={16} aria-hidden="true" />
            </LinkButton>
          </div>
        </nav>
      </Container>
    </header>
  )
}
