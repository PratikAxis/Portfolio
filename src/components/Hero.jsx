import { Github, Linkedin } from 'lucide-react'
import { person } from '../data/content'
import { Split, Marquee, CTA } from './Primitives'

export default function Hero() {
  return (
    <section id="top" data-hero className="grain min-h-[100svh] overflow-hidden pt-20 lg:pt-24">
      <div className="wrap flex min-h-[calc(100svh-5rem)] lg:min-h-[calc(100svh-6rem)] flex-col justify-between gap-6 pb-8 lg:gap-10 lg:pb-10">
        <div className="reveal label flex flex-wrap justify-between gap-2">
          <span>{person.role}</span><span>{person.location}</span>
        </div>

        <div className="grid grid-cols-[1fr_auto] items-end gap-4 sm:gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-10">
          <div>
            <h1 className="display text-[clamp(48px,13.5vw,84px)] lg:text-[clamp(76px,17vw,400px)]" aria-label={person.name}>
              <Split as="span" className="block">Pratik</Split>
              <Split as="span" className="block" italic={['Sawant']}>Sawant</Split>
            </h1>
          </div>
          <figure className="reveal relative w-[clamp(112px,31vw,220px)] justify-self-end lg:w-full lg:max-w-[clamp(360px,30vw,520px)]">
            <img src={person.portrait} alt="Portrait of Pratik Sawant" width="1254" height="1254" fetchpriority="high"
              className="aspect-[4/5] w-full rounded-[16px] lg:rounded-[24px] object-cover grayscale" />
          </figure>
        </div>

        <div className="grid items-end gap-8 lg:grid-cols-[1.6fr_1fr]">
          <p className="reveal lead max-w-[46ch]">{person.intro}</p>
          <div className="reveal flex flex-col gap-4 lg:items-end">
            <div className="flex flex-wrap gap-3">
              <CTA href="#work" solid external={false}>Explore My Work</CTA>
              <CTA href="#contact" external={false}>Start a Conversation</CTA>
            </div>
            <div className="flex gap-5 text-mute">
              <a href={person.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub" className="hover:text-paper"><Github size={20} /></a>
              <a href={person.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn" className="hover:text-paper"><Linkedin size={20} /></a>
            </div>
          </div>
        </div>
      </div>
      <Marquee className="rule border-b border-line py-4 text-[clamp(14px,1.6vw,22px)] uppercase tracking-[.14em] text-mute"
        text="AI & Machine Learning · RAG · Computer Vision · FastAPI · Built and shipped" speed={50} />
    </section>
  )
}
