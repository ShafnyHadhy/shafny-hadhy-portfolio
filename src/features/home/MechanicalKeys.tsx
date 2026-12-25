'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Globe } from 'lucide-react'

const loadPanel = () => import('./Walkthrough')
function warmPanel() {
  // Import on intent only. A click can still retry if speculative loading fails.
  void loadPanel().catch(() => {})
}
const intent = { onPointerEnter: warmPanel, onFocus: warmPanel, onPointerDown: warmPanel }
const keys = [
  { id: 'api', asset: 'a', width: 675, height: 634, symbol: '{ }', label: 'API & data', action: 'Braces. Explore API and cache behaviour' },
  { id: 'ship', asset: 'b', width: 797, height: 700, symbol: '↵', label: 'Deployment', action: 'Enter. Simulate a deployment' },
  { id: 'ui', asset: 'c', width: 680, height: 604, symbol: '</>', label: 'Interface', action: 'Code. Explore the search interface' },
] as const
export type Demo = typeof keys[number]['id']

function ColomboTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const local = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Colombo' })
    let timer: number
    function update() {
      clearTimeout(timer)
      if (document.hidden) return
      setTime(local.format(new Date()))
      timer = window.setTimeout(update, 60000 - Date.now() % 60000)
    }
    update()
    document.addEventListener('visibilitychange', update)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])
  return <time>{time}</time>
}

export function MechanicalKeys({ children, location }: { children: ReactNode; location: string }) {
  const [panel, setPanel] = useState<{ id: Demo; View: typeof import('./Walkthrough').default } | null>(null)
  const enter = useRef<HTMLButtonElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)

  async function open(id: Demo, button: HTMLButtonElement) {
    trigger.current = button
    const { default: View } = await loadPanel()
    if (button.isConnected && trigger.current === button) setPanel({ id, View })
  }

  function close() {
    setPanel(null)
    trigger.current?.focus({ preventScroll: true })
  }

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (event.key !== 'Enter' || event.defaultPrevented || event.repeat || event.isComposing ||
          event.ctrlKey || event.altKey || event.shiftKey || event.metaKey ||
          event.target !== document.body || document.activeElement !== document.body ||
          document.body.isContentEditable || document.querySelector('dialog[open], [aria-modal="true"], .navigation [aria-expanded="true"]')) return
      const button = enter.current
      if (!button) return
      const rect = button.getBoundingClientRect()
      if (rect.top >= innerHeight || rect.bottom <= (document.querySelector('header')?.getBoundingClientRect().bottom ?? 0)) return
      event.preventDefault()
      open('ship', button)
    }
    document.addEventListener('keydown', shortcut)
    return () => document.removeEventListener('keydown', shortcut)
  }, [])

  return <>
    <div className="stage">
      <div className="keys" role="group" aria-label="Explore Job Board architecture">
        {keys.map(key => (
          <button key={key.id} ref={key.id === 'ship' ? enter : undefined}
            {...intent} className={'key ' + key.id} data-demo={key.id} data-pressed={panel?.id === key.id}
            aria-label={key.action} aria-haspopup="dialog"
            onClick={event => open(key.id, event.currentTarget)}>
            <span className="art">
              <Image src={'/keys/' + key.asset + '.webp'} alt="" width={key.width} height={key.height}
                sizes={key.id === 'ship'
                  ? '(max-width: 760px) min(46vw, 261px), min(32vw, 27.45rem)'
                  : '(max-width: 760px) min(28vw, 162px), min(19vw, 16.52rem)'}
                fetchPriority={key.id === 'ship' ? 'high' : 'auto'}
                onLoad={event => { event.currentTarget.dataset.ready = '' }}
                draggable={false} loading="eager" />
            </span>
          </button>
        ))}
      </div>
      <button {...intent} className="call" data-demo="ship" aria-label="Simulate a deployment" aria-haspopup="dialog"
        onClick={event => open('ship', event.currentTarget)}>
        <strong>Press Enter</strong><small>Simulate a deployment</small>
      </button>
      {children}
    </div>
    <div className="foot">
      <div className="clock"><Globe size={19} aria-hidden />{location} <ColomboTime /></div>
      <div className="legend">
        {keys.map(key => <button key={key.id} {...intent} data-demo={key.id} aria-haspopup="dialog"
          onClick={event => open(key.id, event.currentTarget)}>
          <kbd aria-hidden>{key.symbol}</kbd>{key.label}
        </button>)}
      </div>
    </div>
    <noscript><a href="/lab">Explore Job Board architecture in the Engineering Lab</a></noscript>
    {panel && <panel.View key={panel.id} initial={panel.id} keys={keys} dismiss={close} />}
  </>
}
