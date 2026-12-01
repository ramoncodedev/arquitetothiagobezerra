import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { IMG } from '../images.js'
import { heroSrc } from '../responsive.js'

export default function Preloader({ onDone }) {
  const [n, setN] = useState(0)
  const [out, setOut] = useState(false)

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden'
    let raf
    let imgOk = false
    const im = new Image()
    im.onload = im.onerror = () => (imgOk = true)
    im.src = heroSrc(IMG.hero)
    const start = performance.now()
    const tick = (t) => {
      const el = t - start
      let target = Math.min(1, el / 1200)
      if (!imgOk && el < 4000) target = Math.min(target, 0.92)
      setN(Math.round(target * 100))
      if (target >= 1) {
        setTimeout(() => {
          setOut(true)
          document.documentElement.style.overflow = ''
          setTimeout(onDone, 450)
        }, 150)
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      document.documentElement.style.overflow = ''
    }
  }, [onDone])

  return (
    <motion.div
      className="preloader"
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      animate={{ clipPath: out ? 'inset(0% 0% 100% 0%)' : 'inset(0% 0% 0% 0%)' }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="preloader__top">
        <span>THIAGO BEZERRA<sup>®</sup></span>
        <span>Arquitetura · Litoral da Bahia</span>
      </div>
      <div className="preloader__mid">
        <motion.i initial={{ scaleX: 0 }} animate={{ scaleX: n / 100 }} transition={{ ease: 'linear', duration: 0.15 }} />
      </div>
      <div className="preloader__num">
        {String(n).padStart(2, '0')}
        <small>%</small>
      </div>
    </motion.div>
  )
}
