import { useEffect } from 'react'
import Hero from '../components/Hero.jsx'
import Manifesto from '../components/Manifesto.jsx'
import Projects from '../components/Projects.jsx'
import Coast from '../components/Coast.jsx'
import Field from '../components/Field.jsx'
import Process from '../components/Process.jsx'
import Faq from '../components/Faq.jsx'
import Contact from '../components/Contact.jsx'

export default function Home() {
  useEffect(() => {
    document.title = 'Thiago Bezerra — Arquiteto no litoral da Bahia | Itacaré, Ilhéus, Trancoso'
  }, [])
  return (
    <>
      <Hero />
      <Manifesto />
      <Projects />
      <Coast />
      <Field />
      <Process />
      <Faq />
      <Contact />
    </>
  )
}
