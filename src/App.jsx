import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Work from './components/Work.jsx'
import Quote from './components/Quote.jsx'
import Process from './components/Process.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Work />
        <Quote />
        <Process />
        <About />
        <Skills />
      </main>
      <Contact />
    </>
  )
}
