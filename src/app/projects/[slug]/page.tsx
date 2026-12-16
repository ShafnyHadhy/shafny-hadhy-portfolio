import { Container, SectionHeading } from '../../../components/ui'
import { notFound } from 'next/navigation'
import { caseStudies } from '../../../content/caseStudies'
import { projects } from '../../../content/projects'
import { pageMetadata, studyPath } from '../../../content/seo'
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
  return (
    <Container className="study">
      <article>
        <header className="page-intro">
          <ReturnLink />
          <h1>{study.title}</h1>
          <p>{study.summary}</p>
          <ProjectLinks project={project} source={study.source} />
        </header>
        <div className="study-layout">
          <nav className="study-nav" aria-label="Case study">
            {study.sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.label}</a>)}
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
                  </div>
                ))}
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
