# Thiago Bezerra — Arquiteto (novo site)

React (JSX) + Three.js + Lenis (scroll suave) + Framer Motion, empacotado com Vite.

## Rodar
```bash
npm install
npm run images     # importa e otimiza as fotos baixadas do site antigo (arquivos tb_* em Downloads)
npm run dev
```
`npm run images -- "C:\\outra\\pasta"` se as fotos estiverem em outro lugar.
Os originais ficam preservados em `_originais/`; as versões WebP otimizadas vão para `public/img/`.

## Estrutura
- `src/data.js` — todo o texto e dados (editar conteúdo aqui)
- `src/components/HeroGL.jsx` — hero em WebGL (Three.js): ondulação com o mouse + parallax no scroll
- `src/components/SmoothScroll.jsx` — Lenis
- `src/components/Projects.jsx` — projetos empilhados (sticky) com galeria
