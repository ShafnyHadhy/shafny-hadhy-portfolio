'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Layers3, Play, Square } from 'lucide-react'
import { layers, lifecycle } from '../../content/explorer'
import { AmbientControl } from './AmbientControl'
import { StackDrawing } from './StackDrawing'

export function SystemExplorer() {
  const [choice, setChoice] = useState(1)
  const [step, setStep] = useState<number | null>(null)
  const controls = useRef<HTMLDivElement>(null)
  const running = step !== null && step < lifecycle.length
  const selected = running ? lifecycle[step].layer : choice
  const layer = layers[selected]

  function stopIntro() {
    controls.current?.closest('.explorer')?.setAttribute('data-interacted', '')
  }

  function select(index: number) {
    setStep(null)
    setChoice(index)
  }

  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(() => setStep(step + 1), 900)
    return () => window.clearTimeout(timer)
  }, [running, step])

  return (
    <section className="explorer" aria-label="System Explorer" data-reveal="explorer"
      onPointerMove={event => {
        if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const bounds = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty('--pointer-x', (event.clientX - bounds.left) + 'px')
        event.currentTarget.style.setProperty('--pointer-y', (event.clientY - bounds.top) + 'px')
      }}
      onFocusCapture={stopIntro} onPointerDownCapture={stopIntro} onKeyDownCapture={stopIntro}>
      <div className="explorer-head">
        <h2><Layers3 size={18} aria-hidden="true" />System Explorer</h2>
        <button type="button" aria-describedby="simulation-note" onClick={() => {
          if (running) return select(selected)
          setChoice(0)
          setStep(matchMedia('(prefers-reduced-motion: reduce)').matches ? lifecycle.length : 0)
        }}>
          {running ? <Square size={13} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
          {running ? 'Stop' : 'Simulate request'}
        </button>
      </div>
      <p className="sr-only" id="simulation-note">Conceptual search request. Technologies are examples from different projects. Deployment is separate.</p>
      <div className="drawing">
        <AmbientControl running={running} />
        <StackDrawing selected={selected} previous={running ? lifecycle[Math.max(0, step - 1)].layer : undefined}
          onSelect={select} />
        <div role="group" aria-label="Engineering layers" className="layer-options" ref={controls}>
          {layers.map(({name}, index) => (
            <button key={name} type="button" aria-pressed={index === selected}
              aria-controls="inspector" onClick={() => select(index)}
              onKeyDown={event => {
                const direction = ['ArrowUp', 'ArrowLeft'].includes(event.key) ? -1
                  : ['ArrowDown', 'ArrowRight'].includes(event.key) ? 1 : 0
                if (!direction) return
                event.preventDefault()
                const next = (index + direction + layers.length) % layers.length
                controls.current?.querySelectorAll('button')[next].focus()
                select(next)
              }}>{name}</button>
          ))}
        </div>
      </div>
      <div className="inspector" id="inspector" role="status" aria-atomic="true">
        <div key={step === null ? layer.name : step}>
          {step === null ? <>
            <p className="tool-line">{layer.tools.join(' · ')}</p>
            <p>{layer.explanation}</p>
            <a href={layer.href}>{layer.example} <ArrowUpRight size={15} aria-hidden="true" /></a>
          </> : <>
            <p className="tool-line">Request simulation · {running ? `${step + 1}/5 · ${layer.name}` : 'Complete'}</p>
            <p>{running ? lifecycle[step].description : 'Interface → API → Data → API → Interface'}</p>
            <p className="trace-note">Concept only. Deployment runs separately.</p>
          </>}
        </div>
      </div>
      <noscript>
        <ul>{layers.map(item => <li key={item.name}>{item.name} — {item.explanation} <a href={item.href}>{item.example}</a></li>)}</ul>
      </noscript>
    </section>
  )
}
