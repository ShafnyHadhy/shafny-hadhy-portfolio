import { useEffect, useState, useLayoutEffect, useRef } from 'react'
import { cache, pipeline } from '../../content/lab'
import { initialCache, transition } from '../lab/cache'
import { releaseAt, stages } from '../lab/pipeline'
import type { Demo } from './MechanicalKeys'
import { SystemExplorer } from './SystemExplorer'

import Image from 'next/image'
import { X } from 'lucide-react'
import { animatePanel } from './panelMotion'

const demos = {
  ui: {
    tab: 'Interface', title: 'What does the user see?',
    caption: 'Follow a job search from the input field to the result shown on screen.',
    scenarios: ['Matching jobs', 'No matches'], href: '/projects/job-board', link: 'Read the case study',
  },
  api: {
    tab: 'API & data', title: 'Where does a search go?',
    caption: 'Compare two requests for the same jobs while the cache is valid.',
    scenarios: ['First search', 'Repeat search'], href: cache.path, link: 'Open Redis simulator',
  },
  ship: {
    tab: 'Deployment', title: 'Can this commit ship?',
    caption: 'The Job Board workflow checks that the commit tested by CI is still the latest on main.',
    scenarios: ['Push to main', 'Newer commit'], href: pipeline.path, link: 'Open full pipeline',
  },
}

type Result = { nodes: [string, string][]; summary: string; skipped?: string[] }

function simulate(kind: Demo, second: boolean): Result {
  if (kind === 'api') {
    const first = transition(initialCache(), 'read', 'jobs:1', 30)
    const result = second ? transition(first, 'read', 'jobs:1', 30) : first
    return result.event === 'Hit' ? {
      nodes: [['Express API','Request'], ['Redis','Hit'], ['Express API','Cached jobs'], ['Response','200 OK']],
      skipped: ['PostgreSQL'],
      summary: 'Redis returns the cached listings to the API.',
    } : {
      nodes: [['Express API','Request'], ['Redis','Miss'], ['PostgreSQL','1 read'], ['Response','200 OK']],
      summary: 'The API reads PostgreSQL once and caches the listings in Redis.',
    }
  }
  if (kind === 'ship') {
    const release = releaseAt(second ? 3 : 0, stages.length)
    return release.outcome === 'Deployed' ? {
      nodes: [['Validate','Passed'], ['Check main','Match'], ['Package','Ready'], ['Deploy','Released']],
      summary: 'The commits match. The simulated release reaches Oracle Cloud.',
    } : {
      nodes: [['Validate','Passed'], ['Check main','Blocked']],
      skipped: ['Package','Deploy'],
      summary: 'A newer commit blocks packaging. The previous release stays live.',
    }
  }
  const query = second ? 'Robotics' : 'Backend'
  const jobs = ['Backend engineer', 'Backend developer'].filter(job => job.includes(query))
  return {
    nodes: [['Search',query], ['Request','GET jobs'], ['Response',jobs.length+' jobs'], ['Interface',jobs.length ? 'List' : 'Empty state']],
    summary: jobs.length ? 'Two sample listings: ' + jobs.join(' and ') + '.' : 'The search succeeded with an empty list. Try a broader search.',
  }
}

function Playback({kind, second, closing}: {kind: Demo; second: boolean; closing: boolean}) {
  const { nodes, skipped, summary } = simulate(kind, second)
  const [count, setCount] = useState(1)
  const done = count >= nodes.length
  useEffect(() => {
    if (closing) return
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    let timer: number
    const advance = (step: number) => {
      setCount(step)
      if (step < nodes.length) timer = window.setTimeout(() => advance(step + 1), 360)
    }
    const finish = () => {
      clearTimeout(timer)
      setCount(nodes.length)
    }
    if (media.matches) finish()
    else timer = window.setTimeout(() => advance(2), 360)
    media.addEventListener('change', finish)
    return () => {
      clearTimeout(timer)
      media.removeEventListener('change', finish)
    }
  }, [nodes.length, closing])

  return <>
    <ol className="diagram" aria-label="Simulated stages">
      {nodes.map(([name, state], i) => (
        <li key={i} className={i >= count ? 'node' : i === nodes.length-1 ? 'node end' : 'node on'}>
          <b>{name}</b><span>{i < count ? state : 'Waiting'}</span>
        </li>
      ))}
      {kind === 'ship' && skipped?.map(name => <li key={name} className="node"><b>{name}</b><span>{done ? 'Not run' : 'Waiting'}</span></li>)}
    </ol>
    <p className="outcome" role="status" aria-atomic="true">
      {done && <>{kind === 'api' && skipped && <b>PostgreSQL skipped. </b>}{summary}</>}
    </p>
  </>
}

type PanelProps = {
  initial: Demo
  keys: readonly { id: Demo; width: number; height: number; asset: string }[]
  dismiss: () => void
}

export default function Walkthrough({initial, keys, dismiss}: PanelProps) {
  const [kind, setKind] = useState(initial)
  const [second, setSecond] = useState(false)
  const [run, setRun] = useState(0)
  const [stack, setStack] = useState(false)
  const [closing, setClosing] = useState(false)
  const panel = useRef<HTMLDialogElement>(null)
  const cancel = useRef<() => void>(() => {})
  const demo = demos[kind]
  const key = keys.find(item => item.id === kind)!

  useLayoutEffect(() => {
    const dialog = panel.current!
    dialog.showModal()
    cancel.current = animatePanel(dialog, false)
    return () => {
      cancel.current()
      dialog.close()
    }
  }, [])

  function close() {
    const dialog = panel.current
    if (!dialog || closing) return
    cancel.current()
    setClosing(true)
    cancel.current = animatePanel(dialog, true, () => {
      dialog.close()
      dismiss()
    })
  }

  function replay(alternate: boolean) {
    cancel.current()
    setSecond(alternate)
    setRun(n => n + 1)
  }

  return <dialog ref={panel} aria-label="Job Board architecture" data-closing={closing}
    onCancel={event => { event.preventDefault(); close() }}
    onClick={event => {
      if (event.target !== event.currentTarget) return
      const r = event.currentTarget.getBoundingClientRect()
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) close()
    }}>
    <div className="spread" data-kind={kind} onClickCapture={event => {
      if (closing) { event.preventDefault(); event.stopPropagation() }
    }}>
      <div className="copy">
        <div className="strip">
          <div className="title">Job Board · Simulation</div>
          <button className="cross" aria-label="Close simulation" onClick={close}><X size={21} /></button>
        </div>
        <div className="bodycopy">
          <div className="tabs" role="group" aria-label="Choose system">
            {(['ui','api','ship'] as const).map(id => (
              <button key={id} aria-pressed={id === kind} onClick={() => {
                setStack(false)
                setKind(id)
                replay(false)
              }}>{demos[id].tab}</button>
            ))}
          </div>
          <h2>{demo.title}</h2>
          <p className="caption">{demo.caption}</p>
          {!stack && <div className="segment" role="group" aria-label="Choose scenario">
            {demo.scenarios.map((label, i) => (
              <button key={label} aria-pressed={second === Boolean(i)} onClick={() => replay(Boolean(i))}>{label}</button>
            ))}
          </div>}
        </div>
        <div className="actions-panel">
          {!stack && <div className="controls">
            <button className="primary" onClick={() => replay(second)}>Run again</button>
            <a href={demo.href}>{demo.link}</a>
          </div>}
          <button className="stack-switch" aria-pressed={stack} onClick={() => {
            cancel.current()
            setStack(!stack)
          }}>{stack ? 'Back to simulation' : 'Open System Explorer'}</button>
        </div>
      </div>
      {stack ? <SystemExplorer /> : <div className="scene">
        <div className="object">
          <Image key={kind} src={'/keys/' + key.asset + '.webp'} width={key.width} height={key.height}
            alt="" loading="eager" sizes="(max-width: 740px) 160px, 340px" />
        </div>
        <Playback key={run} kind={kind} second={second} closing={closing} />
      </div>}
    </div>
  </dialog>
}
