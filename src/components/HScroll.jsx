import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

// Seção "pinada": rolar para baixo desliza a trilha na horizontal
export default function HScroll({ label, title, children, className = '' }) {
  const sec = useRef(null)
  const track = useRef(null)
  const [dist, setDist] = useState(0)

  useEffect(() => {
    const measure = () => {
      if (!track.current) return
      setDist(Math.max(0, track.current.scrollWidth - window.innerWidth))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track.current)
    window.addEventListener('resize', measure)
    const t = setTimeout(measure, 600)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
      clearTimeout(t)
    }
  }, [])

  const { scrollYProgress } = useScroll({ target: sec, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist])
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section ref={sec} className={'hs ' + className} style={{ height: `calc(100svh + ${dist}px)` }}>
      <div className="hs__stick">
        <div className="hs__head">
          {label && <p className="label">{label}</p>}
          {title && <h2>{title}</h2>}
        </div>
        <motion.div ref={track} className="hs__track" style={{ x }}>
          {children}
        </motion.div>
        <div className="hs__bar" aria-hidden>
          <motion.i style={{ scaleX: bar }} />
        </div>
      </div>
    </section>
  )
}
