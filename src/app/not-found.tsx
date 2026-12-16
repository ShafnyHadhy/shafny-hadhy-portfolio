import { ArrowLeft } from 'lucide-react'
import { Container, LinkButton } from '../components/ui'

export default function NotFound() {
  return (
    <Container className="page-intro">
      <p className="label text-accent-ink">404</p>
      <h1>Page not found</h1>
      <LinkButton href="/"><ArrowLeft size={18} aria-hidden="true" />Return home</LinkButton>
    </Container>
  )
}
