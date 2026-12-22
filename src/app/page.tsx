import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Download, MapPin, PanelsTopLeft, Server, Workflow, Cloud } from 'lucide-react'
import { education, employment, location, profile } from '../content/profile'
import { homeSEO, pageMetadata, person } from '../content/seo'
import { api, cache, pipeline } from '../content/lab'
import { capabilities, introduction, research, workExamples } from '../content/home'
import { Container, LinkButton, Section, SectionHeading, StatusIndicator } from '../components/ui'
import { Toolkit } from '../features/home/Toolkit'
import { HomeMotion } from '../features/home/HomeMotion'
import { SystemExplorer } from '../features/home/SystemExplorer'
import { ProjectList } from '../features/projects/ProjectList'
import { ContactEmail } from '../features/ContactEmail'
import { Showcase } from '../features/Showcase'
import '../styles/home.css'
import '../styles/motion.css'

export const metadata = pageMetadata('/', homeSEO)
const { contact, availability, portrait } = profile

function Introduction() {
  return (
    <Container className="hero columns">
      <div className="identity">
        <h1 aria-label={`${profile.name} / ${profile.headline} ${introduction.headline.join('. ')}.`}>
          <span className="label">{profile.name} <b>/</b> {profile.headline}</span>
          {introduction.headline.map(line => <span className="line-mask" key={line}><span>{line}<i>.</i></span>{' '}</span>)}
        </h1>
        <p>{introduction.summary.map(group => <span className="word-mask" key={group}>{group} </span>)}</p>
        <div className="actions">
          <LinkButton prefetch={false} href="#work">Explore my work <ArrowDown size={17} aria-hidden="true" /></LinkButton>
          {contact.social.filter(link => link.label === 'GitHub').map(link => (
            <a key={link.label} className="action variant-outline" href={link.href}>
              {link.label} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          ))}
        </div>
        <div className="availability">
          {availability.available && <StatusIndicator>Available for new opportunities</StatusIndicator>}
          <span className="place"><MapPin size={14} aria-hidden="true" />{location}</span>
        </div>
      </div>
      <SystemExplorer />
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
        <SectionHeading index={2}>Engineering Lab</SectionHeading>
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
      <SectionHeading index={3}>Professional experience</SectionHeading>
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
      <SectionHeading index={5}>About me</SectionHeading>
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
            <SectionHeading index={1}>Selected engineering work</SectionHeading>
            <Link prefetch={false} className="text-link" href="/projects">Explore all projects <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <ProjectList home />
        </Section>
        <EngineeringLab />
        <Experience />
        <Toolkit />
        <About />
        <Section id="contact">
          <SectionHeading index={6}>Contact</SectionHeading>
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
