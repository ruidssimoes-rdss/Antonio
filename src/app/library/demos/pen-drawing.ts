import type { NarratorDrawing } from "@/components/ui/narrator"

// A drawing for the Narrator in chalk: a boat going out past the last wave,
// as pen strokes in the order a hand would make them, on a square 1000 wide
// with 0 in the middle.

// A line of the sea, as long as the circle is wide there.
function swell(y: number, height: number, shift: number) {
  const reach = Math.sqrt(452 ** 2 - y ** 2)
  const points = Array.from({ length: 61 }, (_, i) => {
    const x = -reach + (i / 60) * reach * 2
    return `${x.toFixed(1)} ${(y + height * Math.sin(x / 46 + shift)).toFixed(1)}`
  })
  return `M${points.join("L")}`
}

const ray = (degrees: number, from: number, to: number) => {
  const [x, y] = [Math.cos((degrees * Math.PI) / 180), -Math.sin((degrees * Math.PI) / 180)]
  return `M${-150 + from * x} ${40 + from * y}L${-150 + to * x} ${40 + to * y}`
}

const strokes = [
  // The sun, going down behind the sea.
  "M-272 40A122 122 0 0 1 -28 40",
  "M-240 40A90 90 0 0 1 -60 40",
  "M-208 40A58 58 0 0 1 -92 40",
  "M-448 40H46",
  "M334 40H448",
  // The boat.
  "M44 96C120 132 250 132 336 84C322 128 306 152 286 168H104C76 152 58 128 44 96Z",
  "M190 118V-262",
  "M206 -236C286 -150 326 -40 322 62C286 76 246 82 206 82Z",
  "M174 -206C138 -110 96 -10 62 66C98 80 138 84 174 82Z",
  "M190 -262C214 -278 226 -250 252 -266",
  // Seams in the sails, and the plank along the hull.
  "M206 -130C240 -124 268 -124 288 -132",
  "M206 -24C250 -18 288 -20 316 -30",
  "M174 -92C156 -90 142 -92 128 -98",
  "M174 4C146 8 118 4 92 -4",
  "M66 124C140 154 246 152 318 116",
  // The sea.
  ...[196, 232, 268, 304, 340, 376].flatMap((y, i) => [swell(y, 15, i * 1.15)]),
  ...Array.from({ length: 11 }, (_, i) => ray(15 + i * 15, 148, i % 2 ? 196 : 232)),
  // Clouds.
  "M-324 -226C-354 -226 -360 -266 -328 -270C-324 -312 -264 -318 -252 -282C-220 -296 -194 -262 -214 -238C-210 -230 -214 -226 -222 -226Z",
  "M-306 -246C-286 -268 -260 -260 -260 -242",
  "M-60 -330C-84 -330 -86 -362 -60 -362C-54 -392 -8 -394 -2 -364C24 -370 36 -336 14 -330Z",
  // Gulls.
  "M64 -306C76 -326 92 -322 98 -306C106 -324 122 -326 134 -310",
  "M-20 -226C-8 -244 6 -242 12 -226C20 -242 34 -244 46 -230",
  "M300 -232C312 -252 328 -248 334 -232C342 -250 358 -252 370 -236",
]

const pens = 4

function build() {
  const canvas = document.createElement("canvas")
  const probe = document.createElementNS("http://www.w3.org/2000/svg", "path")
  const lines = strokes.map((d) => {
    probe.setAttribute("d", d)
    return { path: new Path2D(d), length: probe.getTotalLength() }
  })
  // Each stroke starts as the one before it is under way, so a few are drawn at once.
  const total = lines.reduce((sum, { length }) => sum + Math.sqrt(length), 0)
  const spans = lines.map(({ length }) => Math.sqrt(length) / total)
  const starts = spans.map((_, i) => spans.slice(0, i).reduce((sum, span) => sum + span, 0) * 0.9)

  return { canvas, lines, spans, starts }
}

// Built the first time it is asked for, which is in the browser.
let built: ReturnType<typeof build> | undefined

const boat: NarratorDrawing = ({ progress, size }) => {
  const { canvas, lines, spans, starts } = (built ??= build())
  if (canvas.width !== size) canvas.width = canvas.height = size
  const pen = canvas.getContext("2d")
  if (!pen) return null
  pen.setTransform(1, 0, 0, 1, 0, 0)
  pen.clearRect(0, 0, size, size)
  pen.setTransform(size / 1000, 0, 0, size / 1000, size / 2, size / 2)
  pen.lineWidth = 7
  pen.lineCap = pen.lineJoin = "round"
  lines.forEach(({ path, length }, i) => {
    const done = Math.min(1, (progress - starts[i]) / Math.min(spans[i] * pens, 1 - starts[i]))
    if (done <= 0) return
    pen.setLineDash(done < 1 ? [length * done * done * (3 - 2 * done), length + 20] : [])
    pen.stroke(path)
  })
  return canvas
}

export { boat }
