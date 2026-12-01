import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const vert = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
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
  col.r = texture2D(uTex, cover(uv + vec2(ca, 0.0), zoom)).r;
  col.g = texture2D(uTex, cuv).g;
  col.b = texture2D(uTex, cover(uv - vec2(ca, 0.0), zoom)).b;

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
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' })
    } catch {
      return
    }
    const coarse = window.matchMedia('(pointer: coarse)').matches
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, coarse ? 1.25 : 1.6))

    const scene = new THREE.Scene()
    const camera = new THREE.Camera()
    const uniforms = {
      uTex: { value: null },
      uRes: { value: new THREE.Vector2(1, 1) },
      uImg: { value: new THREE.Vector2(1, 1) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uVel: { value: 0 },
      uIntro: { value: 0 },
      uHasTex: { value: 0 }
    }
    const material = new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms })
    const geo = new THREE.PlaneGeometry(2, 2)
    scene.add(new THREE.Mesh(geo, material))

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const target = new THREE.Vector2(0.5, 0.5)
    let visible = true
    let raf
    let t0 = null
    let tex
    let lastY = window.scrollY
    let vel = 0

    new THREE.TextureLoader().load(src, (t) => {
      tex = t
      t.minFilter = THREE.LinearFilter
      t.generateMipmaps = false
      uniforms.uTex.value = t
      uniforms.uImg.value.set(t.image.width, t.image.height)
      uniforms.uHasTex.value = 1
    })

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas.parentElement
      renderer.setSize(w, h, false)
      uniforms.uRes.value.set(w, h)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas.parentElement)

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect()
      target.set((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height)
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting))
    io.observe(canvas)

    const frame = (now) => {
      raf = requestAnimationFrame(frame)
      if (!visible) return
      if (reduce) uniforms.uIntro.value = 1
      else if (playRef.current) {
        if (t0 === null) t0 = now
        uniforms.uIntro.value = Math.min(1, (now - t0) / 2200)
      }
      uniforms.uTime.value = now / 1000
      uniforms.uMouse.value.lerp(target, 0.05)
      const y = window.scrollY
      vel += ((y - lastY) / 70 - vel) * 0.12
      lastY = y
      uniforms.uVel.value = Math.max(-1, Math.min(1, vel))
      uniforms.uScroll.value = scrollLink ? Math.min(1.2, y / window.innerHeight) : 0
      renderer.render(scene, camera)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      tex?.dispose()
      geo.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [src, scrollLink])

  return <canvas ref={ref} className="hero-gl" aria-hidden />
}
