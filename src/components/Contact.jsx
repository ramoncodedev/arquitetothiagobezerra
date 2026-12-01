import { WordReveal, Fade } from './Reveal.jsx'
import Magnetic from './Magnetic.jsx'
import { EMAIL, INSTAGRAM, WHATSAPP, YOUTUBE } from '../data.js'

export default function Contact() {
  return (
    <>
      <section className="contact" id="contato">
        <p className="label">Contato //</p>
        <WordReveal className="contact__title" text="Tem um terreno no litoral da Bahia? Vamos conversar sobre ele." />
        <Fade className="contact__actions" delay={0.1}>
          <Magnetic strength={0.2}>
            <a className="pill pill--light pill--lg" href={WHATSAPP} target="_blank" rel="noreferrer">
              WhatsApp +55 73 99143-8294 <span className="pill__dot">↗</span>
            </a>
          </Magnetic>
          <a className="contact__mail" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </Fade>
      </section>
      <footer className="footer">
        <div>
          <strong>THIAGO BEZERRA<sup>®</sup></strong>
          <p>
            Edifício Première, 703 · Av. Osvaldo Cruz, 74
            <br />
            Ilhéus, BA · 45652-570
          </p>
        </div>
        <div className="footer__links">
          <a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram</a>
          <a href={YOUTUBE} target="_blank" rel="noreferrer">YouTube</a>
          <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
        <p className="footer__copy">© {new Date().getFullYear()} Thiago Bezerra Arquitetura · Atendimento em português e inglês</p>
      </footer>
    </>
  )
}
