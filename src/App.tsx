import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Showcase from './components/Showcase'
import Statement from './components/Statement'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CursorGlow from './components/CursorGlow'
import ScrollProgress from './components/ScrollProgress'
import FloatingShapes from './components/FloatingShapes'
import Preloader from './components/Preloader'
import './App.css'

function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      <AnimatePresence mode="wait">
        {!loaded && <Preloader key="preloader" onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      {loaded && (
        <>
          <ScrollProgress />
          <CursorGlow />
          <FloatingShapes />
          <Navbar ready={loaded} />
          <main>
            <Hero />
            <About />
            <Showcase />
            <Statement />
            <Skills />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  )
}

export default App
