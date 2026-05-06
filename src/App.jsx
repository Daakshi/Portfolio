import { useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import TechStack from './components/TechStack'
import Footer from './components/Footer'
import FloatingAvatar from './components/FloatingAvatar'
import Loader from './components/Loader'

function App() {
  const [loading, setLoading] = useState(true)

  // These refs are passed to Hero & About as invisible anchors,
  // and to FloatingAvatar so it knows where to interpolate between.
  const heroAnchorRef = useRef(null)
  const aboutAnchorRef = useRef(null)

  return (
    <>
      <AnimatePresence>
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <div className="min-h-screen bg-white">
        <Navbar />

      {/*
        FloatingAvatar is rendered at the root level so it can
        be fixed-positioned above all sections.
      */}
      <FloatingAvatar
        heroAnchorRef={heroAnchorRef}
        aboutAnchorRef={aboutAnchorRef}
      />

      <main>
        <Hero heroAnchorRef={heroAnchorRef} />
        <About aboutAnchorRef={aboutAnchorRef} />
        <Experience />
        <Projects />
        <TechStack />
      </main>
      <Footer />
    </div>
    </>
  )
}

export default App
