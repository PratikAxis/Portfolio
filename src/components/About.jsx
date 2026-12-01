import { about, person } from '../data/content'
import { Split, SectionLabel } from './Primitives'

export default function About() {
  return (
    <section id="about" className="sec">
      <div className="wrap">
        <SectionLabel>The person behind the work</SectionLabel>
        <div className="mt-10 grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <Split className="h2" italic={['goal.']}>{about.heading.join(' ')}</Split>
            <div className="mt-14 grid gap-6">
              {about.paragraphs.map((p, i) => <p key={i} className={`reveal ${i === 0 ? 'lead' : 'body'}`}>{p}</p>)}
            </div>
          </div>
          <div className="clip h-fit max-w-[420px] lg:max-w-none lg:sticky lg:top-24">
            <img src={person.portrait} alt="Pratik Sawant" loading="lazy" width="1254" height="1254" className="block w-full aspect-[4/5] rounded-[24px] object-cover grayscale" />
          </div>
        </div>
      </div>
    </section>
  )
}
