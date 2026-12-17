import { ArrowLeft } from 'lucide-react'
import { Container, LinkButton } from '../components/ui'
import { profile } from '../content/profile'

export const metadata = { title: 'Page not found | ' + profile.name, robots: { index: false } }

export default function NotFound() {
  return (
    <Container className="page-intro">
      <p className="label text-accent-ink">404</p>
      <h1>Page not found</h1>
      <LinkButton href="/"><ArrowLeft size={18} aria-hidden="true" />Return home</LinkButton>
    </Container>
  )
}
