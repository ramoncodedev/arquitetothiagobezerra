import { useEffect, useRef } from 'react'
import { heroSrc } from '../responsive.js'

const vert = `
attribute vec2 p;
varying vec2 vUv;
void main(){ vUv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }
`

const frag = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform vec2 uImg;
uniform vec2 uMouse;
uniform float uTime;
uniform float uScroll;
uniform float uVel;
uniform float uIntro;
uniform float uHasTex;

vec2 cover(vec2 uv, float zoom){
  float ra = uRes.x / uRes.y;
  float ia = uImg.x / uImg.y;
  vec2 s = ra > ia ? vec2(1.0, ia / ra) : vec2(ra / ia, 1.0);
  s *= 0.92 / zoom;
  return (uv - 0.5) * s + 0.5;
}

void main(){
  vec2 uv = vUv;
  uv.y += uScroll * 0.07;
  uv += (uMouse - 0.5) * 0.014;

  // ondulação que reage ao mouse
  vec2 d = uv - uMouse;
  float dist = length(d * vec2(uRes.x / uRes.y, 1.0));
  float ripple = smoothstep(0.34, 0.0, dist);
  uv += normalize(d + 1e-4) * ripple * 0.014 * sin(dist * 24.0 - uTime * 1.9);

  // maré: deformação suave + empurrão pela velocidade do scroll
  uv.x += sin(uv.y * 7.0 + uTime * 0.4) * (0.0022 + abs(uVel) * 0.012);
  uv.y += cos(uv.x * 6.0 + uTime * 0.32) * (0.0022 + abs(uVel) * 0.012);

  // entrada: zoom que assenta + abertura vertical
  float e = 1.0 - pow(1.0 - uIntro, 3.0);
  float zoom = mix(1.28, 1.0, e);

  // separação cromática leve no movimento
  float ca = abs(uVel) * 0.006;
  vec2 cuv = cover(uv, zoom);
  vec3 col;
  if (ca > 0.0004) {
    col.r = texture2D(uTex, cover(uv + vec2(ca, 0.0), zoom)).r;
    col.g = texture2D(uTex, cuv).g;
    col.b = texture2D(uTex, cover(uv - vec2(ca, 0.0), zoom)).b;
  } else {
    col = texture2D(uTex, cuv).rgb;
  }

  col = mix(col, col * vec3(1.06, 1.0, 0.92), 0.5);
  float vig = smoothstep(1.2, 0.3, length(vUv - 0.5));
  col *= mix(0.72, 1.0, vig);

  vec3 base = vec3(0.051, 0.047, 0.039);
  float reveal = smoothstep(0.0, 1.0, e);
  col = mix(base, col, reveal * uHasTex);
  gl_FragColor = vec4(col, 1.0);
}
`

export default function HeroGL({ src, play = true, scrollLink = true }) {
  const ref = useRef(null)
  const playRef = useRef(play)
  playRef.current = play

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' })
    if (!gl) return

    const compile = (type, code) => {
      const sh = gl.createShader(type)
      gl.shaderSource(sh, code)
      gl.compileShader(sh)
      return sh
    }
    const prog = gl.createProgram()
    const vs = compile(gl.VERTEX_SHADER, vert)
    const fs = compile(gl.FRAGMENT_SHADER, frag)
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const U = {}
    ;['uTex', 'uRes', 'uImg', 'uMouse', 'uTime', 'uScroll', 'uVel', 'uIntro', 'uHasTex'].forEach((n) => (U[n] = gl.getUniformLocation(prog, n)))
    gl.uniform1i(U.uTex, 0)
    gl.uniform1f(U.uHasTex, 0)
    gl.uniform2f(U.uImg, 1, 1)

    const coarse = window.matchMedia('(pointer: coarse)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, coarse ? 1 : 1.6)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let dead = false
    let tex
    const im = new Image()
    im.decoding = 'async'
    im.onload = () => {
      if (dead) return
      tex = gl.createTexture()
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, tex)
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      gl.uniform2f(U.uImg, im.naturalWidth, im.naturalHeight)
      gl.uniform1f(U.uHasTex, 1)
    }
    im.src = heroSrc(src)

    let w = 1
    let h = 1
    const resize = () => {
      w = canvas.parentElement.clientWidth
      h = canvas.parentElement.clientHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(U.uRes, w, h)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas.parentElement)

    const target = { x: 0.5, y: 0.5 }
    const mouse = { x: 0.5, y: 0.5 }
    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      target.x = (e.clientX - r.left) / r.width
      target.y = 1 - (e.clientY - r.top) / r.height
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    let visible = true
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting))
    io.observe(canvas)

    let raf
    let t0 = null
    let last = 0
    const gap = coarse ? 33 : 0 // celular: 30 quadros por segundo bastam e poupam bateria
    let intro = 0
    let lastY = window.scrollY
    let vel = 0
    const frame = (now) => {
      raf = requestAnimationFrame(frame)
      if (!visible || now - last < gap) return
      last = now
      if (reduce) intro = 1
      else if (playRef.current) {
        if (t0 === null) t0 = now
        intro = Math.min(1, (now - t0) / 2200)
      }
      mouse.x += (target.x - mouse.x) * 0.05
      mouse.y += (target.y - mouse.y) * 0.05
      const y = window.scrollY
      vel += ((y - lastY) / 70 - vel) * 0.12
      lastY = y
      gl.uniform1f(U.uIntro, intro)
      gl.uniform1f(U.uTime, now / 1000)
      gl.uniform2f(U.uMouse, mouse.x, mouse.y)
      gl.uniform1f(U.uVel, Math.max(-1, Math.min(1, vel)))
      gl.uniform1f(U.uScroll, scrollLink ? Math.min(1.2, y / window.innerHeight) : 0)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      dead = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      if (tex) gl.deleteTexture(tex)
      gl.deleteBuffer(buf)
      gl.deleteProgram(prog)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [src, scrollLink])

  return <canvas ref={ref} className="hero-gl" aria-hidden />
}
