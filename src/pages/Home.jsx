import { lazy, Suspense, useEffect, useState } from 'react'
import Hero from '../components/Hero.jsx'

const HomeBelow = lazy(() => import('./HomeBelow.jsx'))

export default function Home() {
  const [below, setBelow] = useState(false)

  useEffect(() => {
    document.title = 'Thiago Bezerra — Arquiteto no litoral da Bahia | Itacaré, Ilhéus, Trancoso'
    const show = () => setBelow(true)
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(show, { timeout: 1500 })
      : setTimeout(show, 800)
    // se a pessoa interagir antes, carrega na hora
    window.addEventListener('pointerdown', show, { once: true, passive: true })
    window.addEventListener('wheel', show, { once: true, passive: true })
    window.addEventListener('touchstart', show, { once: true, passive: true })
    window.addEventListener('keydown', show, { once: true })
    return () => {
      window.cancelIdleCallback ? window.cancelIdleCallback(idle) : clearTimeout(idle)
      window.removeEventListener('pointerdown', show)
      window.removeEventListener('wheel', show)
      window.removeEventListener('touchstart', show)
      window.removeEventListener('keydown', show)
    }
  }, [])

  return (
    <>
      <Hero />
      {below && (
        <Suspense fallback={null}>
          <HomeBelow />
        </Suspense>
      )}
    </>
  )
}
