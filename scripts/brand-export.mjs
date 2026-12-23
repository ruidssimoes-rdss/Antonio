// António mark export pack. Source of truth: brand/source/mark.svg, one line
// folded into an A. On its own the mark stands bare; beside the name it sits
// on a tile (antonio-tile).
// Run with: npm run brand:export
import { readFile, writeFile, mkdir } from "node:fs/promises"
import sharp from "sharp"

// The page and its text, Day and Night, as the theme has them.
const DAY = { ink: "#202020", ground: "#ffffff" }
const NIGHT = { ink: "#efefef", ground: "#1f1f1f" }
const LOOKS = { day: DAY, night: NIGHT }

const OUT = "public/brand"
const APP = "src/app"
await mkdir(OUT, { recursive: true })

const source = await readFile("brand/source/mark.svg", "utf8")
const MARK = source.match(/<path d="([^"]+)"/)[1]
// The mark's own box, and the wider one of its tile with its corner.
const BOX = 192
const TILE = 268
const CORNER = 62

// The drawing in one ink. A line round it holds the thin crown at small sizes.
const mark = (ink, line = 0) => `<path d="${MARK}" fill="${ink}" fill-rule="evenodd"${line ? ` stroke="${ink}" stroke-width="${line}" stroke-linejoin="round"` : ""}/>`

const square = (box, px, body) => `<svg width="${px}" height="${px}" viewBox="${-box / 2} ${-box / 2} ${box} ${box}" fill="none" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n`

// The bare mark on a transparent ground, drawn at px pixels.
const markSvg = (ink, px = BOX, line = 0) => square(BOX, px, mark(ink, line))

// The mark on its tile: the tile in the ink, the mark in the ground's colour.
const tileSvg = ({ ink, ground }, px = TILE) =>
  square(TILE, px, `<rect x="${-TILE / 2}" y="${-TILE / 2}" width="${TILE}" height="${TILE}" rx="${CORNER}" fill="${ink}"/>${mark(ground)}`)

// The mark centred on a filled canvas, its box `side` px.
const onGround = (w, h, { ink, ground }, side, line = 0) =>
  `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">` +
  `<rect width="${w}" height="${h}" fill="${ground}"/><g transform="translate(${w / 2} ${h / 2}) scale(${side / BOX})">${mark(ink, line)}</g></svg>`

const png = (svg) => sharp(Buffer.from(svg), { density: 72 }).png({ compressionLevel: 9 }).toBuffer()
const pngFlat = (svg, ground) =>
  sharp(Buffer.from(svg), { density: 72 }).flatten({ background: ground }).removeAlpha().png({ compressionLevel: 9 }).toBuffer()

// Vector PDF written by hand, 240 pt square: the same curves, filled even-odd.
function pdf(ink) {
  const S = 240 / BOX
  const n = (v) => +v.toFixed(4)
  const [r, g, b] = [1, 3, 5].map((j) => n(parseInt(ink.slice(j, j + 2), 16) / 255))
  const curves = [...MARK.matchAll(/([MCZ])([^MCZ]*)/g)].map(([, step, rest]) => {
    const points = (rest.match(/-?[\d.]+/g) ?? []).map((v, k) => n(k % 2 ? 120 - v * S : 120 + v * S))
    if (step === "Z") return "h"
    if (step === "M") return `${points.join(" ")} m`
    return Array.from({ length: points.length / 6 }, (_, k) => `${points.slice(k * 6, k * 6 + 6).join(" ")} c`).join("\n")
  })
  const ops = `${r} ${g} ${b} rg\n${curves.join("\n")}\nf*\n`
  const objs = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 240 240] /Resources << >> /Contents 4 0 R >>",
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

for (const [name, look] of Object.entries(LOOKS)) {
  await put(`${OUT}/antonio-mark-${name}.svg`, markSvg(look.ink))
  await put(`${OUT}/antonio-mark-${name}.pdf`, pdf(look.ink))
  for (const [suffix, px] of [["@1x", 240], ["@2x", 480], ["@3x", 720], ["-512", 512], ["-1024", 1024]]) {
    await put(`${OUT}/antonio-mark-${name}${suffix}.png`, await png(markSvg(look.ink, px)))
  }
  await put(`${OUT}/antonio-tile-${name}.svg`, tileSvg(look))
  await put(`${OUT}/antonio-tile-${name}-1024.png`, await png(tileSvg(look, 1024)))
}

// Avatars: Day and Night
await put(`${OUT}/antonio-avatar-400.png`, await pngFlat(onGround(400, 400, DAY, 240), DAY.ground))
await put(`${OUT}/antonio-avatar-1024.png`, await pngFlat(onGround(1024, 1024, DAY, 614), DAY.ground))
await put(`${OUT}/antonio-avatar-night-1024.png`, await pngFlat(onGround(1024, 1024, NIGHT, 614), NIGHT.ground))

// Next.js app icons. The tab icon is the bare mark, heavier, dark by Day and
// light when the system is dark.
await put(
  `${APP}/icon.svg`,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-96 -96 192 192"><style>path{fill:${DAY.ink};stroke:${DAY.ink}}@media (prefers-color-scheme:dark){path{fill:${NIGHT.ink};stroke:${NIGHT.ink}}}</style><path d="${MARK}" fill-rule="evenodd" stroke-width="9" stroke-linejoin="round"/></svg>\n`
)
await put(`${APP}/favicon.ico`, ico(await Promise.all([[16, 11], [32, 9], [48, 7]].map(async ([size, line]) => ({ size, data: await png(markSvg(DAY.ink, size, line)) })))))
await put(`${APP}/apple-icon.png`, await pngFlat(onGround(180, 180, NIGHT, 128), NIGHT.ground))
const og = await pngFlat(onGround(1200, 630, DAY, 240), DAY.ground)
await put(`${APP}/opengraph-image.png`, og)
await put(`${APP}/twitter-image.png`, og)

console.log(`brand:export wrote ${files.length} files`)
