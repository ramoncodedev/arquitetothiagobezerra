import { useState } from 'react'
import { srcSetOf, SIZES_ATTR } from '../responsive.js'

// Imagem tolerante: se o arquivo ainda não foi importado, some em vez de quebrar o layout.
export default function Img({ src, alt = '', className, style, eager }) {
  const [ok, setOk] = useState(true)
  if (!ok) return <div className={'img-missing ' + (className || '')} style={style} aria-hidden />
  return (
    <img
      src={src}
      srcSet={srcSetOf(src)}
      sizes={srcSetOf(src) ? SIZES_ATTR : undefined}
      alt={alt}
      className={className}
      style={style}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setOk(false)}
    />
  )
}
