import { ArrowUp } from 'lucide-react'
import { location, profile } from '../../content/profile'
import { Container } from '../ui'

const socialIcons = {
  LinkedIn: <path fillRule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm3 3a1.8 1.8 0 1 0 0 3.6A1.8 1.8 0 0 0 6 4ZM4.4 9v10.5h3.2V9Zm5.2 0v10.5h3.2v-5.2c0-1.4.3-2.7 2-2.7s1.8 1.5 1.8 2.8v5.1h3.2v-5.8c0-2.9-.6-5-3.9-5-1.6 0-2.7.8-3.2 1.7V9Z" />,
  GitHub: <path d="M12 .3a12 12 0 0 0-3.8 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.54-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.31.76-1.61-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.31c0 .32.22.7.83.58A12 12 0 0 0 12 .3Z" />,
}

export function Footer() {
  return (
    <footer className="site-footer">
      <Container className="footer-inner">
        <span>© {new Date().getFullYear()} {profile.name} · {location}</span>
        <div className="links">
          {profile.contact.social.map(link => (
            <a key={link.href} href={link.href} aria-label={link.label} title={link.label}
              className="size-11 justify-center">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                {socialIcons[link.label]}
              </svg>
            </a>
          ))}
          <a href="#top">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </Container>
      <span aria-hidden="true" id="page-end" />
    </footer>
  )
}
