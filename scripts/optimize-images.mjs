// Gera, para cada foto em public/img: versão principal (máx. 1800px) e versão mobile "-m" (900px).
// Também grava src/imgSizes.js com a largura da versão principal (usado no srcset).
import sharp from 'sharp'
import { readdirSync, writeFileSync, renameSync, statSync } from 'node:fs'

const dir = 'public/img'
const MAIN = 1800
const MOBILE = 900
const sizes = {}
for (const f of readdirSync(dir)) {
  if (!f.endsWith('.webp') || f.endsWith('-m.webp')) continue
  const name = f.replace('.webp', '')
  const path = `${dir}/${f}`
  const meta = await sharp(path).metadata()
  let w = meta.width
  if (w > MAIN) {
    const tmp = path + '.tmp'
    await sharp(path).resize({ width: MAIN }).webp({ quality: 80, effort: 5 }).toFile(tmp)
    renameSync(tmp, path)
    w = MAIN
  }
  if (w > MOBILE + 100) {
    await sharp(path).resize({ width: MOBILE }).webp({ quality: 74, effort: 5 }).toFile(`${dir}/${name}-m.webp`)
    sizes[name] = { w, m: MOBILE }
  } else sizes[name] = { w }
  console.log(name, w, Math.round(statSync(path).size / 1024) + 'KB')
}
writeFileSync('src/imgSizes.js', '// gerado por scripts/optimize-images.mjs\nexport default ' + JSON.stringify(sizes, null, 1) + '\n')
