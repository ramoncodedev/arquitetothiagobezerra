import { lazy, Suspense, useEffect } from 'react'
import SmoothScroll from './components/SmoothScroll.jsx'
import Nav from './components/Nav.jsx'
import Cursor from './components/Cursor.jsx'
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
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  }, [])

  return (
    <RouterProvider>
      <ReadyCtx.Provider value={true}>
        <SmoothScroll />
        <Cursor />
        <Nav />
        <main>
          <Routes />
        </main>
      </ReadyCtx.Provider>
    </RouterProvider>
  )
}
