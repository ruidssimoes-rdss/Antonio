// António mark export pack. Source of truth: brand/source/mark.svg and
// brand/source/favicon.svg, copied from Figma ("António direction", section 09).
// Never redraw them. Run with: npm run brand:export
import { readFile, writeFile, mkdir } from "node:fs/promises"
import sharp from "sharp"

const INK = "#353535"
const PAPER = "#FFFFFF"
const MIST = "#E2E2E1"
const NIGHT = "#1F1F1E"
const COLOURS = { ink: INK, mist: MIST, paper: PAPER }

const OUT = "public/brand"
const APP = "src/app"
await mkdir(OUT, { recursive: true })

const masterSvg = await readFile("brand/source/mark.svg", "utf8")
const faviconSvg = await readFile("brand/source/favicon.svg", "utf8")
const paths = (svg) => [...svg.matchAll(/<path d="([^"]+)"/g)].map((m) => m[1])
const MASTER = { box: 260, d: paths(masterSvg) }
const FAVICON = { box: 16, d: paths(faviconSvg) }

// A plain mark on a transparent ground, drawn at px pixels.
const markSvg = (geo, fill, px = geo.box) =>
  `<svg width="${px}" height="${px}" viewBox="0 0 ${geo.box} ${geo.box}" fill="none" xmlns="http://www.w3.org/2000/svg">\n` +
  geo.d.map((d) => `<path d="${d}" fill="${fill}"/>`).join("\n") +
  `\n</svg>\n`

// The master mark centred on a filled canvas, its height a share of the canvas height.
const tileSvg = (w, h, ground, fill, markHeight) => {
  const s = markHeight / MASTER.box
  const x = (w - markHeight) / 2
  const y = (h - markHeight) / 2
  return (
    `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">` +
    `<rect width="${w}" height="${h}" fill="${ground}"/>` +
    `<g transform="translate(${x} ${y}) scale(${s})">` +
    MASTER.d.map((d) => `<path d="${d}" fill="${fill}"/>`).join("") +
    `</g></svg>`
  )
}

const png = (svg) => sharp(Buffer.from(svg), { density: 72 }).png({ compressionLevel: 9 }).toBuffer()
const pngFlat = (svg, ground) =>
  sharp(Buffer.from(svg), { density: 72 }).flatten({ background: ground }).removeAlpha().png({ compressionLevel: 9 }).toBuffer()

// Vector PDF written by hand: the path data only uses M H V L C Z, all absolute.
function pdf(geo, hex) {
  const n = (v) => +v.toFixed(4)
  const flip = (y) => n(geo.box - y)
  const [r, g, b] = [1, 3, 5].map((i) => n(parseInt(hex.slice(i, i + 2), 16) / 255))
  let ops = `${r} ${g} ${b} rg\n`
  for (const d of geo.d) {
    const t = d.match(/[MHVLCZ]|-?\d*\.?\d+(?:e[-+]?\d+)?/gi)
    let i = 0, cx = 0, cy = 0, cmd = ""
    const num = () => parseFloat(t[i++])
    while (i < t.length) {
      if (/[MHVLCZ]/i.test(t[i])) cmd = t[i++]
      if (cmd === "M") { cx = num(); cy = num(); ops += `${n(cx)} ${flip(cy)} m\n`; cmd = "L" }
      else if (cmd === "L") { cx = num(); cy = num(); ops += `${n(cx)} ${flip(cy)} l\n` }
      else if (cmd === "H") { cx = num(); ops += `${n(cx)} ${flip(cy)} l\n` }
      else if (cmd === "V") { cy = num(); ops += `${n(cx)} ${flip(cy)} l\n` }
      else if (cmd === "C") {
        const p = [num(), num(), num(), num(), num(), num()]
        cx = p[4]; cy = p[5]
        ops += `${n(p[0])} ${flip(p[1])} ${n(p[2])} ${flip(p[3])} ${n(p[4])} ${flip(p[5])} c\n`
      } else if (cmd === "Z") { ops += "h\n"; cmd = "" }
      else throw new Error(`Unexpected token ${t[i]}`)
    }
  }
  ops += "f\n"
  const objs = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${geo.box} ${geo.box}] /Resources << >> /Contents 4 0 R >>`,
    `<< /Length ${Buffer.byteLength(ops)} >>\nstream\n${ops}endstream`,
  ]
  let out = "%PDF-1.4\n"
  const offs = []
  objs.forEach((o, k) => { offs.push(Buffer.byteLength(out)); out += `${k + 1} 0 obj\n${o}\nendobj\n` })
  const xref = Buffer.byteLength(out)
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offs.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("")
  out += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`
  return Buffer.from(out)
}

// ICO container with PNG-encoded entries, written by hand.
function ico(entries) {
  const head = Buffer.alloc(6 + 16 * entries.length)
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(entries.length, 4)
  let offset = head.length
  entries.forEach(({ size, data }, k) => {
    const p = 6 + 16 * k
    head.writeUInt8(size >= 256 ? 0 : size, p); head.writeUInt8(size >= 256 ? 0 : size, p + 1)
    head.writeUInt8(0, p + 2); head.writeUInt8(0, p + 3)
    head.writeUInt16LE(1, p + 4); head.writeUInt16LE(32, p + 6)
    head.writeUInt32LE(data.length, p + 8); head.writeUInt32LE(offset, p + 12)
    offset += data.length
  })
  return Buffer.concat([head, ...entries.map((e) => e.data)])
}

const files = []
const put = async (path, data) => { await writeFile(path, data); files.push(path) }

// SVG
for (const [name, fill] of Object.entries(COLOURS)) await put(`${OUT}/antonio-mark-${name}.svg`, markSvg(MASTER, fill))
await put(`${OUT}/antonio-mark-favicon.svg`, markSvg(FAVICON, INK))

// PDF
await put(`${OUT}/antonio-mark-ink.pdf`, pdf(MASTER, INK))
await put(`${OUT}/antonio-mark-mist.pdf`, pdf(MASTER, MIST))

// PNG, transparent
for (const [name, fill] of Object.entries(COLOURS)) {
  for (const [suffix, px] of [["@1x", 260], ["@2x", 520], ["@3x", 780], ["-512", 512], ["-1024", 1024]]) {
    await put(`${OUT}/antonio-mark-${name}${suffix}.png`, await png(markSvg(MASTER, fill, px)))
  }
}

// Avatars: Paper on Ink, and a Night one in Mist on Night
await put(`${OUT}/antonio-avatar-400.png`, await pngFlat(tileSvg(400, 400, INK, PAPER, 200), INK))
await put(`${OUT}/antonio-avatar-1024.png`, await pngFlat(tileSvg(1024, 1024, INK, PAPER, 512), INK))
await put(`${OUT}/antonio-avatar-night-1024.png`, await pngFlat(tileSvg(1024, 1024, NIGHT, MIST, 512), NIGHT))

// Next.js app icons
const iconSvg =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><style>path{fill:${INK}}@media (prefers-color-scheme:dark){path{fill:${MIST}}}</style>` +
  FAVICON.d.map((d) => `<path d="${d}"/>`).join("") + `</svg>\n`
await put(`${APP}/icon.svg`, iconSvg)
await put(`${APP}/favicon.ico`, ico([
  { size: 16, data: await png(markSvg(FAVICON, INK, 16)) },
  { size: 32, data: await png(markSvg(FAVICON, INK, 32)) },
  { size: 48, data: await png(markSvg(MASTER, INK, 48)) },
]))
await put(`${APP}/apple-icon.png`, await pngFlat(tileSvg(180, 180, INK, PAPER, 90), INK))
const og = await pngFlat(tileSvg(1200, 630, PAPER, INK, 160), PAPER)
await put(`${APP}/opengraph-image.png`, og)
await put(`${APP}/twitter-image.png`, og)

console.log(`brand:export wrote ${files.length} files`)
