import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { location, profile } from '../../content/profile'
import { Container } from '../ui'

export function Footer() {
  return (
    <footer className="site-footer">
      <Container className="footer-inner">
        <span>© {new Date().getFullYear()} {profile.name} · {location}</span>
        <div className="links">
          {profile.contact.social.map(link => (
            <a key={link.href} href={link.href}>{link.label}<ArrowUpRight size={15} aria-hidden="true" /></a>
          ))}
          <a href="#top">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </Container>
      <span aria-hidden="true" id="page-end" />
    </footer>
  )
}
