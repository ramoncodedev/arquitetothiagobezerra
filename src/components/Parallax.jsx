import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Img from './Img.jsx'

// Imagem com parallax interno e revelação por clip-path
export default function Parallax({ src, alt, aspect, speed = 0.12, className = '', reveal = true, cursor, style }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`${-speed * 100}%`, `${speed * 100}%`])
  return (
    <motion.div
      ref={ref}
      className={'plx ' + className}
      style={{ aspectRatio: aspect, ...style }}
      data-cursor={cursor}
      initial={reveal ? { clipPath: 'inset(14% 10% 14% 10% round 4px)' } : false}
      whileInView={reveal ? { clipPath: 'inset(0% 0% 0% 0% round 0px)' } : undefined}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div className="plx__in" style={{ y, scale: 1 + speed * 2.4 }}>
        <Img src={src} alt={alt} />
      </motion.div>
    </motion.div>
  )
}
