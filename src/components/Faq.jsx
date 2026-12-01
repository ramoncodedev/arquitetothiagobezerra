import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FAQ } from '../data.js'
import { RevealText } from './Reveal.jsx'

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="faq" id="faq">
      <div className="faq__side">
        <p className="label">Perguntas frequentes //</p>
        <RevealText as="h2" text="FAQ" />
      </div>
      <div className="faq__list">
        {FAQ.map((f, i) => {
          const on = open === i
          return (
            <div key={f.q} className={'faq__item' + (on ? ' is-open' : '')}>
              <button onClick={() => setOpen(on ? -1 : i)} aria-expanded={on}>
                <span>{f.q}</span>
                <i aria-hidden>{on ? '–' : '+'}</i>
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <p>{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
