import type { ReactNode } from 'react'
import { ThemeProvider } from 'next-themes'
import '@/app/globals.css'

export const metadata = {
  title: 'Shafny Hadhy | Software Engineer',
  metadataBase: new URL('https://www.shafnyhadhy.me'),
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class">
          <main id="main" className="mx-auto max-w-3xl px-6 py-16">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  )
}
