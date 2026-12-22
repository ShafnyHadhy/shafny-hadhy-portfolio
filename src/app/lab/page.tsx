import Link from 'next/link'
import { Preview, PipelinePreview } from '@/features/lab/Preview'
import { ArrowUpRight } from 'lucide-react'
import { api,cache,lab,pipeline } from '@/content/lab'
import { pageMetadata } from '@/content/seo'
import { LinkButton } from '@/components/ui'

export const metadata=pageMetadata(lab.path,lab.meta)

export default function Lab(){
  return <>
    <header className="lab-cover">
      <div className="label">Engineering Lab / 03 experiments</div>
      <h1>Explore how<br/>software works<span>.</span></h1>
      <p>Trace a request, test a cache or run a deployment. All three experiments use fictional data in your browser.</p>
    </header>
    {[api,cache].map((item,i)=><article key={item.path} className="lab-story">
      <div>
        <div className="label">0{i+1} / {i?'Redis · PostgreSQL · TTL':'HTTP · REST · Access control'}</div>
        <h2>{item.name}</h2>
        <p>{item.meta.description}</p>
        <LinkButton href={item.path} prefetch={false}>Open {item.name}<ArrowUpRight size={17} aria-hidden /></LinkButton>
      </div>
      <Preview caching={i===1}/>
    </article>)}
    <article className="lab-story">
      <div>
        <div className="label">03 / GitHub Actions · Oracle Cloud</div>
        <h2>{pipeline.name}</h2>
        <p>{pipeline.meta.description}</p>
        <LinkButton href={pipeline.path} prefetch={false}>Open {pipeline.name}<ArrowUpRight size={17} aria-hidden /></LinkButton>
      </div>
      <PipelinePreview />
    </article>
    <footer className="bench-foot"><Link prefetch={false} href="/projects/job-board#engineering">Inside Job Board <ArrowUpRight size={17} aria-hidden /></Link>
      <Link prefetch={false} href="/projects/job-board#delivery">Inspect the deployment workflow <ArrowUpRight size={17} aria-hidden /></Link></footer>
  </>
}
