import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { ThemeProvider } from 'next-themes'
import { profile, currentRole } from '../content/profile'
import { origin } from '../content/seo'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import './globals.css'
import '../styles/components.css'
import '../styles/pages.css'

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  authors: [{ name: profile.name }],
  icons: { icon: '/s-logo.svg', apple: '/apple-touch-icon.png' },
  keywords: [profile.name, currentRole, profile.headline, 'Full-Stack Developer', 'React Developer',
    'Laravel Developer', 'Node.js Developer', 'Software Engineer Sri Lanka', 'Software Engineering Portfolio', 'SLIIT'],
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem enableColorScheme>
          <a href="#main" className="skip">Skip to content</a>
          <span id="top" tabIndex={-1} />
          <Header resume={profile.contact.resume} />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
