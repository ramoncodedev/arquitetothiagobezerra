import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { RevealText } from './Reveal.jsx'
import { VIDEO } from '../data.js'

// Vídeo do YouTube com "facade": só carrega o player (e os cookies do YouTube) depois do clique.
export default function Showreel() {
  const ref = useRef(null)
  const [play, setPlay] = useState(false)
  const [thumb, setThumb] = useState(`https://i.ytimg.com/vi/${VIDEO.id}/maxresdefault.jpg`)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.86, 1])
  const radius = useTransform(scrollYProgress, [0, 0.5], [28, 0])
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  return (
    <section className="reel" ref={ref}>
      <div className="reel__head">
        <p className="label">Showreel //</p>
        <RevealText as="h2" text="O litoral da Bahia, visto de perto." className="reel__h" />
      </div>

      <motion.div className="reel__frame" style={{ scale, borderRadius: radius }} data-cursor={play ? undefined : 'Play'}>
        {play ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${VIDEO.id}?autoplay=1&rel=0&modestbranding=1`}
            title="Showreel — Thiago Bezerra Arquiteto"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button type="button" className="reel__btn" onClick={() => setPlay(true)} aria-label="Assistir ao showreel">
            <motion.img
              src={thumb}
              alt=""
              style={{ y }}
              onError={() => setThumb(`https://i.ytimg.com/vi/${VIDEO.id}/hqdefault.jpg`)}
            />
            <span className="reel__shade" />
            <span className="reel__play">
              <i />
              <b>Assistir</b>
            </span>
          </button>
        )}
      </motion.div>

      <p className="label reel__note">
        Também no <a href={VIDEO.url} target="_blank" rel="noreferrer">YouTube ↗</a>
      </p>
    </section>
  )
}
