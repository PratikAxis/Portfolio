import { useState, useRef } from 'react'
import { disciplines } from '../data/content'
import { Split, SectionLabel, Tag } from './Primitives'

export default function HowIWork() {
  const [i, setI] = useState(0)
  const refs = useRef([])
  const d = disciplines[i]
  const onKey = (e, idx) => {
    const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    if (!k) return
    e.preventDefault()
    const next = (idx + k + disciplines.length) % disciplines.length
    setI(next); refs.current[next]?.focus()
  }
  return (
    <section id="process" className="sec">
      <div className="wrap">
        <SectionLabel>How I think and work</SectionLabel>
        <Split className="h2 mt-10 max-w-[16ch]" italic={['work.']}>Three habits behind every build.</Split>
        <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div role="tablist" aria-label="Working disciplines" aria-orientation="vertical" className="reveal flex flex-col">
            {disciplines.map((x, idx) => (
              <button key={x.n} ref={el => (refs.current[idx] = el)} role="tab" id={`tab-${idx}`} aria-selected={i === idx} aria-controls="discipline-panel"
                tabIndex={i === idx ? 0 : -1} onClick={() => setI(idx)} onKeyDown={e => onKey(e, idx)}
                className={`rule flex items-baseline gap-5 py-6 text-left transition-colors duration-500 ${i === idx ? 'text-paper' : 'text-mute hover:text-paper'}`}>
                <span className="label">{x.n}</span>
                <span className="h3">{x.title}</span>
              </button>
            ))}
            <div className="rule" />
          </div>
          <div id="discipline-panel" role="tabpanel" aria-labelledby={`tab-${i}`} className="min-h-[300px] lg:pt-6">
            <div key={d.n} className="panel-in">
              <p className="ital text-[clamp(32px,4vw,64px)] leading-none text-accent">{d.tagline}</p>
              <p className="lead mt-8 max-w-[40ch]">{d.text}</p>
              <ul className="mt-8 flex flex-wrap gap-2" aria-label="Focus areas">{d.keys.map(k => <Tag key={k}>{k}</Tag>)}</ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
