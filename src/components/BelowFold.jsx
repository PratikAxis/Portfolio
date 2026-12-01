import { useMotion } from '../hooks/useMotion'
import { useSiteAnimations } from '../hooks/useSiteAnimations'
import About from './About'
import SelectedWork from './SelectedWork'
import HowIWork from './HowIWork'
import Experience from './Experience'
import Skills from './Skills'
import Education from './Education'
import Contact from './Contact'

export default function BelowFold() {
  const { motion } = useMotion()
  useSiteAnimations(motion, true)
  return (
    <>
      <About /><SelectedWork /><HowIWork />
      <Experience /><Skills /><Education /><Contact />
    </>
  )
}
