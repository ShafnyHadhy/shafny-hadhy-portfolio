import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Braces, Download, PanelsTopLeft, Server, Workflow, Cloud } from 'lucide-react'
import { education, employment, location, profile } from '../content/profile'
import { homeSEO, pageMetadata, person } from '../content/seo'
import { api, cache, pipeline } from '../content/lab'
import { capabilities, introduction, research, workExamples } from '../content/home'
import { Container, Section, SectionHeading, StatusIndicator } from '../components/ui'
import { Toolkit } from '../features/home/Toolkit'
import { HomeMotion } from '../features/home/HomeMotion'
import { MechanicalKeys } from '../features/home/MechanicalKeys'
import { ProjectList } from '../features/projects/ProjectList'
import { ContactEmail } from '../features/ContactEmail'
import { Showcase } from '../features/Showcase'
import '../styles/home.css'
import '../styles/motion.css'
import '../styles/mechanical.css'

export const metadata = pageMetadata('/', homeSEO)
const { contact, availability, portrait } = profile

function Introduction() {
  const [first, last] = profile.name.toUpperCase().split(' ')
  return (
    <Container className="hero mechanical">
      <link rel="preload" href="/keys/name.woff" as="font" type="font/woff" crossOrigin="anonymous" />
      <h1 aria-label={profile.name}>
        <svg aria-hidden="true" viewBox="0 0 560 138">
          <text y="132" textLength="555" lengthAdjust="spacingAndGlyphs">{first}</text>
        </svg>{' '}
        <svg aria-hidden="true" viewBox="0 0 472 138">
          <text y="132" textLength="468" lengthAdjust="spacingAndGlyphs">{last}</text>
        </svg>
      </h1>
      <MechanicalKeys location={location}>
        <div className="intro">
          <div className="title">{profile.headline}</div>
          <p>{introduction}</p>
          <div className="actions">
            <a className="primary" href="#work">View my work</a>
            {contact.social.filter(link => link.label === 'GitHub').map(link => (
              <a key={link.label} className="plain" href={link.href}>{link.label}</a>
            ))}
          </div>
          {availability.available && <StatusIndicator>Available for new opportunities</StatusIndicator>}
        </div>
      </MechanicalKeys>
    </Container>
  )
}

function CapabilityStrip() {
  const icons = [Server, PanelsTopLeft, Workflow, Cloud]
  return (
    <Container className="capabilities">
      {capabilities.map(([title, example, href], i) => {
        const Icon = icons[i]
        return (
          <a key={title} data-reveal="capability" href={href}>
            <Icon size={22} strokeWidth={1.65} aria-hidden="true" />
            <div><strong>{title}</strong><span>{example} <ArrowUpRight size={14} aria-hidden="true" /></span></div>
          </a>
        )
      })}
    </Container>
  )
}

function EngineeringLab() {
  return (
    <Section id="lab" className="lab">
      <div>
        <SectionHeading>Engineering Lab</SectionHeading>
        <p data-reveal>Trace a request, test a cache or follow a commit into production.</p>
        <p data-reveal className="support"><Link className="text-link" prefetch={false} href="/lab">Explore the Lab <ArrowRight size={16} aria-hidden /></Link></p>
      </div>
      <div>
        {[api, cache, pipeline].map(({name, path, meta}) => (
          <article key={name} data-reveal="experiment">
            <h3><Braces aria-hidden="true" />{name}</h3>
            <a className="label text-link" href={path} aria-label={'Open '+name}>Open <ArrowUpRight size={16} aria-hidden /></a>
            <p>{meta.description}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}

function Experience() {
  return (
    <Section id="experience">
      <SectionHeading>Professional experience</SectionHeading>
      <div className="career">
        {employment.map(job => (
          <article data-reveal="position" className="position" key={job.role}>
            <div>
              <p className="label">{job.when}</p>
              <h3>{job.role}</h3>
              <p>{job.company} · {job.where}</p>
              {job.step && <p className="support">{job.step}</p>}
            </div>
            {workExamples[job.state].map(([problem, solution]) => (
              <div data-reveal="contribution" key={problem}><h4>{problem}</h4><p>{solution}</p></div>
            ))}
          </article>
        ))}
      </div>
    </Section>
  )
}

function About() {
  return (
    <Section id="about">
      <SectionHeading>About me</SectionHeading>
      <div className="about-grid">
        <div data-reveal="image" className="portrait-frame">
          <Image overrideSrc={portrait.src} sizes="240px" src={portrait.src} alt={portrait.alt} width={240} height={240} />
        </div>
        <div className="prose">
          <p data-reveal>{profile.bio[0]}</p>
          <h3 data-reveal>{education.degree}</h3>
          <p data-reveal className="support">{education.institution} · {education.when} · {education.grade}</p>
          <nav aria-label="More sections" className="links">
            <Link href="/#lab">Lab overview</Link>
            <Link href="/#toolkit">Toolkit</Link>
            <Link href="/#experience">Experience</Link>
          </nav>
        </div>
        <div data-reveal="research" className="prose">
          <h3>Final-year research <span className="label">Ongoing</span></h3>
          <p>{research.topic}.</p>
          <p className="support"><strong>My focus</strong> — {research.focus}.</p>
        </div>
      </div>
    </Section>
  )
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(person).replace(/</g, '\\u003c'),
      }} />
      {process.env.NODE_ENV === 'development' && <Showcase />}
      <div className="home-content">
        <HomeMotion />
        <Introduction />
        <CapabilityStrip />
        <Section id="work">
          <div className="section-bar">
            <SectionHeading>Selected engineering work</SectionHeading>
            <Link prefetch={false} className="text-link" href="/projects">Explore all projects <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <ProjectList home />
        </Section>
        <EngineeringLab />
        <Experience />
        <Toolkit />
        <About />
        <Section id="contact">
          <SectionHeading>Contact</SectionHeading>
          <p data-reveal="closing" className="line-mask"><span>Let’s talk <em>software</em><i>.</i></span></p>
          <ContactEmail email={contact.email} />
          <div data-reveal="links" className="links">
            {contact.social.map(link => <a key={link.label} href={link.href}>{link.label}<ArrowUpRight size={16} aria-hidden="true" /></a>)}
            <a href={contact.resume} download="Shafny_Hadhy_Resume.pdf">Resume (PDF) <Download size={16} aria-hidden="true" /></a>
          </div>
        </Section>
      </div>
    </>
  )
}
