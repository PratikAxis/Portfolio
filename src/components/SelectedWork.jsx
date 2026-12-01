import { projects } from '../data/content'
import { Split, SectionLabel } from './Primitives'
import ProjectCaseStudy from './ProjectCaseStudy'

export default function SelectedWork() {
  return (
    <section id="work" className="sec">
      <div className="wrap">
        <SectionLabel>Selected work</SectionLabel>
        <Split className="h2 mt-10 max-w-[14ch]" italic={['built.']}>Three systems I built.</Split>
      </div>
      <div className="mt-20 flex flex-col gap-[clamp(96px,12vw,200px)]">
        {projects.map(p => <ProjectCaseStudy key={p.id} project={p} />)}
      </div>
    </section>
  )
}
