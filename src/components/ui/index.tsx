import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import Link from 'next/link'
import { CodeXml, Workflow } from 'lucide-react'

type Block = { children: ReactNode; className?: string }

export function Container({ children, className = '' }: Block) {
  return <div className={`wrap ${className}`}>{children}</div>
}

export function Section({ id, children, className = '' }: Block & { id: string }) {
  return (
    <section id={id} className={`section ${className}`} tabIndex={-1}>
      <Container>{children}</Container>
    </section>
  )
}

export function SectionHeading({ index, children }: { index?: number; children: ReactNode }) {
  return (
    <h2 className={index === undefined ? "section-title ruled" : "section-title"}>
      {index !== undefined && <span aria-hidden="true" className="section-index">{String(index).padStart(2, '0')}</span>}
      <span className="line-mask"><span>{children}</span></span>
    </h2>
  )
}

type Action = { variant?: 'primary' | 'outline' | 'plain' }
export function Button({ variant = 'primary', className = '', ...props }: Action & ComponentPropsWithoutRef<'button'>) {
  return <button type="button" className={`action variant-${variant} ${className}`} {...props} />
}

export function LinkButton({ variant = 'primary', className = '', ...props }: Action & ComponentPropsWithoutRef<typeof Link>) {
  return <Link className={`action variant-${variant} ${className}`} {...props} />
}

export function Card({ className = '', ...props }: ComponentPropsWithoutRef<'article'>) {
  return <article className={`card ${className}`} {...props} />
}

export function TechnologyTag({ children }: { children: string }) {
  return <span className="tech-tag">{children}</span>
}

export function StatusIndicator({ children, tone = 'success' }: {
  children: ReactNode
  tone?: 'success' | 'warning' | 'error'
}) {
  return <span className="status" data-tone={tone}>{children}</span>
}

export function CodePanel({ title, children }: { title: string; children: string }) {
  return (
    <figure className="panel">
      <figcaption><CodeXml aria-hidden="true" size={18} />{title}</figcaption>
      <pre role="region" tabIndex={0} aria-label={title}><code>{children}</code></pre>
    </figure>
  )
}

export function DiagramFrame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <figure className="panel">
      <figcaption><Workflow aria-hidden="true" size={18} />{title}</figcaption>
      <div className="diagram">{children}</div>
    </figure>
  )
}
