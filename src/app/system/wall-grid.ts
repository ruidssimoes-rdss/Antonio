// Where every tile of a wall goes. Most take two columns, the small ones one,
// and the rich ones lead with two by two. They are placed in order, each in
// the first gap it fits, and what is still open at the foot is closed by
// growing a tile beside it, so every row is full at every width.

type Sized = { slug: string; kind: string }
type Size = [w: number, h: number]

const small = new Set(
  "switch checkbox radio-group kbd avatar button badge breadcrumb time-picker toggle rolling-counter status-dot brand-mark brand-sphere number-field input-otp pulse glass-mark orb halftone-field text rating".split(" ")
)
const leads = new Set(
  "calendar date-picker paged-reader split-layout page-grid document-viewer reader section-reader intro-card scene media-slot screen-stage lightbox question word-tiles forms-table course-frame data-table sidebar flashcard word-list drawer".split(" ")
)
const tall = new Set("page-grid document-viewer reader media-slot screen-stage date-picker".split(" "))
// Sections of a site, shallow enough for one row.
const shallow = new Set("site-nav section-header steps feature-grid faq site-hero footer".split(" "))
const broad = new Set(["peek-card"])

const sizeOf = ({ slug, kind }: Sized): Size => (shallow.has(slug) ? [2, 1] : kind === "block" || leads.has(slug) ? [2, 2] : small.has(slug) ? [1, 1] : broad.has(slug) ? [3, 1] : [2, 1])

type Box = { x: number; y: number; w: number; h: number }

function pack(sizes: Size[], columns: number, order: number[]) {
  const taken: boolean[][] = []
  const open = (x: number, y: number) => x >= 0 && x < columns && !taken[y]?.[x]
  const fill = ({ x, y, w, h }: Box) => {
    for (let row = y; row < y + h; row++) for (let at = x; at < x + w; at++) (taken[row] ??= [])[at] = true
  }
  const boxes: Box[] = []
  const waiting = order.map((index) => ({ index, w: Math.min(sizes[index][0], columns), h: sizes[index][1] }))
  for (let y = 0; waiting.length; y++) {
    for (let x = 0; x < columns; x++) {
      if (!open(x, y)) continue
      let gap = 1
      while (open(x + gap, y)) gap++
      const next = waiting.findIndex(({ w }) => w <= gap)
      if (next < 0) continue
      const [{ index, w, h }] = waiting.splice(next, 1)
      boxes[index] = { x, y, w, h }
      fill(boxes[index])
    }
  }
  const rows = taken.length
  const free = (box: Box) => {
    for (let row = box.y; row < box.y + box.h; row++) for (let at = box.x; at < box.x + box.w; at++) if (row >= rows || !open(at, row)) return false
    return true
  }
  // Sideways while anything can, then down; the smallest first, so one tile
  // never takes a whole row.
  const grow = () => {
    const order = [...boxes].sort((a, b) => a.w * a.h - b.w * b.h)
    for (const down of [false, true]) {
      for (const box of order) {
        const sides = down
          ? [{ x: box.x, y: box.y + box.h, w: box.w, h: 1 }]
          : [
              { x: box.x + box.w, y: box.y, w: 1, h: box.h },
              { x: box.x - 1, y: box.y, w: 1, h: box.h },
            ]
        const side = sides.find((each) => each.x >= 0 && free(each))
        if (!side) continue
        fill(side)
        box.x = Math.min(box.x, side.x)
        if (down) box.h++
        else box.w++
        return true
      }
    }
    return false
  }
  while (grow());
  // A row of its own shares the room its tiles were given, so no tile takes
  // most of it.
  const widths = sizes.map(([w]) => Math.min(w, columns))
  for (const { y, h } of boxes) {
    const row = boxes.map((box, index) => ({ box, index })).filter(({ box }) => box.y === y && box.h === h).sort((a, b) => a.box.x - b.box.x)
    let spare = columns - row.reduce((sum, { index }) => sum + widths[index], 0)
    if (row.reduce((sum, { box }) => sum + box.w, 0) !== columns || spare <= 0) continue
    const share = row.map(({ index }) => widths[index])
    for (; spare; spare--) share[share.indexOf(Math.min(...share))]++
    let x = 0
    row.forEach(({ box }, at) => {
      box.x = x
      box.w = share[at]
      x += share[at]
    })
  }
  // What is still open, then how far tiles were stretched to fill their rows.
  const holes = rows * columns - boxes.reduce((sum, { w, h }) => sum + w * h, 0)
  const stretch = boxes.reduce((sum, { w, h }, index) => sum + Math.max(0, w - Math.min(sizes[index][0], columns)) ** 2 + (h - sizes[index][1]) ** 2, 0)
  return { boxes, score: holes * 100 + stretch }
}

// In their own order when that fills every row; otherwise with the one tile
// moved, to the front or the foot, that fills them best.
function place(sizes: Size[], columns: number): Box[] {
  const own = sizes.map((_, index) => index)
  let best = pack(sizes, columns, own)
  for (const moved of own) {
    if (best.score <= 2) break
    const rest = own.filter((index) => index !== moved)
    for (const order of [[...rest, moved], [moved, ...rest]]) {
      const next = pack(sizes, columns, order)
      if (next.score < best.score) best = next
    }
  }
  return best.boxes
}

const area = ({ x, y, w, h }: Box) => `${y + 1} / ${x + 1} / span ${h} / span ${w}`

// Each tile's place at two, four and eight columns, as the variables the
// site-tiles utility reads.
function placeAll(items: Sized[]) {
  // A handful of tiles would leave a page mostly empty: each gets more room.
  const few = items.length <= 8
  const sizes = (columns: number) => items.map((item): Size => (items.length <= 4 ? [columns / 2, 2] : few ? [2, 2] : sizeOf(item)))
  // A phone's rows are half as tall, so a rich piece takes the height it
  // needs and no more.
  const phone = items.map((item): Size => {
    const [w] = sizeOf(item)
    return [few ? 2 : w, (item.kind === "block" && !shallow.has(item.slug)) || (w === 2 && leads.has(item.slug)) ? (tall.has(item.slug) ? 4 : 3) : 2]
  })
  const [two, four, eight] = [place(phone, 2), place(sizes(4), 4), place(sizes(8), 8)]
  return items.map((_, index) => ({ "--at-2": area(two[index]), "--at-4": area(four[index]), "--at-8": area(eight[index]) }))
}

export { placeAll }
