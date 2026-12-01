// Importa as imagens baixadas do site antigo (arquivos tb_*), guarda os originais
// em /_originais e gera versões WebP otimizadas em /public/img.
// Uso:  npm run images            (procura em _originais, Downloads, OneDrive\Downloads, Desktop)
//       npm run images -- "C:\\caminho\\da\\pasta"
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import sharp from 'sharp'

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'))
const root = path.resolve(here, '..')
const candidates = process.argv[2]
  ? [process.argv[2]]
  : [
      path.join(root, '_originais'),
      path.join(os.homedir(), 'Downloads'),
      path.join(os.homedir(), 'OneDrive', 'Downloads'),
      path.join(os.homedir(), 'Desktop')
    ]
const hasTb = (d) => fs.existsSync(d) && fs.readdirSync(d).some((f) => f.startsWith('tb_'))
const src = candidates.find(hasTb) || candidates[0]
const originals = path.join(root, '_originais')
const out = path.join(root, 'public', 'img')
fs.mkdirSync(originals, { recursive: true })
fs.mkdirSync(out, { recursive: true })

// trecho do nome original -> nome limpo usado no site
const MAP = [
  ['aerial-view-chalets', 'chales-1'],
  ['beachfront-chalet-integration', 'chales-2'],
  ['beach-chalets-waterfront', 'chales-3'],
  ['chalets-beach-atlantic-forest', 'chales-4'],
  ['pool-hijau', 'chales-5'],
  ['tb_home__chale-na-praia-airbnb', 'chales-6'],
  ['tb_home__projeto-chales-para-veraneio', 'chales-7'],
  ['tb_home__projeto-arquitetonico-pousada', 'pousada'],
  ['luxury-coastal-home-facade', 'casa-1'],
  ['coastal-residence-architecture', 'casa-2'],
  ['beach-tennis', 'casa-3'],
  ['lateral-elevation', 'casa-4'],
  ['800sqm-bahia-exterior', 'luxo-1'],
  ['800sqm-bahia-side-view', 'luxo-2'],
  ['800sqm-bahia-architecture', 'luxo-3'],
  ['tb_home__arquitetura-frente-mar-bahia-800m', 'luxo-4'],
  ['tb_home__mansao-luxo-litoral-bahia', 'luxo-5'],
  ['tb_home__casa-arquitetura-brasileira', 'tropical'],
  ['vacation-rental-itacare-bahia-poster', 'campo-1'],
  ['beachfront-resort-project-itacare-bahia-poster', 'campo-2'],
  ['rustic-villa-gourmet-area-bahia-coast-poster', 'campo-3'],
  ['tb_home__bangalo-na-praia', 'thiago']
]

const files = fs.readdirSync(src).filter((f) => f.startsWith('tb_'))
if (!files.length) {
  console.error(`Nenhum arquivo tb_* em ${src}. Passe a pasta: npm run images -- "C:\\\\...\\\\Downloads"`)
  process.exit(1)
}

let done = 0
for (const f of files) {
  if (path.resolve(src) !== path.resolve(originals)) fs.copyFileSync(path.join(src, f), path.join(originals, f))
  if (!/\.(jpe?g|png|webp)$/i.test(f)) continue
  const hit = MAP.find(([k]) => f.toLowerCase().includes(k.toLowerCase()))
  if (!hit) continue
  await sharp(path.join(src, f))
    .rotate()
    .resize({ width: 2200, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(path.join(out, hit[1] + '.webp'))
  console.log('✓', f, '→', hit[1] + '.webp')
  done++
}
console.log(`\n${done} imagens otimizadas em public/img`)
