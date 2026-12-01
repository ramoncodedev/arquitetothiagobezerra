import { WordReveal, Counter, Fade } from './Reveal.jsx'
import Parallax from './Parallax.jsx'
import { IMG } from '../images.js'
import { STATS } from '../data.js'

export default function Manifesto() {
  return (
    <section className="manifesto" id="sobre">
      <div className="manifesto__row">
        <p className="label">Sobre o escritório //</p>
        <WordReveal
          className="manifesto__text"
          text="Arquitetura para quem quer construir no litoral da Bahia sem tropeçar na burocracia, no clima ou na distância. Do primeiro risco à chave na mão."
        />
      </div>

      <div className="collage">
        <div className="collage__a">
          <Parallax src={IMG.thiago} alt="Visita de obra em um chalé em Itacaré" aspect="4/5" speed={0.1} />
          <span className="label collage__cap">Visita de obra · Itacaré</span>
        </div>
        <div className="collage__b">
          <Fade className="manifesto__copy">
            <p>
              Há mais de dez anos o escritório projeta e acompanha obras em todo o litoral baiano: coordena aprovações em
              várias instâncias, conduz o licenciamento ambiental e gerencia a obra à distância quando o cliente não está
              por perto.
            </p>
            <p>
              A equipe é bilíngue, e boa parte dos clientes mora fora do Brasil. Por isso cada etapa é documentada,
              escrita e aprovada com você.
            </p>
          </Fade>
          <Parallax src={IMG.tropical} alt="Casa contemporânea tropical com piscina e cascata" aspect="3/2" speed={0.16} className="collage__img-b" />
        </div>
      </div>

      <div className="stats">
        {STATS.map((s, i) => (
          <Fade key={s.label} delay={i * 0.12} className="stat">
            <strong>
              <Counter to={s.to} prefix={s.prefix} suffix={s.suffix} />
            </strong>
            <span>{s.label}</span>
          </Fade>
        ))}
      </div>
    </section>
  )
}
