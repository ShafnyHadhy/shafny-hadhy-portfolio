import type { ReactNode } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Braces, CalendarDays, Cloud, Database, Layers, Video } from 'lucide-react'
import type { Project } from '../../content/models'
import { highlights } from '../../content/home'
import { studyPath } from '../../content/seo'
import { StatusIndicator } from '../../components/ui'

function FeatureIndex() {
  return (
    <ol className="feature-index" aria-label="Job Board engineering features">
      <li><Braces size={16} aria-hidden="true" />REST API</li>
      <li><Database size={16} aria-hidden="true" />PostgreSQL search</li>
      <li><Layers size={16} aria-hidden="true" />Redis cache</li>
      <li><Cloud size={16} aria-hidden="true" />OCI delivery</li>
    </ol>
  )
}

function Contributions() {
  return (
    <figure data-reveal="services" className="services">
      <figcaption className="label">My service contributions</figcaption>
      <div><Video aria-hidden="true" />Telemedicine <small>Developed</small></div>
      <div><CalendarDays aria-hidden="true" />Appointments <small>Shared</small></div>
    </figure>
  )
}

export function FeaturedWork({ project, details }: { project: Project; details: ReactNode }) {
  const { slug, screenshot } = project
  if (slug !== 'job-board' && slug !== 'carebridge' && slug !== 'cocosmart') {
    return (
      <article data-project={slug} data-reveal="support" className="support-project">
        <div>
          <h3 className="line-mask"><span>{project.title}</span></h3>
          {project.implementation === 'in-development' && <StatusIndicator tone="warning">In development</StatusIndicator>}
        </div>
        <p>{project.does}</p>
        {details}
      </article>
    )
  }

  const item = highlights[slug]
  return (
    <article data-project={slug} className={slug === 'job-board' ? 'flagship' : 'companion'}>
      {screenshot ? (
        <div className="project-visual">
          <div data-reveal="image" className="preview">
            <Image src={screenshot.src} alt={screenshot.alt} width={screenshot.width} height={screenshot.height}
              sizes="(max-width: 959px) 90vw, (max-width: 1440px) 49vw, 720px" />
          </div>
          {slug === 'job-board' && <FeatureIndex />}
        </div>
      ) : <Contributions />}
      <div data-reveal="story" className="project-story">
        <p className="label">{item.role}</p>
        <h3 className="line-mask"><span>{item.title}</span></h3>
        <p>{item.summary}</p>
        <p>{item.evidence}</p>
        {'delivery' in item && <p>{item.delivery}</p>}
        <a className="text-link" href={studyPath(slug)} data-study={slug}>
          Read <span className="sr-only">{item.title}</span> case study <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}
