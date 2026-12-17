import { useId } from 'react'
import type { NodeName, Transfer } from './cache'

const nodes: Record<NodeName, [number, number]> = {
  Client: [200, 27], Application: [200, 116], Redis: [85, 220], PostgreSQL: [315, 220],
}

// Parallel lanes run from the boundary of one node to the next.
const lanes = [
  ['Client', 'Application', 192, 50, 192, 91],
  ['Application', 'Client', 208, 93, 208, 52],
  ['Application', 'Redis', 151, 139, 90, 195],
  ['Redis', 'Application', 110, 197, 171, 141],
  ['Application', 'PostgreSQL', 249, 139, 310, 195],
  ['PostgreSQL', 'Application', 290, 197, 229, 141],
] as const

export function Network({path, preview=false}:{path:Transfer[]; preview?:boolean}){
  const id=useId()
  return <div className="network">
    <svg viewBox="0 0 400 250" aria-hidden="true">
      <defs>
        {['used','idle'].map(tone=><marker id={id+tone} key={tone} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <polygon points="0 0, 6 3, 0 6" fill={tone==='used'?'var(--accent)':'var(--interactive)'}/>
        </marker>)}
      </defs>
      {lanes.map(([from,to,x,y,endX,endY])=>{
        const used=path.some(([a,b])=>a===from && b===to)
        return <g key={from+to} data-from={from} data-to={to} data-used={used}>
          <path d={`M${x} ${y}L${endX} ${endY}`} className={used?'travel':'idle-wire'}
            markerEnd={'url(#'+id+(used?'used':'idle')+')'}/>
          {!preview && path.map(([a,b],i)=>a===from && b===to &&
            <circle key={i} cx={x} cy={y} r="5" style={{
              animationDelay:i*340+'ms', transform:`translate(${endX-x}px,${endY-y}px)`,
            }}/>)}
        </g>
      })}
      {Object.entries(nodes).map(([name,[x,y]])=>
        <g key={name} transform={`translate(${x} ${y})`} data-used={path.some(([a,b])=>a===name||b===name)}>
          <rect x="-68" y="-23" width="136" height="46" rx="7"/>
          <text textAnchor="middle" y="5">{name}</text>
        </g>)}
    </svg>
    {!preview && <p>{path.length?path.map(([from,to,action],i)=>
      <span key={i} style={{animationDelay:i*340+'ms'}}>{i+1}. {action} · {from} → {to}</span>
    ):'The application checks Redis and reads PostgreSQL only on a miss.'}</p>}
  </div>
}
