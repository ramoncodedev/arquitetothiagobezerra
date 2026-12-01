import { useEffect, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { NAV, WHATSAPP } from '../data.js'
import { Link, useReady } from '../router.jsx'
import Magnetic from './Magnetic.jsx'

function Roll({ children }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden>{children}</span>
    </span>
  )
}

export default function Nav() {
  const ready = useReady()
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollY, scrollYProgress } = useScroll()
  const prog = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setSolid(y > 40)
    setHidden(y > 500 && y > prev && !open)
  })

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    if (open) window.__lenis?.stop()
    else window.__lenis?.start()
    return () => {
      document.documentElement.style.overflow = ''
      window.__lenis?.start()
    }
  }, [open])

  return (
    <>
      <motion.header
        className={'nav' + (solid ? ' nav--solid' : '')}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden ? -90 : 0, opacity: ready ? 1 : 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link to="/" label="Início" className="nav__logo" onClick={() => setOpen(false)}>
          THIAGO BEZERRA<sup>®</sup>
        </Link>
        <nav className="nav__links">
          {NAV.map((l) => (
            <Link key={l.href} to={l.href} label={l.label}>
              <Roll>{l.label}</Roll>
            </Link>
          ))}
        </nav>
        <Magnetic className="nav__cta" strength={0.25}>
          <a className="pill pill--light" href={WHATSAPP} target="_blank" rel="noreferrer">
            Falar no WhatsApp <span className="pill__dot">↗</span>
          </a>
        </Magnetic>
        <button className="nav__burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <i /><i />
        </button>
      </motion.header>
      {/* menu mobile fora do <header>: o header tem transform (framer) e quebraria o position:fixed */}
      <nav className={'menu' + (open ? ' is-open' : '')} aria-hidden={!open}>
        {NAV.map((l) => (
          <Link key={l.href} to={l.href} label={l.label} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            {l.label}
          </Link>
        ))}
        <a className="pill pill--light" href={WHATSAPP} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
          Falar no WhatsApp <span className="pill__dot">↗</span>
        </a>
      </nav>
      <motion.div className="progress" style={{ scaleX: prog }} aria-hidden />
    </>
  )
}
