import type { ReactNode } from 'react'
import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { ThemeProvider } from 'next-themes'
import { profile, currentRole } from '../content/profile'
import { origin } from '../content/seo'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import './globals.css'
import '../styles/components.css'
import '../styles/pages.css'

const GeistSans = localFont({
  src: '../fonts/Geist-Latin.woff2',
  variable: '--font-geist-sans',
  weight: '100 900',
  // Keep Arial optional on systems without it rather than registering a local-only face.
  adjustFontFallback: false,
  fallback: ['Arial', 'sans-serif'],
})

const GeistMono = localFont({
  src: '../fonts/GeistMono-Latin.woff2',
  variable: '--font-geist-mono',
  weight: '100 900',
  adjustFontFallback: false,
  fallback: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
})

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
