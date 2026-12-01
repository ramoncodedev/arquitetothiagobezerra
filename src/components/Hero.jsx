import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import HeroGL from './HeroGL.jsx'
import Img from './Img.jsx'
import Magnetic from './Magnetic.jsx'
import { RevealText } from './Reveal.jsx'
import { IMG, SHOT } from '../images.js'
import { PILLARS, WHATSAPP } from '../data.js'
import { Link, useReady } from '../router.jsx'

const ease = [0.22, 1, 0.36, 1]

function useBahiaTime() {
  const get = () =>
    new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Bahia' }).format(new Date())
  const [t, setT] = useState(get)
  useEffect(() => {
    const id = setInterval(() => setT(get()), 20000)
    return () => clearInterval(id)
  }, [])
  return t
}

export default function Hero() {
  const ready = useReady()
  const time = useBahiaTime()
  const { scrollY } = useScroll()
  const wordY = useTransform(scrollY, [0, 800], [0, 160])
  const bodyY = useTransform(scrollY, [0, 800], [0, -60])
  const bodyO = useTransform(scrollY, [0, 500], [1, 0])

  return (
    <section className="hero" id="topo">
      <HeroGL src={IMG.hero} play={ready} />
      <div className="hero__scrim" aria-hidden />
      <div className="hero__grid" aria-hidden>
        {[0, 1, 2].map((i) => (
          <motion.i
            key={i}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: ready ? 1 : 0 }}
            transition={{ duration: 1.6, ease, delay: 0.3 + i * 0.12 }}
          />
        ))}
      </div>

      <motion.div className="hero__word" style={{ y: wordY }} role="img" aria-label="Bezerra">
        {'BEZERRA'.split('').map((c, i) => (
          <span className="hero__mask" key={i} aria-hidden>
            <motion.span
              initial={{ y: '108%' }}
              animate={{ y: ready ? 0 : '108%' }}
              transition={{ duration: 1.2, ease, delay: 0.2 + i * 0.07 }}
              style={{ display: 'inline-block' }}
            >
              {c}
            </motion.span>
          </span>
        ))}
      </motion.div>

      <motion.div className="hero__content" style={{ y: bodyY, opacity: bodyO }}>
        <motion.p
          className="label hero__meta"
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ delay: 0.9, duration: 1 }}
        >
          <i className="live" /> Ilhéus, Bahia · {time}
        </motion.p>

        <RevealText
          as="h1"
          className="hero__h1"
          text="Casas e hotéis que nascem do terreno e da maresia."
          play={ready}
          delay={0.7}
          stagger={0.06}
        />

        <motion.p
          className="hero__sub"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 24 }}
          transition={{ delay: 1.5, duration: 1, ease }}
        >
          Projeto, licenciamento ambiental e gestão de obra no litoral da Bahia, de Salvador a Trancoso. Em português e inglês.
        </motion.p>

        <motion.div
          className="hero__ctas"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 24 }}
          transition={{ delay: 1.65, duration: 1, ease }}
        >
          <Magnetic>
            <Link to="/#projetos" label="Projetos" className="pill pill--light">
              Ver projetos <span className="pill__dot">↓</span>
            </Link>
          </Magnetic>
          <a className="hero__link" href={WHATSAPP} target="_blank" rel="noreferrer">
            Falar no WhatsApp
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero__card-wrap"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 40 }}
        transition={{ delay: 1.9, duration: 1, ease }}
      >
        <Link to="/projetos/chales-mata-atlantica" label="Chalés Mata Atlântica" className="hero__card" data-cursor="Ver">
          <span className="label">Em destaque</span>
          <strong>Chalés Mata Atlântica</strong>
          <span>Itacaré · Hotelaria</span>
          <Img src={SHOT.chales2.src} alt="Chalé em Itacaré" className="hero__card-img" eager />
        </Link>
      </motion.div>

      <div className="hero__strip">
        {PILLARS.map((p, i) => (
          <motion.span
            key={p}
            initial={{ opacity: 0 }}
            animate={{ opacity: ready ? 1 : 0 }}
            transition={{ delay: 2 + i * 0.1, duration: 0.8 }}
          >
            {p}
            <em>{'▪'.repeat(i + 1)}</em>
          </motion.span>
        ))}
        <motion.b
          className="hero__strip-line"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: ready ? 1 : 0 }}
          transition={{ duration: 1.6, ease, delay: 1.9 }}
        />
      </div>
    </section>
  )
}
