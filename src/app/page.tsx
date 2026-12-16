import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Download, MapPin, PanelsTopLeft, Server, Workflow, Cloud } from 'lucide-react'
import { education, employment, location, profile } from '../content/profile'
import { homeSEO, pageMetadata, person } from '../content/seo'
import { areas, capabilities, experiments, introduction, research, workExamples } from '../content/home'
import { Container, LinkButton, Section, SectionHeading, StatusIndicator } from '../components/ui'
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
        <h1>
          <span className="label">{profile.name} <b>/</b> {profile.headline}</span>
          {introduction.headline.map(line => <span key={line}>{line}<i>.</i> </span>)}
        </h1>
        <p>{introduction.summary}</p>
        <div className="actions">
          <LinkButton href="#work">Explore my work <ArrowDown size={17} aria-hidden="true" /></LinkButton>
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
        <p data-reveal>What happens between sending a request and getting a response?</p>
        <p data-reveal className="support">Two interactive experiments are planned to explore that question.</p>
      </div>
      <div>
        {experiments.map(([name, purpose]) => (
          <article key={name} data-reveal="experiment">
            <h3><Braces aria-hidden="true" />{name}</h3>
            <span className="label">Planned</span>
            <p>{purpose}</p>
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
    </Section>
  )
}

function About() {
  return (
    <Section id="about">
      <SectionHeading index={5}>About me</SectionHeading>
      <div className="about-grid">
        <div data-reveal="image" className="portrait-frame">
          <Image unoptimized src={portrait.src} alt={portrait.alt} width={240} height={240} />
        </div>
        <div className="prose">
          <p data-reveal>{profile.bio[0]}</p>
          <h3 data-reveal>{education.degree}</h3>
          <p data-reveal className="support">{education.institution} · {education.when} · {education.grade}</p>
          <nav aria-label="More sections" className="links">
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
            <Link className="text-link" href="/projects">Explore all projects <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <ProjectList home />
        </Section>
        <EngineeringLab />
        <Experience />
        <Section id="toolkit" className="split-section">
          <SectionHeading index={4}>Toolkit</SectionHeading>
          <div>
            {areas.map(({ group, items, example, href }) => (
              <div data-reveal="area" key={group} className="area">
                <h3>{group}</h3>
                <p>{items.join(' · ')}</p>
                <a className="text-link" href={href}>{example} <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
            ))}
          </div>
        </Section>
        <About />
        <Section id="contact">
          <SectionHeading index={6}>Contact</SectionHeading>
          <p data-reveal="closing">Let’s talk software<span>.</span></p>
          <ContactEmail email={contact.email} />
          <div data-reveal="links" className="links">
            {contact.social.map(link => <a key={link.label} href={link.href}>{link.label}<ArrowUpRight size={16} aria-hidden="true" /></a>)}
            <a href={contact.resume} download>Resume (PDF) <Download size={16} aria-hidden="true" /></a>
          </div>
        </Section>
      </div>
    </>
  )
}
