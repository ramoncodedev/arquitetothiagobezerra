import SIZES from './imgSizes.js'

const nameOf = (src) => src.replace(/^\/img\//, '').replace(/\.webp$/, '')

// srcset com a versão leve (900px) para telas pequenas e a principal para telas grandes
export function srcSetOf(src) {
  const s = SIZES[nameOf(src)]
  if (!s || !s.m) return undefined
  return `${src.replace('.webp', '-m.webp')} ${s.m}w, ${src} ${s.w}w`
}

// versão adequada para textura WebGL (hero)
export function heroSrc(src) {
  const s = SIZES[nameOf(src)]
  const small = typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches
  return s && s.m && small ? src.replace('.webp', '-m.webp') : src
}

export const SIZES_ATTR = '(max-width: 900px) 75vw, 60vw'
