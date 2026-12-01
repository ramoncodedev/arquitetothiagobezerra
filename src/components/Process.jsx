import { motion } from 'framer-motion'
import { PHASES } from '../data.js'
import { Fade, RevealText } from './Reveal.jsx'

export default function Process() {
  return (
    <section className="process" id="processo">
      <div className="process__head">
        <p className="label">Passo a passo //</p>
        <RevealText as="h2" text="De 24 a 36 meses, sem surpresas pelo caminho." />
        <Fade className="process__note" delay={0.2}>
          Estimativa para residências de 300 a 600 m². Acelerar o licenciamento costuma atrasar o projeto, então cada fase tem o
          seu tempo.
        </Fade>
      </div>
      <div className="bars">
        {PHASES.map((ph, i) => (
          <Fade key={ph.t} delay={i * 0.1} className="bar">
            <div className="bar__meta">
              <span className="bar__n">0{i + 1}</span>
              <strong>{ph.t}</strong>
              <span>
                {ph.min} a {ph.max} meses
              </span>
            </div>
            <div className="bar__track">
              <motion.i
                initial={{ width: 0 }}
                whileInView={{ width: ph.w + '%' }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 + i * 0.15 }}
              />
            </div>
          </Fade>
        ))}
      </div>
    </section>
  )
}
