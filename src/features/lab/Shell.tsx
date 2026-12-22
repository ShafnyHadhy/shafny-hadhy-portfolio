import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { api,cache,pipeline } from '@/content/lab'

export function Shell({kind,children}:{kind:'api'|'cache'|'pipeline';children:ReactNode}){
  const first=kind==='api'
  const item={api,cache,pipeline}[kind]
  const next={api:cache,cache:pipeline,pipeline:api}[kind]
  return <>
    <Link prefetch={false} className="text-link" href="/lab"><ArrowLeft size={16} aria-hidden/>Engineering Lab</Link>
    <header className="bench-head">
      <div>
        <div className="label">Experiment / 0{first?1:kind==='cache'?2:3}</div>
        <h1>{item.name}</h1>
      </div>
      <p>Local simulation · Fictional data<br/>Reset or reload to start over.</p>
    </header>
    <noscript>Enable JavaScript to run this experiment. The Job Board case study below works without it.</noscript>
    {children}
    <footer className="bench-foot">
      <Link prefetch={false} href={kind==='pipeline'?'/projects/job-board#delivery':'/projects/job-board#engineering'}>{kind==='pipeline'?'Job Board deployment workflow':'Job Board engineering decisions'} <ArrowUpRight aria-hidden size={17}/></Link>
      <Link prefetch={false} href={next.path}>{next.name} <ArrowUpRight aria-hidden size={17}/></Link>
    </footer>
  </>
}
