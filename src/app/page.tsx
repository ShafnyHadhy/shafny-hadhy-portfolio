import Image from 'next/image'
import Link from 'next/link'
import { currentRole, education, employment, location, profile, toolkit } from '../content/profile'
import { homeSEO, pageMetadata, person } from '../content/seo'
import { ProjectList } from '../features/projects/ProjectList'
import { ContactEmail } from '../features/ContactEmail'

export const metadata = pageMetadata('/', homeSEO)

export default function Home() {
  const { availability, contact, portrait } = profile
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(person).replace(/</g, '\\u003c'),
      }} />
      <h1>{profile.name}</h1>
      <p className="text-xl">{profile.headline} · {location}</p>
      {availability.available && <p>Available for new opportunities.</p>}
      <p>I work as an {currentRole} with React, Next.js, Laravel, and Node.js.
        I build frontend interfaces, backend APIs, and database-driven features for everyday workflows.</p>
      <div className="links">
        <a href="#work">View work</a>
        <a href={contact.resume}>Resume (PDF)</a>
      </div>

      <section id="about" tabIndex={-1}>
        <h2>About</h2>
        <Image unoptimized src={portrait.src} alt={portrait.alt} width={140} height={140} />
        {profile.bio.map(text => <p key={text}>{text}</p>)}
      </section>
      <section id="work" tabIndex={-1}>
        <h2>Selected work</h2>
        <ProjectList home />
        <Link href="/projects">All projects</Link>
      </section>
      <section id="toolkit" tabIndex={-1}>
        <h2>Toolkit</h2>
        {toolkit.map(({ group, items }) => (
          <p key={group}><strong>{group}</strong> — {items.join(', ')}</p>
        ))}
      </section>
      <section id="experience" tabIndex={-1}>
        <h2>Experience</h2>
        {employment.map(job => (
          <article key={job.role}>
            <h3>{job.role}</h3>
            <p>{job.company} · {job.where} · {job.when}</p>
            {job.step && <p>{job.step}</p>}
            <p>{job.summary}</p>
            <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
            <p>{job.tech.join(' · ')}</p>
          </article>
        ))}
        <h3>{education.degree}</h3>
        <p>{education.institution} · {education.when} · {education.grade}</p>
        <p>{education.summary}</p>
      </section>
      <section id="contact" tabIndex={-1}>
        <h2>Contact</h2>
        <p>Email is the best way to reach me.</p>
        {availability.available && <p>Open to roles including {availability.roles.join(', ')}.</p>}
        <ContactEmail email={contact.email} />
        <div className="links">
          {contact.social.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
          <a href={contact.resume}>Download résumé</a>
        </div>
      </section>
    </>
  )
}
