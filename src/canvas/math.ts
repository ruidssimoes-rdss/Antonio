import { rhythm, sitePage, spacingPx, typeSpecial, typeSteps, weights } from "../../packages/cli/bin/rules.mjs"

// Show the math: a drawn page measured against António's rule numbers, the
// same ones the check command reads (packages/cli/bin/rules.mjs). A frame
// measures its own page and draws what it finds over it: the distance
// between sections, each section's width, the type step of each line, and a
// red line round anything that is on no rule. The board gets the tally.

type Register = "app" | "site"

// A measure drawn over the page, in the frame's own pixels. px is the
// number as the rule counts it, before any growth of the column.
type MathMark =
  // The distance between two sections, drawn in the space between them.
  | { kind: "gap"; top: number; bottom: number; left: number; right: number; px: number; name?: string; off: boolean }
  // How wide a section is, drawn along its top edge.
  | { kind: "width"; top: number; left: number; right: number; px: number; name?: string; off: boolean }
  // The type step of a line, hung in the margin beside it.
  | { kind: "type"; top: number; right: number; label: string; off: boolean }
  // Something on no rule, with what it measures.
  | { kind: "off"; top: number; left: number; width: number; height: number; label: string }

type MathTally = {
  // Every type size on the page, smallest first.
  sizes: { size: number; line: number; name?: string; count: number; off: boolean }[]
  weights: number[]
  // Distances between sections, as found.
  gaps: { px: number; name?: string; off: boolean }[]
  widths: { px: number; name?: string; off: boolean }[]
  // How many things are on no rule.
  off: number
}

// The two distances sections may stand apart, as words.
const sectionGaps = `${sitePage.section} or ${sitePage.joined}`

const near = (a: number, b: number) => Math.abs(a - b) < 0.75
const round = (value: number) => Math.round(value * 10) / 10

// The zoom an element is drawn at: a Site Column grows by an eighth on
// wide screens, and the rule numbers are counted before that.
const zoomOf = (el: Element) => (el as Element & { currentCSSZoom?: number }).currentCSSZoom ?? 1

// The step a size and line height stand on. A site's display has one
// size for a phone and one for wider windows, and neither may show at the
// other's width. wrong says what is the matter where something is: words
// that run over several lines must hold their step's line height too.
function stepName(register: Register, size: number, line: number, phone: boolean, lines: number): { name?: string; wrong?: string } {
  const steps = Object.entries({ ...typeSteps[register], ...typeSpecial }).filter(([name]) => register !== "site" || (name === "display-phone" ? phone : name === "display" ? !phone : true))
  const whole = steps.find(([, step]) => near(step[0], size) && near(step[1], line))
  const bySize = whole ?? steps.find(([, step]) => near(step[0], size))
  const name = bySize?.[0].replace("-phone", "")
  if (!bySize) return { wrong: "off the ladder" }
  if (!whole && line && lines > 1) return { name, wrong: `lines ${line} apart, not ${[...new Set(steps.filter(([, step]) => near(step[0], size)).map(([, step]) => step[1]))].join(" or ")}` }
  return { name }
}

// Whether the element carries words of its own, not only other elements.
const hasWords = (el: Element) => [...el.childNodes].some((node) => node.nodeType === 3 && (node.textContent ?? "").trim() !== "")

// scale is how much larger the labels are drawn (the board shows the
// frame small): the labels in the margin thin out to keep clear of each
// other.
function measure(root: HTMLElement, kind: "site" | "app", scale = 1): { marks: MathMark[]; tally: MathTally } {
  const marks: MathMark[] = []
  const top = (box: DOMRect) => box.top + window.scrollY
  const tally: MathTally = { sizes: [], weights: [], gaps: [], widths: [], off: 0 }
  const phone = window.innerWidth < 768
  const across = document.documentElement.clientWidth

  // Sections: how far apart they stand and how wide each is.
  const holders = [...root.querySelectorAll<HTMLElement>("[data-canvas-section]")]
  const boxes = holders.map((holder) => {
    const parts = [holder, ...holder.querySelectorAll<HTMLElement>('[class*="-mx-"]')].map((part) => part.getBoundingClientRect())
    return { holder, own: holder.getBoundingClientRect(), left: Math.min(...parts.map((box) => box.left)), right: Math.max(...parts.map((box) => box.right)), zoom: zoomOf(holder) }
  })
  boxes.forEach((box, i) => {
    const px = round((box.right - box.left) / box.zoom)
    const name = near(px, sitePage.column) ? "column" : near(px, sitePage.breakout) ? "breakout" : phone && near(box.left, sitePage.gutter) && near(across - box.right, sitePage.gutter) ? `column, ${sitePage.gutter} each side` : undefined
    const width = { px, name, off: !name }
    marks.push({ kind: "width", top: top(box.own), left: box.left, right: box.right, ...width })
    if (!tally.widths.some((item) => item.px === px)) tally.widths.push(width)
    const next = boxes[i + 1]
    if (!next) return
    const gap = round((next.own.top - box.own.bottom) / box.zoom)
    const gapName = near(gap, sitePage.section) ? "section" : near(gap, sitePage.joined) ? "joined" : undefined
    marks.push({ kind: "gap", top: top(box.own) + box.own.height, bottom: top(next.own), left: box.own.left, right: box.own.right, px: gap, name: gapName, off: !gapName })
    if (!tally.gaps.some((item) => item.px === gap)) tally.gaps.push({ px: gap, name: gapName, off: !gapName })
  })

  // Type: the step of every line of words.
  const edge = boxes.length ? Math.min(...boxes.map((box) => box.own.left)) : 0
  let last = -100
  const seen = new Map<string, { size: number; line: number; name?: string; count: number; off: boolean }>()
  const heavy = new Set<number>()
  for (const el of root.querySelectorAll<HTMLElement>("*")) {
    if (el.closest("[data-canvas-math]") || !hasWords(el)) continue
    const box = el.getBoundingClientRect()
    if (box.width < 1 || box.height < 1) continue
    const style = getComputedStyle(el)
    if (style.visibility === "hidden" || style.opacity === "0") continue
    const size = round(parseFloat(style.fontSize))
    const line = style.lineHeight === "normal" ? 0 : round(parseFloat(style.lineHeight))
    const weight = Number(style.fontWeight)
    const register: Register = el.closest('[data-register="site"]') ? "site" : "app"
    // Text read for minutes at a time has steps of its own.
    const book = el.closest('[class*="text-book"]') !== null
    const found = book ? { name: "book" } : stepName(register, size, line, phone, line ? Math.round(box.height / line) : 1)
    const step = { name: found.name, off: found.wrong !== undefined }
    const badWeight = !weights.includes(weight)
    heavy.add(weight)
    const key = `${size}/${line}`
    const entry = seen.get(key) ?? { size, line, name: step.name, count: 0, off: step.off }
    entry.count += 1
    seen.set(key, entry)
    const label = `${size}${line ? `/${line}` : ""}${step.name ? ` ${step.name}` : ""}${badWeight ? `, weight ${weight}` : ""}`
    if (step.off || badWeight) {
      tally.off += 1
      marks.push({ kind: "off", top: top(box), left: box.left, width: box.width, height: box.height, label: found.wrong ? `${label}: ${found.wrong}` : label })
    } else if (kind === "site" && !phone && edge > 160 && el.closest("[data-canvas-section]") && top(box) - last > 20 * scale) {
      last = top(box)
      marks.push({ kind: "type", top: top(box), right: Math.min(edge, box.left) - 16, label, off: false })
    }
  }
  tally.sizes = [...seen.values()].sort((a, b) => a.size - b.size || a.line - b.line)
  tally.weights = [...heavy].sort((a, b) => a - b)

  // Spacing: padding and gaps that sit between the steps, on the layout a
  // page is put together with. A piece (anything with a data-slot) answers
  // for its own insides, and padding that makes room for a hairline (a
  // step less the edge beside it) is on the step. Larger distances are a
  // page's rhythm, which has its own names. What nobody sees (kept for
  // screen readers, or hidden) is not measured.
  const named = [...spacingPx, ...Object.values(rhythm.app), ...Object.values(rhythm.site)]
  const onStep = (value: number) => named.some((step) => near(step, value))
  for (const el of root.querySelectorAll<HTMLElement>("*")) {
    if (el.dataset.slot || el.closest("[data-canvas-math]") || el.closest("svg")) continue
    const box = el.getBoundingClientRect()
    if (box.width <= 1 || box.height <= 1) continue
    const style = getComputedStyle(el)
    if (style.visibility === "hidden") continue
    const flexes = style.display.includes("flex") || style.display.includes("grid")
    const sides: [string, string][] = [
      [style.paddingTop, style.borderTopWidth],
      [style.paddingRight, style.borderRightWidth],
      [style.paddingBottom, style.borderBottomWidth],
      [style.paddingLeft, style.borderLeftWidth],
      ...(flexes ? ([[style.rowGap, "0"], [style.columnGap, "0"]] as [string, string][]) : []),
    ]
    const found = sides
      .map(([value, edge]) => [parseFloat(value), parseFloat(edge) || 0])
      .filter(([value, edge]) => Number.isFinite(value) && value > 0 && value <= 64 && !onStep(value) && !onStep(value + edge))
      .map(([value]) => round(value))
    if (!found.length) continue
    tally.off += 1
    marks.push({ kind: "off", top: top(box), left: box.left, width: box.width, height: box.height, label: `${[...new Set(found)].join(", ")}px: between the spacing steps` })
  }
  tally.off += marks.filter((mark) => (mark.kind === "gap" || mark.kind === "width") && mark.off).length
  return { marks, tally }
}

export { measure, sectionGaps }
export type { MathMark, MathTally }
