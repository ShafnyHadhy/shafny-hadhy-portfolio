import Link from 'next/link'
import { archiveSEO, pageMetadata } from '../../content/seo'
import { ProjectList } from '../../features/projects/ProjectList'

export const metadata = pageMetadata('/projects', archiveSEO)

export default function Projects() {
  return (
    <>
      <Link href="/#work">Back to home</Link>
      <h1>All projects</h1>
      <p>Web, mobile and automation projects, including team, academic and in-progress work.</p>
      <h2 className="sr-only">Project list</h2>
      <ProjectList />
    </>
  )
}
