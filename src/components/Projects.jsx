import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Img from './Img.jsx'
import Magnetic from './Magnetic.jsx'
import { RevealText } from './Reveal.jsx'
import { PROJECTS } from '../data.js'
import { Link, useRouter } from '../router.jsx'

const clamp = (v) => Math.max(0, Math.min(1, v))

function Panel({ p, i, n, progress }) {
  const { go } = useRouter()
  // quanto o próximo painel já cobriu este
  const cover = useTransform(progress, (v) => clamp(v * (n - 1) - i))
  const scale = useTransform(cover, [0, 1], [1, 0.9])
  const dim = useTransform(cover, [0, 1], [0, 0.72])
  // entrada deste painel (sobe sobre o anterior)
  const imgY = useTransform(progress, (v) => (i === 0 ? '0%' : `${(1 - clamp(v * (n - 1) - (i - 1))) * 7}%`))

  return (
    <motion.article
      className="proj"
      style={{ zIndex: i + 1, scale }}
      onClick={() => go(`/projetos/${p.slug}`, p.title)}
      data-cursor="Ver projeto"
    >
      <motion.div className="proj__bg" style={{ y: imgY }}>
        <Img src={p.hero.src} alt={p.hero.alt} />
      </motion.div>
      <div className="proj__shade" />
      <motion.div className="proj__dim" style={{ opacity: dim }} />

      <div className="proj__inner">
        <div className="proj__top">
          <p className="label">
            {p.n} / {String(n).padStart(2, '0')}
          </p>
          <p className="label">{p.place}</p>
          <p className="label">{p.kind}</p>
        </div>

        <div className="proj__bottom">
          <h3 className="proj__title" aria-label={p.title}>
            <RevealText as="span" text={p.left} className="proj__l" />
            <RevealText as="span" text={p.right} className="proj__l proj__l--2" delay={0.12} />
          </h3>
          <div className="proj__side">
            <p>{p.short}</p>
            <Magnetic>
              <Link to={`/projetos/${p.slug}`} label={p.title} className="pill pill--light" onClick={(e) => e.stopPropagation()}>
                Ver projeto <span className="pill__dot">→</span>
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const n = PROJECTS.length
  return (
    <section id="projetos" className="projects">
      <div className="projects__head">
        <p className="label">Projetos selecionados //</p>
        <RevealText as="h2" text="PROJETOS" className="projects__h" />
        <p className="label projects__hint">Clique para entrar em cada projeto ↗</p>
      </div>
      <div ref={ref} className="projects__stack">
        {PROJECTS.map((p, i) => (
          <Panel key={p.slug} p={p} i={i} n={n} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  )
}
