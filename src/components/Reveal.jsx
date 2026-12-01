import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView, animate } from 'framer-motion'
import { useEffect, useState } from 'react'

export function Fade({ children, delay = 0, y = 40, className, as = 'div' }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </M>
  )
}

function Word({ w, progress, range }) {
  const o = useTransform(progress, range, [0.14, 1])
  return (
    <motion.span style={{ opacity: o }} className="word">
      {w}{' '}
    </motion.span>
  )
}

// Texto que "acende" palavra por palavra conforme o scroll
export function WordReveal({ text, className }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} w={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  )
}

export function Counter({ to, prefix = '', suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 2, ease: [0.22, 1, 0.36, 1], onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, to])
  return (
    <span ref={ref}>
      {prefix}
      {v.toLocaleString('pt-BR')}
      {suffix}
    </span>
  )
}

// Palavras que sobem de dentro de uma máscara. `play` controla entradas orquestradas (hero);
// sem `play`, anima quando entra na tela.
export function RevealText({ text, as: Tag = 'h2', className, delay = 0, stagger = 0.05, play }) {
  const words = text.split(' ')
  const controlled = play !== undefined
  return (
    <Tag className={'rt ' + (className || '')} aria-label={Tag === 'span' ? undefined : text}>
      {words.map((w, i) => (
        <span className="rt__mask" key={i} aria-hidden={Tag === 'span' ? undefined : true}>
          <motion.span
            className="rt__word"
            initial={{ y: '112%', rotate: 3 }}
            {...(controlled
              ? { animate: play ? { y: 0, rotate: 0 } : { y: '112%', rotate: 3 } }
              : { whileInView: { y: 0, rotate: 0 }, viewport: { once: true, margin: '-8% 0px' } })}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1], delay: delay + i * stagger }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
