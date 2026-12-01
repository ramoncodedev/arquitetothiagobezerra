import { useState } from 'react'
import { motion } from 'framer-motion'
import { Fade, RevealText } from './Reveal.jsx'
import { CITIES, WHATSAPP } from '../data.js'

// Índice tipográfico das cidades de atuação, de norte a sul
export default function Cities() {
  const [hot, setHot] = useState(null)
  return (
    <section className="cities">
      <div className="cities__head">
        <p className="label">Onde atuamos //</p>
        <RevealText as="h2" text="Sete cidades, uma costa inteira." className="cities__h" />
      </div>
      <ul className="cities__list" onMouseLeave={() => setHot(null)}>
        {CITIES.map((c, i) => (
          <motion.li
            key={c}
            className={'city' + (hot === i ? ' is-hot' : hot !== null ? ' is-dim' : '')}
            onMouseEnter={(e) => e.nativeEvent.pointerType !== 'touch' && setHot(i)}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.9, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="label">{String(i + 1).padStart(2, '0')}</span>
            <strong>{c}</strong>
            <em>Bahia</em>
            <i aria-hidden>→</i>
          </motion.li>
        ))}
      </ul>
      <Fade className="cities__foot">
        <p>Atendimento em português e inglês, com obra acompanhada à distância quando você não está por perto.</p>
        <a className="pill pill--dark" href={WHATSAPP} target="_blank" rel="noreferrer">
          Falar sobre o seu terreno <span className="pill__dot">↗</span>
        </a>
      </Fade>
    </section>
  )
}
