import { circuits } from '../../../content/engineering'
import { Architecture, RequestFlow, Delivery, DataModel } from '../../../features/projects/Engineering'
import '../../../styles/studies.css'
import { Container, SectionHeading } from '../../../components/ui'
import { notFound } from 'next/navigation'
import { caseStudies } from '../../../content/caseStudies'
import { projects } from '../../../content/projects'
import { origin, pageMetadata, studyPath } from '../../../content/seo'
import { DeploymentNote, ProjectLinks, Shot } from '../../../features/projects/ProjectMedia'
import { ReturnLink } from '../../../features/projects/ReturnLink'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }))
}

function findStudy(slug: string) {
  return caseStudies.find(study => study.slug === slug) ?? notFound()
}

export async function generateMetadata({ params }: Props) {
  const study = findStudy((await params).slug)
  return pageMetadata(studyPath(study.slug), study.meta)
}

export default async function Study({ params }: Props) {
  const study = findStudy((await params).slug)
  const project = projects.find(item => item.id === study.projectId) ?? notFound()
  const circuit = circuits[study.slug]
  const flagship = study.slug === 'job-board'
  return (
    <Container className={'study ' + study.slug}>
      <article>
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'TechArticle',
            headline: study.title,
            description: study.summary,
            url: origin + studyPath(study.slug),
            about: { '@type': 'SoftwareApplication', name: project.title },
          }).replace(/</g, '\\u003c'),
        }} />
        <ReturnLink />
        <header className="study-lead">
          <div className="page-intro">
            <div className="label">{project.contribution.kind === 'solo' ? 'Solo' : 'Team'} project / {circuit.focus}</div>
            <h1>{study.title}</h1>
            <p>{study.summary}</p>
            <ProjectLinks project={project} source={study.source} />
          </div>
          <Architecture circuit={circuit} />
        </header>
        <div className="study-layout">
          <nav className="study-nav" aria-label="Case study">
            <span className="label">In this study</span>
            {study.sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.label}</a>)}
            {flagship && <a href="#delivery">Deployment pipeline</a>}
          </nav>
          <div className="study-copy">
            {study.sections.map((section, index) => (
              <section className="prose" id={section.id} key={section.id} tabIndex={-1}>
                <SectionHeading index={index + 1}>{section.label}</SectionHeading>
                {section.id === 'status' && <DeploymentNote project={project} />}
                {section.text?.map(text => <p key={text}>{text}</p>)}
                {section.facts && (
                  <dl>
                    {section.facts.map(([term, value]) => (
                      <div key={term}><dt>{term}</dt><dd>{value}</dd></div>
                    ))}
                  </dl>
                )}
                {section.groups?.map(group => (
                  <div key={group.heading}>
                    <h3>{group.heading}</h3>
                    {'text' in group ? <p>{group.text}</p> : (
                      <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
                    )}
                    {flagship && group.heading === 'Data model' && <DataModel />}
                  </div>
                ))}
                {flagship && section.id === 'features' && <RequestFlow />}
                {flagship && section.id === 'engineering' && <Delivery />}
                {section.note && <p>{section.note}</p>}
                {section.screenshots?.map(shot => (
                  <Shot key={shot.src} shot={shot} eager={section.id === 'overview'} />
                ))}
              </section>
            ))}
            <ReturnLink />
          </div>
        </div>
      </article>
    </Container>
  )
}
