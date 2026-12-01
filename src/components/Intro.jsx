import { useEffect, useState } from 'react'
import { useMotion } from '../hooks/useMotion'

/** One-time page-load sequence: name rises, curtain lifts. Skipped when motion is off. */
export default function Intro() {
  const { motion } = useMotion()
  const [done, setDone] = useState(() => !motion)
  useEffect(() => {
    if (done) return
    const id = setTimeout(() => setDone(true), 520)
    return () => clearTimeout(id)
  }, [done])
  if (done) return null
  return (
    <div className="intro pointer-events-none" aria-hidden="true">
      <p className="display text-[clamp(36px,8vw,120px)]">
        <span className="w"><span>Pratik</span></span>{' '}<span className="w"><span className="ital">Sawant</span></span>
      </p>
    </div>
  )
}
