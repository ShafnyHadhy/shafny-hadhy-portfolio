import type { ReactNode } from 'react'
import Image from 'next/image'
import { ArrowUpRight, CalendarDays, Video } from 'lucide-react'
import type { Project } from '../../content/models'
import { highlights } from '../../content/home'
import { studyPath } from '../../content/seo'
import { StatusIndicator } from '../../components/ui'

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
          <h3>{project.title}</h3>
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
        <div data-reveal="image" className="preview">
          <Image src={screenshot.src} alt={screenshot.alt} width={screenshot.width} height={screenshot.height}
            sizes="(max-width: 959px) 90vw, (max-width: 1440px) 49vw, 720px" />
        </div>
      ) : <Contributions />}
      <div data-reveal="story" className="project-story">
        <p className="label">{item.role}</p>
        <h3>{item.title}</h3>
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
