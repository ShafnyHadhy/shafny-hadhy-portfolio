'use client'

import { useState } from 'react'
import { RotateCcw, Send } from 'lucide-react'
import { Button } from '@/components/ui'
import { entryState, guides, hitRate, keys, prepare, transition, type Action, type Key, type NodeName } from './cache'

const nodes:Record<NodeName,[number,number]>={Client:[75,48],Application:[325,48],Redis:[325,172],PostgreSQL:[75,172]}
function Network({path}:{path:NodeName[]}){
  const line=path.map(name=>nodes[name].join(',')).join(' L')
  return <div className="network">
    <svg viewBox="0 0 400 220" aria-hidden="true">
      <path d="M75 48H325V172H75" className="idle-wire"/>
      {line && <path className="travel" d={'M'+line} pathLength={1}/>}
      {path.map((name,i)=>{
        if(!i) return null
        const [x,y]=nodes[path[i-1]]
        const [tx,ty]=nodes[name]
        return <circle key={i} cx={x} cy={y} r="6" style={{animationDelay:(i-1)*340+'ms',transform:'translate('+(tx-x)+'px,'+(ty-y)+'px)'}}/>
      })}
      {Object.entries(nodes).map(([name,[x,y]])=>
        <g key={name} transform={'translate('+x+' '+y+')'} data-used={path.some(n=>n===name)}>
          <rect x="-68" y="-26" width="136" height="52" rx="7"/>
          <text textAnchor="middle" y="5">{name}</text>
        </g>)}
    </svg>
    <p>{path.length?path.join(' → '):'Client · Application · Redis · PostgreSQL'}</p>
  </div>
}
const metrics={requests:'Requests',hits:'Hits',misses:'Misses',reads:'DB reads',writes:'Cache writes',invalidations:'Invalidations',expirations:'Expirations'}

export function CacheLab(){
  const [guide,setGuide]=useState(0)
  const [state,setState]=useState(()=>prepare(0))
  const [key,setKey]=useState<Key>(keys[0])
  const [ttl,setTtl]=useState('30')
  const [jump,setJump]=useState('30')
  const [run,setRun]=useState(0)
  const entry=state.entries[key]
  const freshness=entryState(state,key)
  const invalid=(s:string)=>!/^\d+$/.test(s)||Number(s)<1||Number(s)>3600
  function load(i:number){
    setGuide(i)
    setKey(guides[i][2])
    setTtl('30')
    setJump('30')
    setState(prepare(i))
    setRun(run+1)
  }
  function act(action:Action){
    const seconds=action==='read'?Number(ttl):action==='advance'?Number(jump):1
    setState(transition(state,action,key,seconds))
    setRun(run+1)
  }
  return <>
    <div className="console-grid cache-console">
      <div className="builder">
        <div className="lab-row"><h2>Controls</h2>
          <Button variant="plain" onClick={()=>load(0)}><RotateCcw size={15} aria-hidden/>Reset</Button>
        </div>
        <label>Guided scenario<select value={guide} onChange={e=>load(Number(e.target.value))}>
          {guides.map(([name],i)=><option key={name} value={i}>{name}</option>)}
        </select></label>
        <p className="support" key={guide}>{guides[guide][3]} Each preset starts a new run.</p>
        <div className="two-fields">
          <label>Cache key<select value={key} onChange={e=>{
            setKey(keys[e.target.selectedIndex])
            setState({...state,path:[],event:'Key selected',message:'Send a request or inspect this key below.'})
          }}>{keys.map(k=><option key={k}>{k}</option>)}</select></label>
          <label>New TTL (s)<input value={ttl} inputMode="numeric" aria-invalid={invalid(ttl)} onChange={e=>setTtl(e.target.value)}/></label>
        </div>
        <Button disabled={invalid(ttl)} onClick={()=>act('read')}><Send aria-hidden size={16}/>Send request</Button>
        <a className="jump" href="#output">{state.event} · Inspect {key} ↓</a>
        <div className="two-fields">
          <label>Time step (s)<input value={jump} inputMode="numeric" aria-invalid={invalid(jump)} onChange={e=>setJump(e.target.value)}/></label>
          <Button variant="outline" disabled={invalid(jump)} onClick={()=>act('advance')}>Advance time</Button>
        </div>
        {(invalid(jump)||invalid(ttl)) && <p role="alert">Use whole seconds from 1 to 3600.</p>}
        <div className="tools">
          <Button variant="outline" onClick={()=>act('update')}>Update database</Button>
          <Button variant="outline" onClick={()=>act('invalidate')}>Invalidate key</Button>
          <Button variant="plain" onClick={()=>act('clear')}>Clear cache</Button>
        </div>
        <details><summary>What changes?</summary><p>Updating toggles the senior title in PostgreSQL only. TTL applies at insertion. Advancing time expires all due keys. Invalidation counts only removed entries.</p></details>
      </div>
      <div className="output" id="output" tabIndex={-1}>
        <div className="lab-row"><h2>Cache aside</h2><span className="label">Clock / {state.now}s</span></div>
        <div role="status" aria-atomic="true"><strong className="result">{state.event}</strong> {state.message}</div>
        <Network key={run} path={state.path}/>
        <div className="lab-row"><h3>{key}</h3><strong key={freshness} className="result" data-error={freshness==='Stale'||freshness==='Expired'}>{freshness}</strong></div>
        <dl className="values">
          <div><dt>Redis value</dt><dd key={entry?.value}>{entry?.value??'—'}</dd></div>
          <div><dt>Database value</dt><dd>{state.db[key]}</dd></div>
          <div><dt>Created at</dt><dd>{entry?entry.created+'s':'—'}</dd></div>
          <div><dt>Remaining TTL</dt><dd>{entry?entry.expires-state.now+'s':'—'}</dd></div>
        </dl>
      </div>
    </div>
    <h2 className="stats-title">Events across both keys</h2>
    <dl className="counters">
      {Object.entries(state.metrics).map(([metric,value])=><div key={metric}>
        <dt>{Object.entries(metrics).find(([k])=>k===metric)?.[1]}</dt><dd key={value}>{value}</dd>
      </div>)}
      <div><dt>Hit rate</dt><dd key={state.metrics.requests}>{hitRate(state.metrics)}</dd></div>
    </dl>
    <details><summary>Why keep stale data?</summary>
      <p>Longer lifetimes reduce database reads but can prolong stale results. This local model stores individual titles for 30 seconds by default. Job Board caches list URLs for 300 seconds and scans matching keys after job writes. The arrows describe logical steps led by the application. Redis never queries PostgreSQL directly.</p>
    </details>
  </>
}
