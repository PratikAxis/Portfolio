import { ArrowUpRight } from 'lucide-react'

/** Splits text into masked words for the rising-line heading animation. */
export function Split({ as: Tag = 'h2', className = '', children, italic }) {
  const text = typeof children === 'string' ? children : ''
  const words = text.split(' ')
  return (
    <Tag className={`split ${className}`} {...(Tag !== 'span' ? { 'aria-label': text } : {})}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="w"><span className={italic?.map(x => x.replace(/[.,]/g, '')).includes(w.replace(/[.,]/g, '')) ? 'ital' : ''}>{w}</span></span>{' '}
        </span>
      ))}
    </Tag>
  )
}

export const SectionLabel = ({ n, children }) => (
  <div className="label reveal flex items-center gap-4">
    {n && <span>{n}</span>}<span>{children}</span>
  </div>
)

export function Marquee({ text, className = '', speed = 40 }) {
  const row = Array.from({ length: 6 }, (_, i) => <span key={i}>{text}</span>)
  return (
    <div className={`marquee ${className}`} aria-hidden="true">
      <div className="marquee-track" style={{ '--speed': `${speed}s` }}>{row}{row}</div>
    </div>
  )
}

export const Tag = ({ children }) => <li className="tag">{children}</li>

/** Link-style CTA. Renders <a>, <button>, or a non-interactive disabled pill. */
export function CTA({ href, onClick, disabled, solid, children, external = true }) {
  const cls = `cta ${solid ? 'solid' : ''}`
  if (disabled) return <span className={cls} aria-disabled="true">{children}</span>
  if (onClick) return <button type="button" onClick={onClick} className={cls}>{children}<ArrowUpRight size={16} /></button>
  return (
    <a href={href} className={cls} {...(external && href?.startsWith('http') ? { target: '_blank', rel: 'noreferrer noopener' } : {})}>
      {children}<ArrowUpRight size={16} />
    </a>
  )
}

export const Roll = ({ children }) => (
  <span className="roll"><span>{children}</span><span aria-hidden="true">{children}</span></span>
)
