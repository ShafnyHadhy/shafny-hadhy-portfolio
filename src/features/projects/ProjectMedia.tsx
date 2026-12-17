import Image from 'next/image'
import type { Project, ProjectLink, Screenshot } from '../../content/models'

export function Shot({ shot, eager = false }: { shot: Screenshot; eager?: boolean }) {
  return (
    <figure>
      <Image overrideSrc={shot.src} sizes="(max-width: 860px) 90vw, 760px"
        loading={eager ? 'eager' : 'lazy'} src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} />
      <figcaption>{shot.caption}</figcaption>
    </figure>
  )
}

export function DeploymentNote({ project }: { project: Project }) {
  const { deployment } = project
  if (deployment.state !== 'owner-confirmed') return null
  return <p>Backend {deployment.backend} according to the project owner. Full application behavior has not been independently tested.</p>
}

export function ProjectLinks({ project, source }: { project: Project; source?: ProjectLink }) {
  const { deployment } = project
  return (
    <div className="links">
      {project.links.map(link => {
        if (link.kind === 'site' && !link.frontendCheckedOn && deployment.state !== 'verified') {
          return <a key={link.href} href={link.href}>Frontend URL (unverified)</a>
        }
        const target = link.kind === 'github' && source ? source : link
        return <a key={target.href} href={target.href}>{target.label}</a>
      })}
    </div>
  )
}
