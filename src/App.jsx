import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Work from './components/Work.jsx'
import Quote from './components/Quote.jsx'
import Process from './components/Process.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  // A shared link such as /#projeler opens at that section. A page refresh keeps its place.
  useEffect(() => {
    if (performance.getEntriesByType('navigation')[0]?.type !== 'navigate') return
    const section = location.hash && document.getElementById(location.hash.slice(1))
    if (!section) return
    const open = () => section.scrollIntoView({ behavior: 'instant' })
    open()
    // The fonts can change the height above the section, so line it up once more when they are in.
    document.fonts.ready.then(() => {
      if (Math.abs(section.getBoundingClientRect().top) < 200) open()
    })
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#icerik" className="btn skip">İçeriğe geç</a>
      <Header />
      <main id="icerik" tabIndex={-1}>
        <Hero />
        <Work />
        <Quote />
        <Process />
        <About />
        <Skills />
        <Contact />
      </main>
    </MotionConfig>
  )
}
