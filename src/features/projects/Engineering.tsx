import { Activity, Boxes, CircuitBoard, Database, GitBranch, Network, Server, SquareCode } from 'lucide-react'
import { CodePanel } from '../../components/ui'
import { pipeline, relations, requests, type Circuit, type Station } from '../../content/engineering'

const icons = [SquareCode, Server, GitBranch, Database, CircuitBoard, Boxes, Database]

export function Architecture({ circuit }: { circuit: Circuit }) {
  return (
    <div className="schematic">
      <div className="drawing-key label"><Network size={16} aria-hidden />{circuit.title}<small>Select a node</small></div>
      <div className="board diagram" role="group" aria-label={circuit.title}>
        <svg viewBox="0 0 300 300" preserveAspectRatio="none" aria-hidden="true">
          {circuit.paths.map(d => <path key={d} d={d} pathLength="1" />)}
        </svg>
        {circuit.nodes.map(([column,row,name,detail], index) => {
          const Icon = icons[index]
          return (
            <div className="station" key={name}>
              <label style={{gridColumn:column,gridRow:row}}>
                <input className="sr-only" type="radio" name="system" defaultChecked={!index} aria-describedby={'node-'+index} />
                <Icon size={18} aria-hidden />{name}
              </label>
              <p id={'node-'+index}><strong>{name}</strong> {detail}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function Steps({ stages, name }: { stages: Station[]; name: string }) {
  return (
    <>
      <div className="steps" role="group" aria-label={name}>
        {stages.map(([title, text], index) => (
          <div key={title} className="phase">
            <label>
              <input className="sr-only" type="radio" name={name} defaultChecked={!index} aria-describedby={name+'-'+index} />
              <span aria-hidden="true">0{index+1}</span>{title}
            </label>
            <p id={name+'-'+index}><strong>{title}</strong> {text}</p>
          </div>
        ))}
      </div>
      <div className="path-meter" aria-hidden="true">{stages.map(([title]) => <i key={title} />)}</div>
    </>
  )
}

export function RequestFlow() {
  return (
    <div className="trace">
      <h3><Activity size={20} aria-hidden />Follow a request</h3>
      <p className="support">Conceptual walkthrough. Pick a path, then select a step or use the arrow keys. No network traffic.</p>
      <div className="modes" role="group" aria-label="Request path">
        {requests.map(({label,endpoint,stages},i) => (
          <div className="mode" key={label}>
            <label><input className="sr-only" type="radio" name="request" defaultChecked={!i} />{label}</label>
            <div className="route-trace">
              <code>{endpoint}</code>
              <Steps name={'request-'+i} stages={stages} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function DataModel() {
  return (
    <figure className="relations">
      <figcaption className="label">Prisma / simplified relationships</figcaption>
      {relations.map(([from,count,to,field]) => (
        <div key={from+to}><b>{from}</b><span>{count}</span><b>{to}<small>{field}</small></b></div>
      ))}
      <CodePanel title="Application · schema.prisma">{'@@unique([jobId, userId])'}</CodePanel>
      <p className="support">Two requests can pass an application check at the same time. Enforcing uniqueness at insert keeps both from succeeding.</p>
    </figure>
  )
}

export function Delivery() {
  return (
    <div className="trace" id="delivery">
      <h3><GitBranch size={20} aria-hidden />From commit to Oracle Cloud</h3>
      <p className="support">Select a stage to inspect the release workflow. Deployment runs separately from API traffic.</p>
      <Steps stages={pipeline} name="deployment" />
      <a className="text-link" href="/lab/pipeline-simulator">Try the CI/CD Pipeline Simulator</a>
      <p className="support">At revision ca76074, GitHub recorded a successful <a href="https://github.com/ShafnyHadhy/jobboard-api/actions/runs/49072772820">CI run</a> and <a href="https://github.com/ShafnyHadhy/jobboard-api/actions/runs/49072812894">deployment run</a>. A separate manual SSH check tests connectivity.</p>
    </div>
  )
}
