import Link from 'next/link'
import { ArrowUpRight, Braces, Database, Layers, Server, Monitor } from 'lucide-react'
import { api,cache,lab } from '@/content/lab'
import { pageMetadata } from '@/content/seo'
import { LinkButton } from '@/components/ui'

export const metadata=pageMetadata(lab.path,lab.meta)

export default function Lab(){
  return <>
    <header className="lab-cover">
      <div className="label">Engineering Lab / 02 experiments</div>
      <h1>Explore how<br/>software works<span>.</span></h1>
      <p>Send a request. Change a record. Follow the decisions behind the response. Both experiments run in your browser with fictional data.</p>
    </header>
    {[api,cache].map((item,i)=><article key={item.path} className="lab-story">
      <div>
        <div className="label">0{i+1} / {i?'Redis · PostgreSQL · TTL':'HTTP · REST · Access control'}</div>
        <h2>{item.name}</h2>
        <p>{item.meta.description}</p>
        <LinkButton href={item.path} prefetch={false}>Open {item.name}<ArrowUpRight size={17} aria-hidden /></LinkButton>
      </div>
      <div className="specimen">
        <div className="label">{i?'Cache aside / example':'POST /api/applications/1'}</div>
        <div className="snapshot">
          {(i?[Monitor,Server,Layers,Database]:[Braces,Server,Database]).map((Icon,j)=>
            <span key={j}><Icon aria-hidden size={24}/>{(i?['Client','App','Redis','SQL']:['Request','Role check','Insert'])[j]}</span>)}
        </div>
        <details><summary>{i?'What changes on a hit?':'What if the token is missing?'}</summary>
          <p>{i?'Redis returns the cached value to the application. The database sees no read.':'Authentication returns 401 before the role check or insertion. Try the Missing token preset.'}</p>
        </details>
      </div>
    </article>)}
    <footer className="bench-foot"><Link prefetch={false} href="/projects/job-board#engineering">Inside Job Board <ArrowUpRight size={17} aria-hidden /></Link>
      <Link prefetch={false} href="/projects/job-board#delivery">Inspect the deployment workflow <ArrowUpRight size={17} aria-hidden /></Link></footer>
  </>
}
