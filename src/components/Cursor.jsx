import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const x = useMotionValue(-200)
  const y = useMotionValue(-200)
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 })
  const [st, setSt] = useState({ label: '', hover: false, show: false })

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setSt((s) => (s.show ? s : { ...s, show: true }))
    }
    const over = (e) => {
      const lab = e.target.closest?.('[data-cursor]')
      const hov = !!e.target.closest?.('a,button,[data-cursor]')
      setSt((s) => ({ ...s, label: lab ? lab.dataset.cursor : '', hover: hov }))
    }
    const leave = () => setSt((s) => ({ ...s, show: false }))
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerover', over)
    document.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      document.removeEventListener('mouseleave', leave)
    }
  }, [x, y])

  const size = st.label ? 104 : st.hover ? 54 : 14
  return (
    <motion.div className={'cursor' + (st.label ? ' cursor--label' : '')} style={{ x: sx, y: sy }} aria-hidden>
      <motion.div
        className="cursor__dot"
        animate={{ width: size, height: size, opacity: st.show ? 1 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 26 }}
      >
        <motion.span animate={{ opacity: st.label ? 1 : 0, scale: st.label ? 1 : 0.6 }}>{st.label}</motion.span>
      </motion.div>
    </motion.div>
  )
}
