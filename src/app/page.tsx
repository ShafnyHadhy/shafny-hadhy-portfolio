import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowRight, Download, MapPin } from 'lucide-react'
import { currentRole, education, employment, location, profile, toolkit } from '../content/profile'
import { homeSEO, pageMetadata, person } from '../content/seo'
import { Container, LinkButton, Section, SectionHeading, StatusIndicator, TechnologyTag } from '../components/ui'
import { ProjectList } from '../features/projects/ProjectList'
import { ContactEmail } from '../features/ContactEmail'
import { Showcase } from '../features/Showcase'

export const metadata = pageMetadata('/', homeSEO)

export default function Home() {
  const { availability, contact, portrait } = profile
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(person).replace(/</g, '\\u003c'),
      }} />
      {process.env.NODE_ENV === 'development' && <Showcase />}
      <div className="home-content">
        <Container className="columns introduction">
          <div className="identity">
            {availability.available && <StatusIndicator>Available for new opportunities</StatusIndicator>}
            <h1 className="display">{profile.name}<span aria-hidden="true" className="text-accent">.</span></h1>
            <p className="role">{profile.headline}</p>
            <p className="intro-text">I work as an {currentRole} with React, Next.js, Laravel, and Node.js.
              I build frontend interfaces, backend APIs, and database-driven features for everyday workflows.</p>
            <div className="actions">
              <LinkButton href="#work">View work <ArrowDown size={17} aria-hidden="true" /></LinkButton>
              <LinkButton variant="outline" href={contact.resume} prefetch={false} download>
                <Download size={17} aria-hidden="true" />Resume (PDF)
              </LinkButton>
            </div>
          </div>
          <div className="portrait-area">
            <div className="portrait-frame">
              <Image unoptimized loading="eager" src={portrait.src} alt={portrait.alt} width={480} height={480} />
              <span className="registration" aria-hidden="true" />
            </div>
            <p className="place"><MapPin size={15} aria-hidden="true" />{location}</p>
          </div>
        </Container>
        <Section id="work">
          <div className="section-bar">
            <SectionHeading index={1}>Selected work</SectionHeading>
            <Link className="text-link" href="/projects">All projects <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <ProjectList home />
        </Section>
        <Section id="about" className="split-section">
          <SectionHeading index={2}>About</SectionHeading>
          <div className="prose">{profile.bio.map(text => <p key={text}>{text}</p>)}</div>
        </Section>
        <Section id="toolkit" className="split-section">
          <SectionHeading index={3}>Toolkit</SectionHeading>
          <div>
            {toolkit.map(({ group, items }) => (
              <div key={group} className="tool-group">
                <h3>{group}</h3>
                <div className="tags">{items.map(item => <TechnologyTag key={item}>{item}</TechnologyTag>)}</div>
              </div>
            ))}
          </div>
        </Section>
        <Section id="experience" className="split-section">
          <SectionHeading index={4}>Experience</SectionHeading>
          <div className="history">
            {employment.map(job => (
              <article key={job.role} className="prose">
                <p className="label">{job.when}</p>
                <h3>{job.role}</h3>
                <p>{job.company} · {job.where}</p>
                {job.step && <p className="support">{job.step}</p>}
                <p>{job.summary}</p>
                <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
                <div className="tags">{job.tech.map(t => <TechnologyTag key={t}>{t}</TechnologyTag>)}</div>
              </article>
            ))}
            <article className="prose">
              <p className="label">{education.when}</p>
              <h3>{education.degree}</h3>
              <p>{education.institution} · {education.grade}</p>
              <p>{education.summary}</p>
            </article>
          </div>
        </Section>
        <Section id="contact" className="split-section">
          <SectionHeading index={5}>Contact</SectionHeading>
          <div className="prose">
            <p>Email is the best way to reach me.</p>
            {availability.available && <p>Open to roles including {availability.roles.join(', ')}.</p>}
            <ContactEmail email={contact.email} />
            <a href={contact.resume} className="text-link" download>Download résumé <Download size={16} aria-hidden="true" /></a>
          </div>
        </Section>
      </div>
    </>
  )
}
