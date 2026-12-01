import { skills } from '../data/content'
import { Split, SectionLabel } from './Primitives'

export default function Skills() {
  return (
    <section id="skills" className="sec">
      <div className="wrap">
        <SectionLabel>Technical capabilities</SectionLabel>
        <Split className="h2 mt-10 max-w-[14ch]" italic={['use.']}>Tools I use.</Split>
        <dl className="mt-20">
          {skills.map(([group, items]) => (
            <div key={group} className="reveal rule grid gap-4 py-7 lg:grid-cols-[1fr_2fr]">
              <dt className="text-xl font-medium">{group}</dt>
              <dd className="text-[clamp(18px,1.8vw,28px)] leading-snug text-mute">
                {items.map((s, i) => (<span key={s}><span className="transition-colors duration-300 hover:text-paper">{s}</span>{i < items.length - 1 ? ', ' : ''}</span>))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
