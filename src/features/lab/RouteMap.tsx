import type { Result, Step } from './api'

// Vocabulary only. Execution order, repeats and failures come from the recorded trace.
const stages: Step['stage'][] = ['Client','Router','Headers','Identity','Role','Validation','Database','Ownership','Business rule','Write','Response']

export function RouteMap({result}:{result:Result}){
  const skipped=stages.filter(name=>!result.trace.some(step=>step.stage===name))
  return <div className="route-map">
    <ol aria-label="Request path">
      {result.trace.map(({stage,failed},index)=>{
        const response=stage==='Response'
        const error=response && result.status>=400
        const state=failed?'Failed':error?'Error response':'Completed'
        return <li key={index} data-state={state} style={{animationDelay:index*160+'ms'}}>
          <span aria-hidden="true">{index>0?'→ ':''}</span>
          <div>
            <strong>{stage}</strong>
            <small>{state}{response?' · '+result.status:''}</small>
            <i aria-hidden="true">Active</i>
          </div>
        </li>
      })}
    </ol>
    {skipped.length>0 && <p><b>Skipped</b> · {skipped.join(' · ')}</p>}
  </div>
}
