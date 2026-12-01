import HScroll from './HScroll.jsx'
import Parallax from './Parallax.jsx'
import { FIELD } from '../data.js'

export default function Field() {
  return (
    <HScroll className="field" label="Em campo //" title="Obras e voos de drone pelo litoral">
      {FIELD.map((f, i) => (
        <figure className="field__fig" key={f.t}>
          <Parallax src={f.img} alt={f.t} aspect="9/16" speed={0.06} reveal={false} className="field__plx" />
          <figcaption>
            <span className="label">0{i + 1}</span>
            <strong>{f.t}</strong>
            <span>{f.p}</span>
          </figcaption>
        </figure>
      ))}
      <div className="field__end">
        <p>Quer ver sua obra aqui?</p>
      </div>
    </HScroll>
  )
}
