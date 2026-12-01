import Manifesto from '../components/Manifesto.jsx'
import Projects from '../components/Projects.jsx'
import Coast from '../components/Coast.jsx'
import Field from '../components/Field.jsx'
import Process from '../components/Process.jsx'
import Faq from '../components/Faq.jsx'
import Contact from '../components/Contact.jsx'

// Tudo que fica abaixo da dobra: carregado depois que a hero já está na tela
export default function HomeBelow() {
  return (
    <>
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
