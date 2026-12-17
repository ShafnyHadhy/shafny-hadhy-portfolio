import { execute, initialStore, preset } from './api'
import { initialCache, transition } from './cache'
import { Network } from './Network'

function Example({caching,second}:{caching:boolean;second:boolean}){
  if(caching){
    const cold=transition(initialCache(),'read','jobs:1',30)
    const result=second?transition(cold,'read','jobs:1',30):cold
    return <>
      <Network path={result.path} preview/>
      <p><strong data-tone={result.event}>{result.event}</strong> · {result.metrics.reads-(second?cold.metrics.reads:0)} database {second?'reads':'read'} on this request</p>
    </>
  }
  const result=execute(preset(second?5:3),initialStore())
  return <>
    <ol className="sample-stages">
      {result.trace.map(({stage,failed},i)=><li key={i} data-error={failed}>
        <span aria-hidden="true">{failed?'×':'→'}</span> {stage}
      </li>)}
    </ol>
    <p><strong data-tone={second?'Failed':'Success'}>{result.status}</strong> · {second?'Missing identity stops the request before any write.':'The seeker’s application is saved in this example.'}</p>
  </>
}

export function Preview({caching}:{caching:boolean}){
  const options=caching?['Cold cache','Repeat read']:['Authenticated','Missing token']
  return <div className="specimen">
    <div className="label">{caching?'Cache aside':'POST /api/applications/1'} · Simulation</div>
    <div className="compare" role="group" aria-label={caching?'Cache simulation':'API simulation'}>
      {options.map((name,i)=><div key={name} className="choice">
        <label><input className="sr-only" type="radio" defaultChecked={i===0} name={caching?'cache':'auth'}
          aria-describedby={(caching?'cache':'auth')+i}/>{name}</label>
        <div className="sample" id={(caching?'cache':'auth')+i}>
          <Example caching={caching} second={i===1}/>
        </div>
      </div>)}
    </div>
    <details><summary>{caching?'What changes on a hit?':'What if the token is missing?'}</summary>
      <p>{caching?'The application receives the cached value and skips PostgreSQL.':'Authentication returns 401 before the role check or insertion. Try the Missing token preset.'}</p>
    </details>
  </div>
}
