'use client'

import { useState } from 'react'
import { RouteMap } from './RouteMap'
import { Copy, RotateCcw, Send } from 'lucide-react'
import { Button } from '@/components/ui'
import { actors, address, execute, initialStore, preset, routes, scenarios, statusText, type Draft, type Result } from './api'

function Inspector({result}:{result:Result}){
  const [feedback,setFeedback]=useState('')
  async function copy(){
    try { await navigator.clipboard.writeText(result.json); setFeedback('Copied') }
    catch { setFeedback('Select the JSON to copy manually.') }
  }
  return <>
    <RouteMap result={result}/>
    <ol className="flight">
      {result.trace.map(({stage,detail,failed},i)=>
        <li key={i} data-error={failed} style={{animationDelay:i*160+'ms'}}>
          <strong>{failed?'Stopped · ':''}{stage}</strong><span>{detail}</span>
        </li>)}
    </ol>
    <div className="payload">
      <div className="lab-row">
        <code>{Object.entries(result.headers).map(([key,value])=>key+': '+value).join('\n')}</code>
        <Button variant="outline" onClick={copy}><Copy size={15} aria-hidden/>Copy JSON</Button>
      </div>
      <span role="status">{feedback}</span>
      <pre role="region" tabIndex={0} aria-label="Response JSON"><code>{result.json.split(/("(?:[^"\\]|\\.)*":?|true|false|\d+)/g)
        .map((part,i)=><span key={i} className={i%2===0?'':part.endsWith(':')?'property':'literal'}>{part}</span>)}</code></pre>
    </div>
  </>
}

export function ApiExplorer(){
  const [scenario,setScenario]=useState(0)
  const [draft,setDraft]=useState(()=>preset(0))
  const [store,setStore]=useState(initialStore)
  const [result,setResult]=useState<Result>()
  const [run,setRun]=useState(0)
  const {route,actor}=draft
  const reading=route.method==='GET'
  const list=route.path==='/api/jobs'
  function change(fields:Partial<Draft>){
    setDraft({...draft,...fields})
    setResult(undefined)
  }
  function load(index:number){
    setScenario(index)
    setDraft(preset(index))
    setResult(undefined)
  }
  function send(){
    const output=execute(draft,store)
    setResult(output)
    setStore(output.store)
    setRun(n=>n+1)
  }
  return <>
    <div className="console-grid">
      <div className="builder">
        <div className="lab-row"><h2>Request</h2>
          <Button variant="plain" onClick={()=>{load(0);setStore(initialStore())}}><RotateCcw size={15} aria-hidden/>Reset</Button>
        </div>
        <label>Scenario<select value={scenario} onChange={e=>load(Number(e.target.value))}>
          {scenarios.map(([name],i)=><option key={name} value={i}>{name}</option>)}
        </select></label>
        <div className="method-row">
          <label>Method<select value={route.method} onChange={e=>{
            const next=routes.find(item=>item.method===e.target.value)
            if(next) change({route:next,body:preset(next.method==='PATCH'?7:3).body})
          }}>
            {['GET','POST','PATCH'].map(m=><option key={m}>{m}</option>)}
          </select></label>
          <label>Endpoint<select value={routes.indexOf(route)} onChange={e=>{
            const next=routes[Number(e.target.value)]
            if(next) change({route:next,body:preset(next.method==='PATCH'?7:3).body})
          }}>
            {routes.map((item,i)=>item.method===route.method && <option key={i} value={i}>{item.path}</option>)}
          </select></label>
        </div>
        {list?<div className="two-fields">
          <label>Search<input placeholder="All open titles" value={draft.search} maxLength={100} onChange={e=>change({search:e.target.value})}/></label>
          <label>Limit (1–50)<input inputMode="numeric" value={draft.limit} onChange={e=>change({limit:e.target.value})}/></label>
        </div>:<label>Job ID<input inputMode="numeric" value={draft.id} maxLength={12} onChange={e=>change({id:e.target.value})}/></label>}
        <label>Identity<select value={actor} onChange={e=>change({actor:actors[e.target.selectedIndex]})}>
          {actors.map(name=><option key={name}>{name}</option>)}
        </select></label>
        {!reading && <>
          <label>Content-Type<select value={draft.contentType} onChange={e=>change({contentType:e.target.value})}>
            <option>application/json</option><option>text/plain</option>
          </select></label>
          <label>JSON body<textarea value={draft.body} rows={4} spellCheck={false} onChange={e=>change({body:e.target.value})}/></label>
        </>}
        <code className="envelope">{route.method} {address(draft)}{'\n'}Accept: application/json{'\n'}Authorization: {actor==='Visitor'?'None':'Bearer mock-'+actor.toLowerCase().replace(' ','-')}</code>
        <Button onClick={send}><Send size={16} aria-hidden/>Send request</Button>
        <a className="jump" href="#output">{result?result.status+' '+statusText[result.status]+' · View response ↓':'View sample jobs ↓'}</a>
        <p className="support">Presets keep your local changes. Reset restores the three jobs and clears applications.</p>
      </div>
      <div className="output" id="output" tabIndex={-1}>
        <div className="lab-row"><h2>Execution trace</h2>
          <span className="result" data-tone={result && result.status<400?'Success':undefined} data-error={result && result.status>=400}>{result?result.status+' '+statusText[result.status]:'Ready'}</span>
        </div>
        <p role="status" aria-atomic="true">{result?result.status+' · '+result.explanation:'Send a request, then change the identity or request data and send it again.'}</p>
        {result?<Inspector key={run} result={result}/>:<div className="seed">
          <h3 className="label">Local database / Jobs</h3>
          {store.jobs.map(job=><div key={job.id}><code>0{job.id}</code><strong>{job.title}</strong><span>{job.owner} · {job.open?'Open':'Closed'}</span></div>)}
          <p className="support">Applications saved · {store.applications.length}</p>
        </div>}
      </div>
    </div>
    <details><summary>How does this compare with Job Board?</summary>
      <p>The route shapes and role checks follow Job Board. This browser model uses one seeker, two employers, mock identities and simple title matching. It omits JWT verification, rate limits and feed caching. Only title edits and optional cover letters are supported. Use fictional input only.</p>
    </details>
  </>
}
