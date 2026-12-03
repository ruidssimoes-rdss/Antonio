// António mark export pack. Source of truth: brand/source/mark.svg, five
// pills from ink to paper, each cut by the pill in front of it (data-gap).
// Run with: npm run brand:export
import { readFile, writeFile, mkdir, rm } from "node:fs/promises"
import sharp from "sharp"

// The two ramps, the theme's --logo-1 to --logo-5: Day for light grounds,
// Night for dark ones. The grounds are the page colours.
const DAY = ["#353535", "#5e5e5d", "#8e8e8d", "#adadac", "#cccccb"]
const NIGHT_RAMP = ["#e2e2e1", "#adadac", "#8e8e8d", "#5e5e5d", "#494948"]
const PAPER = "#FFFFFF"
const NIGHT = "#1F1F1E"
const RAMPS = { day: DAY, night: NIGHT_RAMP }

const OUT = "public/brand"
const APP = "src/app"
await mkdir(OUT, { recursive: true })

const source = await readFile("brand/source/mark.svg", "utf8")
const BOX = Number(source.match(/viewBox="0 0 (\d+(?:\.\d+)?)/)[1])
const GAP = Number(source.match(/data-gap="([\d.]+)"/)[1])
// pills front first (the source draws them back to front)
const PILLS = [...source.matchAll(/<rect class="pill" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)]
  .map((m) => m.slice(1, 5).map(Number))
  .reverse()

// The mark as SVG markup inside a box of BOX units: each pill cut by the pill
// in front of it, grown by the gap.
const body = (ramp, key) => {
  let defs = ""
  let shapes = ""
  for (let i = PILLS.length - 1; i >= 0; i--) {
    const [x, y, w, h] = PILLS[i]
    let mask = ""
    if (i > 0) {
      const [fx, fy, fw, fh] = PILLS[i - 1]
      defs += `<mask id="${key}${i}" maskUnits="userSpaceOnUse" x="-2" y="-2" width="${BOX + 4}" height="${BOX + 4}"><rect x="-2" y="-2" width="${BOX + 4}" height="${BOX + 4}" fill="#fff"/><rect x="${fx - GAP}" y="${fy - GAP}" width="${fw + 2 * GAP}" height="${fh + 2 * GAP}" rx="${Math.min(fw, fh) / 2 + GAP}" fill="#000"/></mask>`
      mask = ` mask="url(#${key}${i})"`
    }
    shapes += `<rect class="p${i + 1}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(w, h) / 2}"${ramp ? ` fill="${ramp[i]}"` : ""}${mask}/>`
  }
  return { defs, shapes }
}

// A plain mark on a transparent ground, drawn at px pixels.
const markSvg = (ramp, px = BOX) => {
  const { defs, shapes } = body(ramp, "c")
  return `<svg width="${px}" height="${px}" viewBox="0 0 ${BOX} ${BOX}" fill="none" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${shapes}</svg>\n`
}

// The mark centred on a filled canvas, its height a share of the canvas height.
const tileSvg = (w, h, ground, ramp, markHeight) => {
  const s = markHeight / BOX
  const { defs, shapes } = body(ramp, "t")
  return (
    `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>` +
    `<rect width="${w}" height="${h}" fill="${ground}"/>` +
    `<g transform="translate(${(w - markHeight) / 2} ${(h - markHeight) / 2}) scale(${s})">${shapes}</g></svg>`
  )
}

const png = (svg) => sharp(Buffer.from(svg), { density: 72 }).png({ compressionLevel: 9 }).toBuffer()
const pngFlat = (svg, ground) =>
  sharp(Buffer.from(svg), { density: 72 }).flatten({ background: ground }).removeAlpha().png({ compressionLevel: 9 }).toBuffer()

// Vector PDF written by hand, 240 pt square. Each pill is filled inside a clip
// of the page minus the grown pill in front of it (even-odd), so the gaps stay
// open as in the SVG.
function pdf(ramp) {
  const S = 240 / BOX
  const n = (v) => +v.toFixed(4)
  const X = (x) => n(x * S)
  const Y = (y) => n((BOX - y) * S)
  const K = 0.5523
  const stadium = (x, y, w, h) => {
    const r = Math.min(w, h) / 2, k = r * K
    return [
      `${X(x + r)} ${Y(y)} m`,
      `${X(x + w - r)} ${Y(y)} l`,
      `${X(x + w - r + k)} ${Y(y)} ${X(x + w)} ${Y(y + r - k)} ${X(x + w)} ${Y(y + r)} c`,
      `${X(x + w)} ${Y(y + h - r)} l`,
      `${X(x + w)} ${Y(y + h - r + k)} ${X(x + w - r + k)} ${Y(y + h)} ${X(x + w - r)} ${Y(y + h)} c`,
      `${X(x + r)} ${Y(y + h)} l`,
      `${X(x + r - k)} ${Y(y + h)} ${X(x)} ${Y(y + h - r + k)} ${X(x)} ${Y(y + h - r)} c`,
      `${X(x)} ${Y(y + r)} l`,
      `${X(x)} ${Y(y + r - k)} ${X(x + r - k)} ${Y(y)} ${X(x + r)} ${Y(y)} c`,
      "h",
    ].join("\n")
  }
  let ops = ""
  for (let i = PILLS.length - 1; i >= 0; i--) {
    const [r, g, b] = [1, 3, 5].map((j) => n(parseInt(ramp[i].slice(j, j + 2), 16) / 255))
    ops += "q\n"
    if (i > 0) {
      const [fx, fy, fw, fh] = PILLS[i - 1]
      ops += `0 0 m 240 0 l 240 240 l 0 240 l h\n${stadium(fx - GAP, fy - GAP, fw + 2 * GAP, fh + 2 * GAP)}\nW* n\n`
    }
    ops += `${r} ${g} ${b} rg\n${stadium(...PILLS[i])}\nf\nQ\n`
  }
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

// The single colour files of the old mark are gone with it.
for (const old of ["ink", "mist", "paper"]) {
  for (const ext of [".svg", ".pdf", "@1x.png", "@2x.png", "@3x.png", "-512.png", "-1024.png"]) await rm(`${OUT}/antonio-mark-${old}${ext}`, { force: true })
}
await rm(`${OUT}/antonio-mark-favicon.svg`, { force: true })

for (const [name, ramp] of Object.entries(RAMPS)) {
  await put(`${OUT}/antonio-mark-${name}.svg`, markSvg(ramp))
  await put(`${OUT}/antonio-mark-${name}.pdf`, pdf(ramp))
  for (const [suffix, px] of [["@1x", 240], ["@2x", 480], ["@3x", 720], ["-512", 512], ["-1024", 1024]]) {
    await put(`${OUT}/antonio-mark-${name}${suffix}.png`, await png(markSvg(ramp, px)))
  }
}

// Avatars: Day on Paper, and Night on Night
await put(`${OUT}/antonio-avatar-400.png`, await pngFlat(tileSvg(400, 400, PAPER, DAY, 200), PAPER))
await put(`${OUT}/antonio-avatar-1024.png`, await pngFlat(tileSvg(1024, 1024, PAPER, DAY, 512), PAPER))
await put(`${OUT}/antonio-avatar-night-1024.png`, await pngFlat(tileSvg(1024, 1024, NIGHT, NIGHT_RAMP, 512), NIGHT))

// Next.js app icons. The tab icon is the same drawing, Day ramp, Night ramp
// when the system is dark.
const tab = body(null, "f")
const iconSvg =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${BOX} ${BOX}"><style>` +
  DAY.map((c, i) => `.p${i + 1}{fill:${c}}`).join("") +
  `@media (prefers-color-scheme:dark){${NIGHT_RAMP.map((c, i) => `.p${i + 1}{fill:${c}}`).join("")}}</style><defs>${tab.defs}</defs>${tab.shapes}</svg>\n`
await put(`${APP}/icon.svg`, iconSvg)
await put(`${APP}/favicon.ico`, ico([
  { size: 16, data: await png(markSvg(DAY, 16)) },
  { size: 32, data: await png(markSvg(DAY, 32)) },
  { size: 48, data: await png(markSvg(DAY, 48)) },
]))
await put(`${APP}/apple-icon.png`, await pngFlat(tileSvg(180, 180, NIGHT, NIGHT_RAMP, 90), NIGHT))
const og = await pngFlat(tileSvg(1200, 630, PAPER, DAY, 160), PAPER)
await put(`${APP}/opengraph-image.png`, og)
await put(`${APP}/twitter-image.png`, og)

console.log(`brand:export wrote ${files.length} files`)
