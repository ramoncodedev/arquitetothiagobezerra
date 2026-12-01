import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const Ctx = createContext(null)
export const useRouter = () => useContext(Ctx)
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const toTop = () => {
  if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo(0, 0)
}
const toHash = (hash, immediate) => {
  const el = hash && document.querySelector(hash)
  if (!el) return false
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -40, immediate, duration: 1.6 })
  else el.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' })
  return true
}

export function RouterProvider({ children }) {
  const [path, setPath] = useState(window.location.pathname)
  const [curtain, setCurtain] = useState(null)
  const busy = useRef(false)

  const go = useCallback(async (to, label = '') => {
    const url = new URL(to, window.location.origin)
    if (busy.current) return
    if (url.pathname === window.location.pathname) {
      if (!toHash(url.hash, false)) {
        if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.4 })
        else window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }
    busy.current = true
    setCurtain({ label })
    await sleep(900)
    window.history.pushState({}, '', url.pathname + url.hash)
    setPath(url.pathname)
    toTop()
    await sleep(120)
    if (url.hash) toHash(url.hash, true)
    await sleep(160)
    setCurtain(null)
    await sleep(900)
    busy.current = false
  }, [])

  useEffect(() => {
    const onPop = () => {
      setPath(window.location.pathname)
      toTop()
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  return (
    <Ctx.Provider value={{ path, go }}>
      {children}
      <AnimatePresence>
        {curtain && (
          <motion.div
            className="curtain"
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.span
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              transition={{ delay: 0.35, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              {curtain.label}
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  )
}

export function Link({ to, label, children, className, ...rest }) {
  const { go } = useRouter()
  return (
    <a
      href={to}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        e.preventDefault()
        go(to, label)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}

export const ReadyCtx = createContext(true)
export const useReady = () => useContext(ReadyCtx)
