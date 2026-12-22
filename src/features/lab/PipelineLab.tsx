'use client'

import { useEffect, useState } from 'react'
import { candidate, releaseAt, scenarios, stages } from './pipeline'

export function PipelineLab() {
  const [scenario, setScenario] = useState(0)
  const [count, setCount] = useState(0)
  const [mode, setMode] = useState<'ready' | 'playing' | 'paused'>('ready')
  const [selected, setSelected] = useState<number | null>(null)
  const { complete, log, main, live, outcome } = releaseAt(scenario, count)
  const active = mode === 'playing' && !complete
  const current = selected ?? count - 1

  useEffect(() => {
    if (!active) return
    const timer = window.setTimeout(() => setCount(n => n + 1), 1050)
    return () => window.clearTimeout(timer)
  }, [active, count])

  function reset(index: number) {
    setMode('ready')
    setSelected(null)
    setCount(0)
    setScenario(index)
  }

  return <div className="pipe">
    <div className="pipe-tools">
      <div>
        <label htmlFor="pipe-case">Job Board API · Scenario</label>
        <select id="pipe-case" value={scenario} onChange={e => reset(Number(e.target.value))}>
          {scenarios.map(([title], i) => <option key={title} value={i}>{title}</option>)}
        </select>
      </div>
      <div className="pipe-actions">
        <button className="pipe-run" onClick={() => {
          setSelected(null)
          if (complete) setCount(0)
          setMode(active ? 'paused' : 'playing')
        }}>{active ? 'Pause' : complete ? 'Run again' : mode === 'paused' ? 'Resume' : 'Run pipeline'}</button>
        <button disabled={active || complete} onClick={() => {
          setSelected(null)
          setMode('paused')
          setCount(n => n + 1)
        }}>Step</button>
        <button onClick={() => reset(scenario)}>Reset</button>
      </div>
    </div>
    <p>{scenarios[scenario][1]}</p>
    <div className="pipe-board">
      <div className="pipe-refs">
        <span>Candidate <b>{candidate}</b></span>
        <span>main <b>{main}</b></span>
        <span>OCI release <b>{live}</b></span>
      </div>
      <ol aria-label="Release stages">
        {stages.map((name, i) => {
          const status = i < count ? log[i].status : complete ? 'Not run' : i === count && active ? 'Running' : 'Pending'
          return <li key={name}>
            <button data-status={status} disabled={i >= count} aria-pressed={current === i}
              onClick={() => { setMode('paused'); setSelected(i) }}>
              <span>{status === 'Passed' ? '✓' : status === 'Failed' ? '×' : status === 'Skipped' ? '–' : i + 1}</span>
              <strong>{name}</strong><small>{status}</small>
            </button>
          </li>
        })}
      </ol>
    </div>
    <div className="pipe-note" role="status" aria-atomic="true">
      <div>{active ? 'Running ' + stages[count] : !complete && mode === 'paused' ? 'Paused' : outcome} · {count} / {stages.length}</div>
      <h2 key={current}>{current >= 0 ? stages[current] + ' · ' + log[current].status : 'Which commit reaches production?'}</h2>
      <p key={'detail'+current}>{current >= 0 ? log[current].detail : 'Run the workflow or step through one decision at a time. Select a finished stage to inspect it.'}</p>
      {complete && <strong>{live === candidate ? 'Oracle Cloud now serves ' + live : 'Oracle Cloud stays on ' + live}.</strong>}
    </div>
    <p>Modeled on Job Board’s GitHub Actions workflows. Commits and deployment outcomes are fictional. No servers are contacted.</p>
  </div>
}
