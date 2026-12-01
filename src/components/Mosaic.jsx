import Parallax from './Parallax.jsx'
import { Fade, RevealText } from './Reveal.jsx'
import { SHOT } from '../images.js'

const ITEMS = [
  { s: SHOT.beiraMar, c: 'a', sp: 0.08 },
  { s: SHOT.portrait, c: 'b', sp: 0.12 },
  { s: SHOT.chales8, c: 'c', sp: 0.08 },
  { s: SHOT.beachHouse, c: 'd', sp: 0.06 },
  { s: SHOT.varanda, c: 'e', sp: 0.1 },
  { s: SHOT.luxo5, c: 'f', sp: 0.08 }
]

export default function Mosaic() {
  return (
    <section className="mosaic">
      <div className="mosaic__head">
        <p className="label">Imagens //</p>
        <RevealText as="h2" text="Arquitetura que aceita o calor, a maresia e a paisagem." className="mosaic__h" />
      </div>
      <div className="mosaic__grid">
        {ITEMS.map(({ s, c, sp }) => (
          <Fade key={s.src} className={'mosaic__i mosaic__i--' + c}>
            <Parallax src={s.src} alt={s.alt} aspect={s.ar} speed={sp} />
          </Fade>
        ))}
      </div>
    </section>
  )
}
