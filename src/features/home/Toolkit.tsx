import { ArrowUpRight, Braces, Cloud, Database, GitPullRequest, PanelsTopLeft, Plus, Workflow } from 'lucide-react'
import { areas } from '../../content/home'
import { Section, SectionHeading } from '../../components/ui'

const symbols = [PanelsTopLeft, Braces, Database, Workflow, Cloud, GitPullRequest]

export function Toolkit() {
  return (
    <Section id="toolkit">
      <SectionHeading index={4}>Toolkit</SectionHeading>
      <div className="capability-grid">
        {areas.map(({ group, items, use, example, href }, index) => {
          const Icon = symbols[index]
          return (
            <details key={group} className="capability" data-reveal="tool">
              <summary>
                <Icon className="tool-icon" size={26} strokeWidth={1.6} aria-hidden="true" />
                <Plus className="expand" size={20} aria-hidden="true" />
                <span className="tool-name">{group}</span>
                <span className="tools">{items.join(' · ')}</span>
              </summary>
              <div className="application-note">
                <p>{use}</p>
                <a className="text-link" href={href}>{example} <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
            </details>
          )
        })}
      </div>
    </Section>
  )
}
