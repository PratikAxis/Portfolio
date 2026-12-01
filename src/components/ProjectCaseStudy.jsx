import { useRef, useState } from 'react'
import { Plus, ImageOff } from 'lucide-react'
import { useMotion } from '../hooks/useMotion'
import { Split, Tag, CTA } from './Primitives'
import MediaShowcase from './MediaShowcase'

function Placeholder({ project }) {
  return (
    <div role="img" aria-label={`${project.title} media placeholder`} className="flex aspect-[16/9] flex-col items-center justify-center gap-4 p-8 text-center text-mute"
      style={{ background: 'repeating-linear-gradient(135deg, transparent 0 14px, rgba(239,236,230,.04) 14px 15px)' }}>
      <ImageOff size={28} aria-hidden="true" />
      <p className="text-paper">RepoMind media needed</p>
      <p className="max-w-[52ch] text-sm">Add the real screenshots and demo video, then point <code>media</code> in <code>src/data/content.js</code> at them. Expected: {project.neededAssets.join(', ')}.</p>
    </div>
  )
}

export default function ProjectCaseStudy({ project: p }) {
  const [open, setOpen] = useState(false)
  const { motion } = useMotion()
  const videoRef = useRef(null)
  const watch = () => {
    const v = videoRef.current
    if (!v) return
    v.scrollIntoView({ behavior: motion ? 'smooth' : 'auto', block: 'center' })
    v.play().catch(() => {})
  }
  return (
    <article aria-labelledby={`${p.id}-title`} id={p.id} className="wrap w-full">
      <div className="rule pt-6">
        <div className="label reveal flex flex-wrap items-center gap-x-6 gap-y-1">
          <span>{p.n}</span><span>{p.category}</span>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <Split as="h3" className="display text-[clamp(44px,11vw,300px)]" italic={[p.title]}>{p.title}</Split>
        <p className="reveal lead">{p.statement}</p>
      </div>

      <div className="media-frame clip group mt-12">
        {p.media?.slides?.length ? (
          <MediaShowcase media={p.media} title={p.title} videoRef={videoRef} />
        ) : p.media?.video ? (
          <video ref={videoRef} className="w-full" controls preload="none" playsInline muted poster={p.media.poster}
            style={{ aspectRatio: p.media.ratio }} aria-label={`${p.title} demo recording`}>
            <source src={p.media.video} type="video/mp4" />
          </video>
        ) : p.media?.poster ? (
          <img src={p.media.poster} alt={`${p.title} interface preview`} loading="lazy" decoding="async"
            className="w-full" style={{ aspectRatio: p.media.ratio }} />
        ) : <Placeholder project={p} />}
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1fr]">
        <p className="reveal body">{p.description}</p>
        <div className="reveal flex flex-col gap-6">
          <ul className="flex flex-wrap gap-2" aria-label="Technology stack">{p.stack.map(s => <Tag key={s}>{s}</Tag>)}</ul>
          <div className="flex flex-wrap gap-3">
            {p.links.map(l => (
              <CTA key={l.label} href={l.href} disabled={l.disabled} solid={l.primary} onClick={l.action === 'demo' ? watch : undefined}>{l.label}</CTA>
            ))}
          </div>
        </div>
      </div>

      <button type="button" aria-expanded={open} aria-controls={`${p.id}-case`} onClick={() => setOpen(o => !o)}
        className="rule mt-12 flex w-full items-center justify-between py-6 text-left text-lg hover:text-accent">
        <span>{open ? 'Close case study' : `Read the ${p.title} case study`}</span>
        <Plus size={22} className={`transition-transform duration-500 ${open ? 'rotate-45' : ''}`} aria-hidden="true" />
      </button>

      <div id={`${p.id}-case`} className="accordion" data-open={open} aria-hidden={!open}>
        <div>
          <div className="grid gap-12 pb-12 pt-6 lg:grid-cols-3">
            <div><h4 className="label mb-3">Problem</h4><p className="body">{p.problem}</p></div>
            <div><h4 className="label mb-3">Solution</h4><p className="body">{p.solution}</p></div>
            <div>
              <h4 className="label mb-3">{p.gestures ? 'Gesture mapping' : p.approach?.length ? 'Technical approach' : 'Features'}</h4>
              {p.gestures ? (
                <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-[15px]">
                  {p.gestures.map(([g, a]) => (<div key={g} className="contents"><dt className="text-paper">{g}</dt><dd className="text-mute">→ {a}</dd></div>))}
                </dl>
              ) : (
                <ul className="body grid gap-1.5">{(p.approach?.length ? p.approach : (p.capabilities ?? [])).map(x => <li key={x}>{x}</li>)}</ul>
              )}
            </div>
            {(p.approach?.length ?? 0) > 0 && (
              <div className="lg:col-span-3"><h4 className="label mb-3">Core capabilities</h4>
                <ul className="flex flex-wrap gap-2">{(p.capabilities ?? []).map(x => <Tag key={x}>{x}</Tag>)}</ul></div>
            )}
            {p.note && <p className="body border-l border-accent pl-5 lg:col-span-3">{p.note}</p>}
            {open && p.media?.frames && (
              <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-3">
                {p.media.frames.map(f => (
                  <li key={f.src}>
                    <figure>
                      <div className="media-frame"><img src={f.src} alt={f.caption} loading="lazy" decoding="async" /></div>
                      <figcaption className="label mt-3 normal-case tracking-normal">{f.caption}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
