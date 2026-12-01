import { experience } from '../data/content'
import { Split, SectionLabel } from './Primitives'

export default function Experience() {
  return (
    <section id="experience" className="sec">
      <div className="wrap">
        <SectionLabel>Professional experience</SectionLabel>
        <Split className="h2 mt-10 max-w-[14ch]" italic={['road.']}>The road so far.</Split>
        <ol className="mt-20 border-l border-line">
          {experience.map(e => (
            <li key={e.role} className="reveal relative grid gap-6 pb-16 pl-8 lg:grid-cols-[1fr_1.4fr] lg:pl-14">
              <span className="absolute -left-[5px] top-3 h-[9px] w-[9px] rounded-full bg-accent" aria-hidden="true" />
              <div>
                <p className="label">{e.period}</p>
                <h3 className="h3 mt-3">{e.role}</h3>
                <p className="mt-2 text-mute">{e.org}</p>
              </div>
              <ul className="body grid gap-2 lg:pt-8">{e.points.map(p => <li key={p}>{p}</li>)}</ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
