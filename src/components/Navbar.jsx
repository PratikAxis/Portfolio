import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { nav, person } from '../data/content'
import { useMotion } from '../hooks/useMotion'
import { Roll } from './Primitives'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const { motion, toggle } = useMotion()
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    const esc = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc); return () => window.removeEventListener('keydown', esc)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid || open ? 'bg-ink/85 backdrop-blur-md' : ''}`}
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}>
      <div className="wrap flex h-16 items-center justify-between text-[clamp(15px,1.15vw,19px)]">
        <a href="#top" className="font-medium tracking-tight" aria-label="Pratik Sawant, back to top"><Roll>{person.name}</Roll></a>
        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {nav.map(n => <a key={n.href} href={n.href} className="text-paper/80 hover:text-paper"><Roll>{n.label}</Roll></a>)}
        </nav>
        <div className="flex items-center gap-3">
          <button type="button" onClick={toggle} aria-pressed={!motion} className="label flex items-center gap-2 rounded-full border border-line px-3 py-2 hover:text-paper">
            <span className={`h-1.5 w-1.5 rounded-full ${motion ? 'bg-accent' : 'bg-mute'}`} aria-hidden="true" />
            Motion {motion ? 'on' : 'off'}
          </button>
          <button type="button" className="lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(o => !o)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="wrap flex flex-col gap-1 pb-8 pt-4 lg:hidden">
          {nav.map(n => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="h3 border-b border-line py-4">{n.label}</a>
          ))}
        </nav>
      )}
    </header>
  )
}
