import { lazy, Suspense } from 'react'
import Intro from './components/Intro'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'

const BelowFold = lazy(() => import('./components/BelowFold'))

export default function App() {
  return (
    <>
      <a className="skip" href="#work">Skip to work</a>
      <Intro />
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={null}>
          <BelowFold />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
