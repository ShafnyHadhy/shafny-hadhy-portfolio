'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Container, LinkButton } from '../ui'
import { ThemeToggle } from './ThemeToggle'

const destinations = [
  ['Work', '/#work'], ['Projects', '/projects'], ['About', '/#about'],
  ['Toolkit', '/#toolkit'], ['Experience', '/#experience'], ['Contact', '/#contact'],
]

export function Header({ resume }: { resume: string }) {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  const path = usePathname()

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
    <header id="top" tabIndex={-1} className="site-header">
      <Container>
        <nav aria-label="Main" className="navigation" onKeyDown={event => {
          if (open && event.key === 'Escape') {
            setOpen(false)
            trigger.current?.focus()
          }
        }} onBlur={event => {
          if (!menu.current?.contains(event.relatedTarget) && event.relatedTarget !== trigger.current) setOpen(false)
        }}>
          <Link className="wordmark" href="/#top" aria-label="Shafny Hadhy home">
            shafny<span>.</span>
          </Link>
          <button ref={trigger} type="button" className="menu-trigger" aria-expanded={open}
            aria-label={open ? 'Close navigation' : 'Open navigation'} aria-controls="destinations"
            onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <div id="destinations" ref={menu} className="destinations" data-open={open}>
            {destinations.map(([title, href]) => (
              <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}
                onClick={() => setOpen(false)}>{title}</Link>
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
