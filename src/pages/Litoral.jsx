import { useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import HeroGL from '../components/HeroGL.jsx'
import Coast from '../components/Coast.jsx'
import Cities from '../components/Cities.jsx'
import Showreel from '../components/Showreel.jsx'
import Mosaic from '../components/Mosaic.jsx'
import Projects from '../components/Projects.jsx'
import Field from '../components/Field.jsx'
import Faq from '../components/Faq.jsx'
import Contact from '../components/Contact.jsx'
import Magnetic from '../components/Magnetic.jsx'
import { Counter, RevealText, WordReveal } from '../components/Reveal.jsx'
import { IMG, SHOT } from '../images.js'
import { STATS, WHATSAPP } from '../data.js'
import { Link, useReady } from '../router.jsx'

const ease = [0.22, 1, 0.36, 1]

export default function Litoral() {
  const ready = useReady()
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 700], [0, -70])
  const o = useTransform(scrollY, [0, 450], [1, 0])

  useEffect(() => {
    document.title = 'Arquiteto no litoral da Bahia — Thiago Bezerra | Itacaré, Ilhéus, Trancoso, Salvador'
  }, [])

  return (
    <>
      <section className="ph lit">
        <HeroGL src={IMG.tropical} play={ready} scrollLink />
        <div className="ph__scrim" aria-hidden />
        <div className="ph__top">
          <Link to="/" label="Início" className="ph__back">
            ← Início
          </Link>
          <p className="label">Salvador → Trancoso</p>
        </div>
        <motion.div className="ph__bottom" style={{ y, opacity: o }}>
          <p className="label">Residencial · Hotelaria · Gestão de obra</p>
          <h1 aria-label="Arquitetura no litoral da Bahia">
            <RevealText as="span" text="Arquitetura" className="ph__l" play={ready} delay={0.25} stagger={0.08} />
            <RevealText as="span" text="no litoral" className="ph__l ph__l--2" play={ready} delay={0.45} stagger={0.08} />
            <RevealText as="span" text="da Bahia" className="ph__l" play={ready} delay={0.65} stagger={0.08} />
          </h1>
          <motion.div
            className="ph__scroll"
            initial={{ opacity: 0 }}
            animate={{ opacity: ready ? 1 : 0 }}
            transition={{ delay: 1.8, duration: 1 }}
          >
            <i />
            Role
          </motion.div>
        </motion.div>
      </section>

      <section className="pi lit__intro">
        <div className="pi__grid">
          <p className="label">O escritório //</p>
          <div>
            <WordReveal
              className="pi__lead"
              text="Construir no litoral baiano é lidar com maresia, restinga, licenciamento e distância. Aqui o projeto começa pelo terreno e termina com a chave na mão."
            />
            <motion.div
              className="lit__cta"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease }}
            >
              <Magnetic>
                <a className="pill pill--dark" href={WHATSAPP} target="_blank" rel="noreferrer">
                  Conversar no WhatsApp <span className="pill__dot">↗</span>
                </a>
              </Magnetic>
            </motion.div>
          </div>
        </div>
        <div className="stats">
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <strong>
                <Counter to={s.to} prefix={s.prefix} suffix={s.suffix} />
              </strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <Cities />
      <Showreel />
      <Coast />
      <Projects />
      <Mosaic />
      <Field />
      <Faq />
      <Contact />
    </>
  )
}
