import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import SmoothScroll from './components/SmoothScroll.jsx'
import Nav from './components/Nav.jsx'
import Cursor from './components/Cursor.jsx'
import Preloader from './components/Preloader.jsx'
import Home from './pages/Home.jsx'
const ProjectPage = lazy(() => import('./pages/ProjectPage.jsx'))
const Litoral = lazy(() => import('./pages/Litoral.jsx'))
import { RouterProvider, ReadyCtx, useRouter } from './router.jsx'

function Routes() {
  const { path } = useRouter()
  const m = path.match(/^\/projetos\/([^/]+)\/?$/)
  if (m) return <Suspense fallback={null}><ProjectPage key={m[1]} slug={m[1]} /></Suspense>
  if (/^\/litoral-da-bahia\/?$/.test(path)) return <Suspense fallback={null}><Litoral /></Suspense>
  return <Home />
}

export default function App() {
  // O preloader só roda na primeira visita da sessão
  const [seen] = useState(() => {
    try {
      return sessionStorage.getItem('tb-seen') === '1'
    } catch {
      return false
    }
  })
  const [ready, setReady] = useState(seen)
  const [gone, setGone] = useState(seen)
  const done = useCallback(() => {
    try {
      sessionStorage.setItem('tb-seen', '1')
    } catch {}
    setReady(true)
    setTimeout(() => setGone(true), 1100)
  }, [])

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  }, [])

  return (
    <RouterProvider>
      <ReadyCtx.Provider value={ready}>
        <SmoothScroll />
        <Cursor />
        {!gone && <Preloader onDone={done} />}
        <Nav />
        <main>
          <Routes />
        </main>
      </ReadyCtx.Provider>
    </RouterProvider>
  )
}
