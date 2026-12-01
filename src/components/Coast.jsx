import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity
} from 'framer-motion'
import { Fade, RevealText } from './Reveal.jsx'
import { CITIES, DIFFS } from '../data.js'
import { Link } from '../router.jsx'

const wrap = (min, max, v) => {
  const r = max - min
  return ((((v - min) % r) + r) % r) + min
}

// Letreiro que acelera (e inverte) conforme a velocidade do scroll
function VelocityMarquee() {
  const base = useMotionValue(0)
  const { scrollY } = useScroll()
  const vel = useVelocity(scrollY)
  const sm = useSpring(vel, { damping: 50, stiffness: 400 })
  const vf = useTransform(sm, [0, 1000], [0, 4], { clamp: false })
  const dir = useRef(1)
  useAnimationFrame((_, delta) => {
    let move = dir.current * -2.2 * (delta / 1000)
    const v = vf.get()
    if (v < 0) dir.current = -1
    else if (v > 0) dir.current = 1
    move += dir.current * move * Math.abs(v)
    base.set(base.get() + move)
  })
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`)
  const row = [...CITIES, ...CITIES]
  return (
    <div className="marquee" aria-hidden>
      <motion.div className="marquee__track" style={{ x }}>
        {row.map((c, i) => (
          <span key={i}>
            {c}
            <i>✦</i>
          </span>
        ))}
      </motion.div>
    </div>
  )
}

const PATH =
  'M 150 20 C 120 120, 190 190, 175 290 S 120 430, 150 530 S 215 650, 190 760 S 140 860, 165 940'

// Linha da costa que se desenha com o scroll, com as cidades nascendo ao longo dela
function Route() {
  const ref = useRef(null)
  const pathRef = useRef(null)
  const [pts, setPts] = useState([])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const len = useSpring(scrollYProgress, { stiffness: 80, damping: 24 })

  useEffect(() => {
    const p = pathRef.current
    if (!p) return
    const L = p.getTotalLength()
    setPts(
      CITIES.map((c, i) => {
        const pt = p.getPointAtLength(L * (0.04 + (0.92 * i) / (CITIES.length - 1)))
        return { c, x: pt.x, y: pt.y }
      })
    )
  }, [])

  return (
    <div ref={ref} className="route">
      <svg viewBox="0 0 420 960" role="img" aria-label="Esquema ilustrativo do litoral baiano, de Praia do Forte a Trancoso">
        <path d={PATH} className="route__ghost" />
        <motion.path ref={pathRef} d={PATH} className="route__line" style={{ pathLength: len }} />
        {pts.map((p, i) => (
          <RoutePoint key={p.c} p={p} i={i} n={pts.length} progress={len} />
        ))}
      </svg>
      <p className="label route__note">Esquema ilustrativo</p>
    </div>
  )
}

function RoutePoint({ p, i, n, progress }) {
  const at = 0.04 + (0.92 * i) / (n - 1)
  const o = useTransform(progress, [at - 0.04, at + 0.02], [0, 1])
  const s = useTransform(progress, [at - 0.04, at + 0.04], [0.2, 1])
  return (
    <motion.g style={{ opacity: o }}>
      <motion.circle cx={p.x} cy={p.y} r="7" className="route__dot" style={{ scale: s, transformBox: 'fill-box', transformOrigin: 'center' }} />
      <circle cx={p.x} cy={p.y} r="15" className="route__halo" />
      <text x={p.x + 28} y={p.y + 6} className="route__txt">
        {p.c}
      </text>
    </motion.g>
  )
}

export default function Coast() {
  return (
    <section className="coast" id="litoral">
      <VelocityMarquee />

      <div className="coast__grid">
        <div className="coast__side">
          <p className="label">O terreno. O trabalho. //</p>
          <RevealText as="h2" text="Três diferenças que só quem vive o litoral conhece." />
          <Route />
        </div>
        <div className="coast__list">
          {DIFFS.map((d, i) => (
            <Fade key={d.k} delay={i * 0.05} className="diff">
              <span className="diff__k">{d.k}</span>
              <h3>{d.t}</h3>
              <p>{d.p}</p>
            </Fade>
          ))}
          <Link to="/litoral-da-bahia" label="Litoral da Bahia" className="pill pill--dark">
            Conheça o litoral da Bahia <span className="pill__dot">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
