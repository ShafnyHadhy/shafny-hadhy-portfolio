import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ThemeProvider } from 'next-themes'
import { location, profile, currentRole } from '../content/profile'
import { origin } from '../content/seo'
import '@/app/globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  authors: [{ name: profile.name }],
  icons: { icon: '/s-logo.svg' },
  keywords: [profile.name, currentRole, profile.headline, 'Full-Stack Developer', 'React Developer',
    'Laravel Developer', 'Node.js Developer', 'Software Engineer Sri Lanka', 'Software Engineering Portfolio', 'SLIIT'],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class">
          <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
          <header id="top" tabIndex={-1}>
            <nav className="links" aria-label="Main">
              <Link href="/#top">Home</Link>
              <Link href="/#about">About</Link>
              <Link href="/#work">Work</Link>
              <Link href="/projects">Projects</Link>
              <Link href="/#toolkit">Toolkit</Link>
              <Link href="/#experience">Experience</Link>
              <Link href="/#contact">Contact</Link>
            </nav>
          </header>
          <main id="main" tabIndex={-1}>{children}</main>
          <footer className="links">
            <span>© {new Date().getFullYear()} {profile.name} · {location}</span>
            <a href="#top">Back to top</a>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  )
}
