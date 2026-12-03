import { readFileSync } from "node:fs"
import { join } from "node:path"

import { theme } from "./theme"
import { countUses, sources } from "./uses"

// The Corners page's facts, read at build time: every radius token and the
// one source from globals.css, the rounded-full value from Tailwind, the
// menu's and the card's padding from their pieces, and the uses in src.

// Fixed paths, so the build traces only these files.
const globals = () => readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8")

// The one source: --radius: 0.375rem.
function radiusSource() {
  return globals().match(/--radius:\s*([^;]+);/)?.[1].trim() ?? ""
}

// Each radius token as globals.css writes it (var(--radius), 4px, ...).
function radiusRaw() {
  return Object.fromEntries([...globals().matchAll(/--(radius-[\w]+):\s*([^;]+);/g)].map((match) => [match[1], match[2].trim()]))
}

// What rounded-full sets, from Tailwind's own utilities.
function fullValue() {
  const lib = readFileSync(join(process.cwd(), "node_modules/tailwindcss/dist/lib.js"), "utf8")
  return lib.match(/full:\w+\.map\(\w+=>\w+\(\w+,"([^"]+)"\)\)/)?.[1] ?? ""
}

// A rounded class that names the step (rounded-md, md:rounded-t-md,
// rounded-r-lg!) or reads its token inside (rounded-[min(var(--radius-md),
// 10px)], rounded-(--radius-md)).
function radiusPattern(name: string) {
  return new RegExp(
    `(?<![\\w-])rounded(?:-[trblse]{1,2})?-(?:${name}(?![\\w-])|\\[[^\\]\\s]*--radius-${name}(?![\\w-])[^\\]\\s]*\\]|\\(--radius-${name}\\))`,
    "g"
  )
}

const radiusUses = (name: string, dirs?: string[]) => countUses(radiusPattern(name), dirs)

// The files a step is used in.
function radiusFiles(name: string) {
  const pattern = radiusPattern(name)
  return sources()
    .filter(({ text }) => text.match(pattern))
    .map(({ path }) => path)
}

// The table's rows, in the frame's order: what each step is for.
const rows: { name: string; where: string; note?: string }[] = [
  { name: "xs", where: "Chart bars, input group addons, link focus" },
  { name: "sm", where: "Marks: Checkbox, Kbd, Switch knob, tooltip" },
  { name: "thumb", where: "Slider and Image Compare thumbs" },
  { name: "md", where: "Rows, menu items, tabs, chips, sidebar items" },
  { name: "lg", where: "Button, Input, Button Group, Toggle Group", note: "Reads --radius, the same as md" },
  { name: "panel", where: "The site shell's panel", note: "Reads --radius" },
  { name: "xl", where: "Card, Dialog, menus, Command, Lightbox" },
  { name: "2xl", where: "Library miniatures only" },
  { name: "3xl", where: "Nothing" },
  { name: "4xl", where: "Nothing" },
]

function radiusRows() {
  const { radius } = theme()
  const tokens = rows.map(({ name, where, note }) => {
    const uses = radiusUses(name)
    const inPieces = radiusUses(name, ["src/components/ui"])
    return {
      name,
      token: `--radius-${name}`,
      px: String(radius[`radius-${name}`]),
      where,
      note: uses === 0 ? "Unused" : (note ?? (inPieces === 0 ? "Not in components/ui" : "")),
      unused: uses === 0,
      uses,
    }
  })
  const full = fullValue()
  return [
    ...tokens,
    {
      name: "full",
      token: "rounded-full",
      px: full.includes("infinity") ? "infinite" : full,
      where: "Avatar, Radio, Slider track, dots",
      note: "",
      unused: false,
      uses: radiusUses("full"),
    },
  ]
}

// The distinct px values of the steps in use (full aside), for the
// Foundations card: how many, and the smallest and largest.
function radiusInUse() {
  const px = radiusRows()
    .filter((row) => !row.unused && row.name !== "full")
    .map((row) => Number(row.px))
  const steps = [...new Set(px)].filter(Number.isFinite).sort((a, b) => a - b)
  return { count: steps.length, min: steps[0], max: steps.at(-1) }
}

// Every radius token in the theme, and the ones that read --radius.
function radiusFacts() {
  const raw = radiusRaw()
  const names = Object.keys(raw)
  const readsRadius = names.filter((name) => raw[name] === "var(--radius)").map((name) => name.slice("radius-".length))
  const follows = names.filter((name) => raw[name].includes("var(--radius)")).map((name) => name.slice("radius-".length))
  return { count: names.length, readsRadius, follows, source: radiusSource() }
}

// The clamps on small controls: rounded-[min(var(--radius-md),10px)] and
// the 12px one, how many places, and what they resolve to.
function radiusClamps() {
  const { radius } = theme()
  const pattern = /rounded-\[min\(var\(--radius-md\),(\d+)px\)\]/g
  const caps = new Set<number>()
  let places = 0
  for (const { text } of sources()) {
    for (const match of text.matchAll(pattern)) {
      caps.add(Number(match[1]))
      places += 1
    }
  }
  const sorted = [...caps].sort((a, b) => a - b)
  const resolved = [...new Set(sorted.map((cap) => Math.min(cap, radius["radius-md"])))]
  return { caps: sorted, places, resolved }
}

// Where 2xl appears.
function twoXlPlaces() {
  return radiusFiles("2xl")
}

// The menu's padding (Menu B's paper, p-1.5) and the card's (its
// --card-spacing), read from their pieces.
function piecePadding() {
  const menu = readFileSync(join(process.cwd(), "src/components/ui/dropdown-menu.tsx"), "utf8")
  const card = readFileSync(join(process.cwd(), "src/components/ui/card.tsx"), "utf8")
  const menuClass = menu.match(/const menuPaper =\s*"[^"]*?\b(p-[\d.]+)\b/)?.[1] ?? ""
  const cardStep = card.match(/\[--card-spacing:--spacing\(([\d.]+)\)\]/)?.[1] ?? ""
  return {
    menuClass,
    menu: Number(menuClass.slice(2)) * 4,
    cardClass: `p-${cardStep}`,
    card: Number(cardStep) * 4,
  }
}

// A real 6, 2 and 4 nest (Batch 38): Menubar, its
// bar's corner and padding and its trigger's corner, read from
// menubar.tsx. A step's px comes from the theme, padding from the class.
function menubarNesting() {
  const { radius } = theme()
  const menubar = readFileSync(join(process.cwd(), "src/components/ui/menubar.tsx"), "utf8")
  const bar = menubar.match(/data-slot="menubar"[\s\S]*?"([^"]*\brounded-(\w+)\b[^"]*\b(p-[\d.]+)\b[^"]*)"/)
  const trigger = menubar.match(/data-slot="menubar-trigger"[\s\S]*?"[^"]*\brounded-(\w+)\b/)
  const barStep = bar?.[2] ?? ""
  const padClass = bar?.[3] ?? ""
  const triggerStep = trigger?.[1] ?? ""
  return {
    barClass: `rounded-${barStep}`,
    padClass,
    triggerClass: `rounded-${triggerStep}`,
    outer: radius[`radius-${barStep}`],
    pad: Number(padClass.slice(2)) * 4,
    inner: radius[`radius-${triggerStep}`],
  }
}

export { menubarNesting, piecePadding, radiusClamps, radiusFacts, radiusInUse, radiusRows, twoXlPlaces }
