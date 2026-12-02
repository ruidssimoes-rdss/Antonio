import { readFileSync } from "node:fs"
import { join } from "node:path"

import { theme } from "./theme"
import { countUses, sources, tokenUses } from "./uses"

// The Elevation page's facts, read at build time: the shadow, scrim, blur
// and grain tokens from globals.css, the steps of the scale they are drawn
// in, the classes each level is made of (from card.tsx,
// dialog.tsx, tooltip.tsx, image-compare.tsx), the stock shadows still in
// the pieces, and use counts in src (Foundations left out).

const read = (path: string) => readFileSync(join(/*turbopackIgnore: true*/ process.cwd(), path), "utf8")
const ui = (name: string) => read(`src/components/ui/${name}.tsx`)

const hex = (n: number) => n.toString(16).padStart(2, "0")

type Ink = { r: number; g: number; b: number; alpha: number }

// Every rgb colour in a value (red, green, blue and an alpha in percent).
function inks(value: string): Ink[] {
  return [...value.matchAll(/rgb\((\d+) (\d+) (\d+) \/ ([\d.]+)%\)/g)].map((m) => ({
    r: Number(m[1]),
    g: Number(m[2]),
    b: Number(m[3]),
    alpha: Number(m[4]),
  }))
}

// A shadow value with its colours taken out, to compare Day with Night.
const shape = (value: string) => value.replace(/rgb\([^)]*\)/g, "ink")

// "0.5px" reads ".5px", as the frame writes it.
const short = (value: string) => value.replace(/(^|[\s(])0\.(\d)/g, "$1.$2")

function list(items: string[]) {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`
}

// The one-line describing a Night value: the Day value again, the same at
// other strengths, or the value itself.
function nightOf(day: string, night: string) {
  if (day === night) return { text: "the same", unchanged: true }
  if (shape(day) === shape(night)) return { text: `the same at ${list(inks(night).map(({ alpha }) => `${alpha}%`))}`, unchanged: false }
  return { text: short(night), unchanged: false }
}

// The grain: an svg noise tile; its filter, tile size and strength.
function grainOf(value: string) {
  const svg = decodeURIComponent(value)
  const noise = /type='fractalNoise'/.test(svg) ? "fractal noise" : "noise"
  const tile = svg.match(/width='(\d+)'/)?.[1]
  const opacity = Number(svg.match(/opacity='([\d.]+)'/)?.[1] ?? NaN)
  return `svg ${noise}, ${tile} tile, ${Math.round(opacity * 100)}%`
}

function has(source: string, ...classes: string[]) {
  return classes.every((name) => source.includes(name))
}

// Stock shadow utilities in the pieces, by piece.
const stockShadow = /(?<![\w-])shadow-(2xs|xs|sm|md|lg|xl|2xl)(?![\w-])/g

function elevationValues() {
  const { day, night, scale, size } = theme()
  const css = read("src/app/globals.css")
  const step = (ink: Ink) => scale.find(({ hex: value }) => value === `#${hex(ink.r)}${hex(ink.g)}${hex(ink.b)}`)?.step
  const stepOfHex = (value: string | undefined) => scale.find(({ hex: h }) => h === value?.toLowerCase())?.step

  const grain = css.match(/--grain:\s*([^;]+);/)?.[1] ?? ""
  const nightGrain = (css.split(/^\.dark \{/m)[1] ?? "").split("}")[0].match(/--grain:\s*([^;]+);/)?.[1] ?? grain
  const blur = `${size["blur-glass"]}px`
  const nightBlur = night["blur-glass"] ?? blur

  // The shadow inks: the steps the shadows are drawn in, Day and Night.
  const shadowInks = ["paper-shadow", "thumb-shadow"].flatMap((token) =>
    (["day", "night"] as const).flatMap((mode) =>
      inks((mode === "day" ? day : night)[token] ?? "").map((ink) => ({ token, mode, step: step(ink) }))
    )
  )
  const stepCount = new Map<string, number>()
  for (const { step: s } of shadowInks) stepCount.set(s ?? "none", (stepCount.get(s ?? "none") ?? 0) + 1)
  const inkSteps = [...stepCount.entries()].sort((a, b) => b[1] - a[1]).map(([s]) => s)
  const mainInk = inkSteps[0]
  const otherInks = shadowInks.filter(({ step: s }) => s !== mainInk)
  const exceptions = [...new Set(otherInks.map(({ token, mode, step: s }) => `${mode === "day" ? "Day" : "Night"} ${token === "paper-shadow" ? "paper" : "thumb"} shadow in ${s ?? "a colour off the scale"}`))]

  const rows = [
    {
      token: "--paper-shadow",
      day: short(day["paper-shadow"]),
      night: nightOf(day["paper-shadow"], night["paper-shadow"]),
      uses: countUses(/(?<![\w-])shadow-paper(?![\w-])|--paper-shadow\b/g),
    },
    {
      token: "--thumb-shadow",
      day: short(day["thumb-shadow"]),
      night: nightOf(day["thumb-shadow"], night["thumb-shadow"]),
      uses: countUses(/(?<![\w-])shadow-thumb(?![\w-])|--thumb-shadow\b/g),
    },
    { token: "--scrim", day: day.scrim, night: nightOf(day.scrim, night.scrim), uses: tokenUses("scrim") },
    // A blur reads its value in Night too, as the frame writes it.
    { token: "--blur-glass", day: blur, night: { text: nightBlur, unchanged: false }, uses: countUses(/--blur-glass\b/g) },
    { token: "--grain", day: grainOf(grain), night: nightOf(grain, nightGrain), uses: countUses(/--grain\b/g) },
  ]
  // Deeper in Night: every Night shadow ink stronger than Day's.
  const deeper = ["paper-shadow", "thumb-shadow"].every((token) => {
    const d = inks(day[token] ?? "")
    const n = inks(night[token] ?? "")
    return d.length === n.length && n.every((ink, i) => ink.alpha > d[i].alpha)
  })
  const nightPage = stepOfHex(night.background)
  const nightPaper = stepOfHex(night.popover)
  const pageIndex = scale.findIndex(({ step: s }) => s === nightPage)
  const paperIndex = scale.findIndex(({ step: s }) => s === nightPaper)
  const surfaceLighter = paperIndex >= 0 && pageIndex >= 0 && pageIndex - paperIndex === 1

  // The pieces.
  const card = ui("card")
  const tooltip = ui("tooltip")
  const compare = ui("image-compare")
  const dialog = ui("dialog")
  const sheet = ui("sheet")
  const switchPiece = ui("switch")
  const tooltipFill = tooltip.match(/bg-tooltip\/(\d+)/)?.[1]
  const tooltipBorder = tooltip.match(/border-tooltip-border\/(\d+)/)?.[1]
  const compareLabel = compare.match(/const label = "([^"]+)"/)?.[1] ?? ""

  // Stock shadows in the pieces, and which carry no colour (so are black).
  const stock = new Map<string, string[]>()
  const blackStock: string[] = []
  for (const { path, text } of sources()) {
    if (!path.startsWith("src/components/ui/")) continue
    const piece = path.slice("src/components/ui/".length).replace(/\.tsx?$/, "")
    for (const line of text.split("\n")) {
      for (const match of line.matchAll(stockShadow)) {
        stock.set(piece, [...(stock.get(piece) ?? []), match[0]])
        if (!/shadow-antonio-\d+/.test(line)) blackStock.push(piece)
      }
    }
  }

  // The overlays: pieces whose backdrop is bg-scrim.
  const overlayFiles = sources()
    .filter(({ path, text }) => path.startsWith("src/components/ui/") && /(?<![\w-])bg-scrim(?![\w-])/.test(text))
    .map(({ path }) => path.slice("src/components/ui/".length).replace(/\.tsx?$/, ""))

  // Thumb shadows on pieces, and whether the Switch thumb has a shadow.
  const thumbPieces = sources()
    .filter(({ path, text }) => path.startsWith("src/components/ui/") && /(?<![\w-])shadow-thumb(?![\w-])/.test(text))
    .map(({ path }) => path.slice("src/components/ui/".length).replace(/\.tsx?$/, ""))
  const switchThumbShadow = /(?<![\w-])shadow-(?!none)/.test(switchPiece)

  return {
    rows,
    blur: size["blur-glass"],
    inkSteps,
    mainInk,
    exceptions,
    deeper,
    surfaceLighter,
    nightBackground: night.background,
    scrimSame: day.scrim === night.scrim,
    scrimAlpha: inks(day.scrim)[0]?.alpha,
    levels: {
      flat: { classes: "bg-card ring-1 ring-foreground/10", shadow: /(?<![\w-])shadow-/.test(card), uses: countUses(/(?<![\w-])ring-foreground\/10(?![\w-])/g) },
      paper: { classes: "bg-popover border-popover-border shadow-paper", uses: countUses(/(?<![\w-])shadow-paper(?![\w-])/g) },
      overlay: { classes: "bg-popover ring-1 over bg-scrim", uses: countUses(/(?<![\w-])bg-scrim(?![\w-])/g) },
    },
    overlayFiles,
    glass: {
      tooltipClasses: `bg-tooltip/${tooltipFill} bg-(image:--grain) backdrop-blur-(--blur-glass)`,
      tooltipFill,
      tooltipBorder,
      beakMixed: /color-mix\(in_oklab,var\(--tooltip\)/.test(tooltip),
      compareClasses: compareLabel.split(" ").filter((name) => /^bg-|^backdrop-/.test(name)).join(" "),
      compareThumb: /(?<![\w-])shadow-thumb(?![\w-])/.test(compare),
    },
    notes: {
      stock,
      blackStock: [...new Set(blackStock)],
      dialogRingNoShadow: has(dialog, "ring-1") && !/(?<![\w-])shadow-(?!none)/.test(dialog),
      sheetHasStock: (sheet.match(stockShadow)?.length ?? 0) > 0,
      thumbPieces,
      switchThumbShadow,
    },
  }
}

export { elevationValues }
