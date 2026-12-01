import { useEffect } from 'react'
import { motion } from 'framer-motion'
import HeroGL from '../components/HeroGL.jsx'
import HScroll from '../components/HScroll.jsx'
import Parallax from '../components/Parallax.jsx'
import Img from '../components/Img.jsx'
import Contact from '../components/Contact.jsx'
import Magnetic from '../components/Magnetic.jsx'
import { Fade, RevealText, WordReveal } from '../components/Reveal.jsx'
import { PROJECTS, WHATSAPP } from '../data.js'
import { Link, useRouter } from '../router.jsx'

const ease = [0.22, 1, 0.36, 1]

export default function ProjectPage({ slug }) {
  const { go } = useRouter()
  const i = PROJECTS.findIndex((p) => p.slug === slug)
  const p = PROJECTS[i]
  const next = PROJECTS[(i + 1) % PROJECTS.length]

  useEffect(() => {
    if (p) document.title = `${p.title} — Thiago Bezerra Arquiteto`
  }, [p])

  if (!p) {
    return (
      <section className="notfound">
        <p className="label">404 //</p>
        <h1>Projeto não encontrado.</h1>
        <Link to="/#projetos" label="Projetos" className="pill pill--light">
          Ver todos os projetos <span className="pill__dot">→</span>
        </Link>
      </section>
    )
  }

  return (
    <>
      <section className="ph">
        <HeroGL src={p.hero.src} play scrollLink />
        <div className="ph__scrim" aria-hidden />
        <div className="ph__top">
          <Link to="/#projetos" label="Projetos" className="ph__back">
            ← Todos os projetos
          </Link>
          <p className="label">
            {p.n} / {String(PROJECTS.length).padStart(2, '0')}
          </p>
        </div>
        <div className="ph__bottom">
          <p className="label">
            {p.kind} · {p.place}
          </p>
          <h1 aria-label={p.title}>
            <RevealText as="span" text={p.left} className="ph__l" play delay={0.25} stagger={0.08} />
            <RevealText as="span" text={p.right} className="ph__l ph__l--2" play delay={0.45} stagger={0.08} />
          </h1>
          <motion.div
            className="ph__scroll"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 1 }}
          >
            <i />
            Role
          </motion.div>
        </div>
      </section>

      <section className="pi">
        <div className="pi__grid">
          <p className="label">Sobre o projeto //</p>
          <div>
            <WordReveal className="pi__lead" text={p.lead} />
            <div className="pi__body">
              {p.body.map((t) => (
                <Fade key={t} as="p">
                  {t}
                </Fade>
              ))}
            </div>
          </div>
        </div>

        <div className="pi__meta">
          <dl className="pi__facts">
            {p.facts.map(([k, v], idx) => (
              <Fade key={k} delay={idx * 0.08} className="pi__fact">
                <dt className="label">{k}</dt>
                <dd>{v}</dd>
              </Fade>
            ))}
          </dl>
          <ul className="pi__chips">
            {p.highlights.map((h, idx) => (
              <motion.li
                key={h}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.8, ease }}
              >
                {h}
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <HScroll className="pg" label="Percorra o projeto //">
        {p.hscroll.map((s, idx) => (
          <figure className="pg__fig" key={s.src} style={{ aspectRatio: s.ar }}>
            <Img src={s.src} alt={s.alt} />
            <figcaption className="label">
              {String(idx + 1).padStart(2, '0')} / {String(p.hscroll.length).padStart(2, '0')}
            </figcaption>
          </figure>
        ))}
      </HScroll>

      {p.wide.length > 0 && (
        <section className="pw">
          {p.wide.map((s) => (
            <Parallax key={s.src} src={s.src} alt={s.alt} aspect={s.ar} speed={0.08} className="pw__img" />
          ))}
        </section>
      )}

      <section className="pn" onClick={() => go(`/projetos/${next.slug}`, next.title)} data-cursor="Próximo">
        <div className="pn__bg">
          <Img src={next.hero.src} alt={next.hero.alt} />
        </div>
        <div className="pn__shade" />
        <div className="pn__in">
          <p className="label">Próximo projeto //</p>
          <h2>
            <span>{next.left}</span>
            <span>{next.right}</span>
          </h2>
          <Magnetic>
            <Link to={`/projetos/${next.slug}`} label={next.title} className="pill pill--light" onClick={(e) => e.stopPropagation()}>
              Ver {next.title} <span className="pill__dot">→</span>
            </Link>
          </Magnetic>
        </div>
      </section>

      <Contact />
    </>
  )
}
