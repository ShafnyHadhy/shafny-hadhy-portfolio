import { ArrowRight } from 'lucide-react'
import { Button, Card, CodePanel, Container, DiagramFrame, LinkButton, SectionHeading, StatusIndicator, TechnologyTag } from '../components/ui'
import { projects } from '../content/projects'
import { ProjectCard } from './projects/ProjectList'

const tokens = ['background', 'surface', 'elevated', 'foreground', 'muted', 'border', 'accent', 'focus', 'interactive']

export function Showcase() {
  return (
    <div id="design-system" className="showcase">
      <Container className="page-intro">
        <p className="label">Development preview</p>
        <h1>Design system</h1>
        <div className="samples">
          {['light', 'dark'].map(mode => (
            <Card className={mode + ' text-foreground'} key={mode}>
              <h2>Studio {mode}</h2>
              {tokens.map(token => (
                <div key={token} className="swatch">
                  <i style={{ backgroundColor: 'var(--' + token + ')' }} />
                  <code>--{token}</code>
                </div>
              ))}
            </Card>
          ))}
        </div>
        <SectionHeading index={1}>Typography</SectionHeading>
        <div className="prose my-8">
          <p className="display">Display</p>
          <p className="page-sample">Page heading</p>
          <h2>Section heading</h2>
          <h3>Project heading</h3>
          <p>Geist Sans for reading and interface controls.</p>
          <p className="support">Supporting information</p>
          <p className="label">Technical label</p>
        </div>
        <SectionHeading index={2}>Controls and status</SectionHeading>
        <div className="actions my-8">
          <LinkButton href="/projects">Projects</LinkButton>
          <LinkButton variant="outline" className="focus-example" href="#design-system">Focus example</LinkButton>
          <Button disabled>Disabled</Button>
        </div>
        <div className="actions my-8">
          <StatusIndicator>Available</StatusIndicator>
          <StatusIndicator tone="warning">Pending</StatusIndicator>
          <StatusIndicator tone="error">Failed</StatusIndicator>
        </div>
        <SectionHeading index={3}>Panels and cards</SectionHeading>
        <div className="samples">
          <CodePanel title="TypeScript">{'type Theme = "light" | "dark" | "system"'}</CodePanel>
          <DiagramFrame title="Rendering">
            <TechnologyTag>Content</TechnologyTag><ArrowRight aria-hidden="true" /><TechnologyTag>HTML</TechnologyTag>
          </DiagramFrame>
          {projects.slice(0, 2).map(project => <ProjectCard key={project.id} project={project} />)}
        </div>
      </Container>
    </div>
  )
}
