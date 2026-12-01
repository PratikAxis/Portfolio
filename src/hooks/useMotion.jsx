import { createContext, useContext, useEffect, useState, useCallback } from 'react'

const Ctx = createContext({ motion: true, toggle: () => {} })
export const useMotion = () => useContext(Ctx)

const systemReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Motion state: defaults to OFF when the OS asks for reduced motion; the toggle can still override. */
export function MotionProvider({ children }) {
  const [motion, setMotion] = useState(() => {
    try { const s = localStorage.getItem('motion'); if (s) return s === 'on' } catch {}
    return !systemReduced()
  })
  useEffect(() => {
    document.documentElement.dataset.motion = motion ? 'on' : 'off'
    try { localStorage.setItem('motion', motion ? 'on' : 'off') } catch {}
  }, [motion])
  const toggle = useCallback(() => setMotion(m => !m), [])
  return <Ctx.Provider value={{ motion, toggle }}>{children}</Ctx.Provider>
}
