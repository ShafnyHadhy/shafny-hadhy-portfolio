import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { archiveSEO, pageMetadata } from '../../content/seo'
import { ProjectList } from '../../features/projects/ProjectList'
import { Container } from '../../components/ui'

export const metadata = pageMetadata('/projects', archiveSEO)

export default function Projects() {
  return (
    <Container className="archive">
      <div className="page-intro">
        <Link className="text-link" href="/#work"><ArrowLeft size={16} aria-hidden="true" />Back to home</Link>
        <h1>All projects</h1>
        <p>Web, mobile and automation projects, including team, academic and in-progress work.</p>
      </div>
      <h2 className="sr-only">Project list</h2>
      <ProjectList />
    </Container>
  )
}
