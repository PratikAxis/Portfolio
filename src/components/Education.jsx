import { education } from '../data/content'
import { Split, SectionLabel } from './Primitives'

export default function Education() {
  return (
    <section id="education" className="sec">
      <div className="wrap">
        <SectionLabel>Education</SectionLabel>
        <Split className="h2 mt-10 max-w-[14ch]" italic={['building.']}>Learning by building.</Split>
        <p className="reveal lead mt-10">Alongside my degree, I turn what I study into working projects.</p>
        <ol className="mt-16 border-l border-line">
          {education.map(e => (
            <li key={e.period} className="reveal relative grid gap-3 pb-12 pl-8 lg:grid-cols-[1fr_1.6fr] lg:pl-14">
              <span className="absolute -left-[5px] top-3 h-[9px] w-[9px] rounded-full bg-accent" aria-hidden="true" />
              <p className="label lg:pt-3">{e.period}</p>
              <div>
                <h3 className="h3">{e.title}</h3>
                <p className="mt-2 text-mute">{e.place}{e.extra ? ` · ${e.extra}` : ''}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
