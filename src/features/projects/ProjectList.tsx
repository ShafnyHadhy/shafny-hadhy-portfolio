import { ArrowUpRight, Plus, Layers, Smartphone, Workflow } from 'lucide-react'
import { Card, TechnologyTag } from '../../components/ui'
import { homeOrder } from '../../content/home'
import { FeaturedWork } from '../home/FeaturedWork'
import { projects } from '../../content/projects'
import { caseStudies } from '../../content/caseStudies'
import type { Project } from '../../content/models'
import { studyPath } from '../../content/seo'
import { FilterList } from './FilterList'
import { DeploymentNote, ProjectLinks, Shot } from './ProjectMedia'

export function ProjectCard({ project }: { project: Project }) {
  const study = caseStudies.find(item => item.projectId === project.id)
  const Icon = project.category === 'Mobile App' ? Smartphone : project.category === 'Web App' ? Layers : Workflow
  return (
    <Card data-project={project.slug} className="project-card">
      <div className="project-meta label">
        <Icon aria-hidden="true" size={18} />{project.category}
        <span>{project.contribution.kind === 'solo' ? 'Solo' : 'Team'} · {{
          implemented: 'Implemented', interface: 'Interface', 'in-development': 'In development',
        }[project.implementation]}</span>
      </div>
      <h3>{project.title}</h3>
      <p className="summary">{project.does}</p>
      <div className="tags">{project.tech.map(tech => <TechnologyTag key={tech}>{tech}</TechnologyTag>)}</div>
      {study && (
        <a className="text-link study-link" data-study={study.slug} href={studyPath(study.slug)}>
          Read <span className="sr-only">{project.title}</span> case study <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      )}
      <ProjectDetails project={project} />
    </Card>
  )
}

function ProjectDetails({ project }: { project: Project }) {
  const { contribution } = project
  return (
    <details>
      <summary>Details<span className="sr-only"> for {project.title}</span><Plus size={17} aria-hidden="true" /></summary>
      <div className="prose">
        <p className="support">{project.popupContext ?? project.context}</p>
        {project.screenshot && <Shot shot={project.screenshot} />}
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
      </div>
    </details>
  )
}

export function ProjectList({ home = false }: { home?: boolean }) {
  const rank = (p: Project) => homeOrder.includes(p.id) ? homeOrder.indexOf(p.id) : homeOrder.length
  const ordered = home ? [...projects].sort((a, b) => rank(a) - rank(b)) : projects
  const entries = ordered.map(project => ({
    id: project.id, category: project.category, content: home && homeOrder.includes(project.id)
      ? <FeaturedWork project={project} details={<ProjectDetails project={project} />} />
      : <ProjectCard project={project} />,
  }))
  return <FilterList home={home} entries={entries} />
}
