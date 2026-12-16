import { projects, featuredIds } from '../../content/projects'
import { caseStudies } from '../../content/caseStudies'
import type { Project } from '../../content/models'
import { studyPath } from '../../content/seo'
import { FilterList } from './FilterList'
import { DeploymentNote, ProjectLinks, Shot } from './ProjectMedia'

function ProjectEntry({ project }: { project: Project }) {
  const study = caseStudies.find(item => item.projectId === project.id)
  const { contribution } = project
  return (
    <article data-project={project.slug}>
      <h3>{project.title}</h3>
      <p>{project.popupContext ?? project.context} · {project.category}</p>
      <p>{project.does}</p>
      {study && (
        <a data-study={study.slug} href={studyPath(study.slug)}>
          Read {project.title} case study
        </a>
      )}
      <details>
        <summary>Details for {project.title}</summary>
        {project.screenshot && <Shot shot={project.screenshot} />}
        <p>{project.tech.join(' · ')}</p>
        {project.problem && <p><strong>Problem</strong> — {project.problem}</p>}
        <p><strong>Solution</strong> — {project.solution}</p>
        {contribution.kind === 'team' && (
          <>
            <h4>My contribution</h4>
            <ul>{contribution.responsibilities.map(item => <li key={item}>{item}</li>)}</ul>
          </>
        )}
        {contribution.kind === 'team-only' && <p>The following work describes the team’s implementation.</p>}
        {project.details?.map(group => (
          <div key={group.heading}>
            <h4>{group.heading}</h4>
            <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        ))}
        <DeploymentNote project={project} />
        <ProjectLinks project={project} />
      </details>
    </article>
  )
}

export function ProjectList({ home = false }: { home?: boolean }) {
  const rank = (p: Project) => featuredIds.includes(p.id) ? featuredIds.indexOf(p.id) : featuredIds.length
  const ordered = home ? [...projects].sort((a, b) => rank(a) - rank(b)) : projects
  const entries = ordered.map(project => ({
    id: project.id, category: project.category, content: <ProjectEntry project={project} />,
  }))
  return <FilterList home={home} entries={entries} />
}
