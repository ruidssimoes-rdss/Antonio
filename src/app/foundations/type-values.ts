import { readFileSync } from "node:fs"
import { join } from "node:path"

import { theme } from "./theme"
import { countUses, sources } from "./uses"

// The Type page's facts, read at build time: the faces and their subsets
// from layout.tsx, each style's size and line height from globals.css (or
// Tailwind's default theme for the stock steps), weights from Tailwind's
// weight table, and uses counted from the class strings in src.

type Style = {
  key: string
  name: string
  // The utility that sets the size, and the classes that make the style.
  size: string
  className: string
  job: string
}

const styles: Style[] = [
  { key: "small", name: "Small", size: "text-xs", className: "text-xs", job: "Hints, captions, table meta" },
  { key: "small-medium", name: "Small medium", size: "text-xs", className: "text-xs font-medium", job: "Badges, small buttons" },
  { key: "body", name: "Body", size: "text-sm", className: "text-sm", job: "Everything you read in the app" },
  { key: "reading", name: "Reading", size: "text-reading", className: "text-reading", job: "Text of two lines or more" },
  { key: "book", name: "Book", size: "text-book", className: "text-[length:var(--text-book)] leading-(--text-book--line-height)", job: "Lessons and long reads" },
  { key: "book-lead", name: "Book lead", size: "text-book-lead", className: "text-[length:var(--text-book-lead)] leading-(--text-book-lead--line-height)", job: "The line under a lesson's title" },
  { key: "book-section", name: "Book section", size: "text-book-section", className: "text-[length:var(--text-book-section)] leading-(--text-book-section--line-height) tracking-(--text-book-section--letter-spacing) font-medium", job: "Section titles in a read" },
  { key: "book-title", name: "Book title", size: "text-book-title", className: "text-[length:var(--text-book-title)] leading-(--text-book-title--line-height) tracking-(--text-book-title--letter-spacing) font-medium", job: "A lesson's or a chapter's title" },
  { key: "medium", name: "Medium", size: "text-sm", className: "text-sm font-medium", job: "Labels, buttons, card titles" },
  { key: "lead", name: "Lead", size: "text-lead", className: "text-[length:var(--text-lead)] leading-(--text-lead--line-height) tracking-(--text-lead--letter-spacing)", job: "The line under a headline" },
  { key: "section", name: "Section head", size: "text-section", className: "text-[length:var(--text-section)] leading-(--text-section--line-height) tracking-(--text-section--letter-spacing) font-medium", job: "A section's head inside a page" },
  { key: "page-title", name: "Page title", size: "text-page-title", className: "text-[length:var(--text-page-title)] leading-(--text-page-title--line-height) tracking-(--text-page-title--letter-spacing) font-medium", job: "The visible start of an app page" },
  { key: "title", name: "Title", size: "text-lead", className: "text-[length:var(--text-lead)] leading-(--text-lead--line-height) tracking-(--text-lead--letter-spacing) font-medium", job: "A name at the top of a panel" },
  { key: "figure", name: "Figure", size: "text-figure", className: "text-[length:var(--text-figure)] leading-(--text-figure--line-height) tracking-(--text-figure--letter-spacing) weight-display tabular-nums", job: "Stat cards, totals" },
  { key: "heading", name: "Heading", size: "text-heading", className: "text-[length:var(--text-heading)] leading-(--text-heading--line-height) tracking-(--text-heading--letter-spacing) font-medium", job: "A title under an eyebrow" },
  { key: "display", name: "Display", size: "text-display", className: "text-[length:var(--text-display)] leading-(--text-display--line-height) tracking-(--text-display--letter-spacing) weight-display", job: "The one headline on a page" },
  { key: "display-lg", name: "Display large", size: "text-display-lg", className: "text-display-lg weight-display", job: "Foundations specimens" },
]

// Fixed paths, so the build traces only these files.
const readTailwind = () => readFileSync(join(process.cwd(), "node_modules/tailwindcss/theme.css"), "utf8")
const readLayout = () => readFileSync(join(process.cwd(), "src/app/layout.tsx"), "utf8")
const readGlobals = () => readFileSync(join(process.cwd(), "src/app/globals.css"), "utf8")

function variables(source: string) {
  const values: Record<string, string> = {}
  for (const match of source.matchAll(/--([\w-]+):\s*([^;]+);/g)) values[match[1]] ??= match[2].trim()
  return values
}

let tailwindCache: Record<string, string> | undefined
const tailwind = () => (tailwindCache ??= variables(readTailwind()))

// A length in px: px, rem, or (for a line height) a ratio of the size,
// written plain or as calc(a / b).
function lengthOf(value: string | undefined, size = 0) {
  if (value === undefined) return NaN
  if (value.endsWith("px")) return parseFloat(value)
  if (value.endsWith("rem")) return parseFloat(value) * 16
  const ratio = value.match(/^calc\(\s*([\d.]+)\s*\/\s*([\d.]+)\s*\)$/)
  if (ratio) return (Number(ratio[1]) / Number(ratio[2])) * size
  const plain = Number(value)
  return Number.isNaN(plain) ? NaN : plain * size
}

// A size step's px and line height: the theme's own steps from globals.css
// first, the stock ones from Tailwind.
function stepOf(name: string) {
  const table = name in theme().type ? theme().type : tailwind()
  const size = lengthOf(table[name])
  return { size, line: lengthOf(table[`${name}--line-height`], size) }
}

function weightOf(className: string) {
  const weight = className.split(" ").find((name) => name.startsWith("font-"))?.slice("font-".length) ?? "normal"
  return Number(tailwind()[`font-weight-${weight}`])
}

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

// Uses: class strings (the quoted strings in src, foundations left out) that
// carry the style's size, as the utility (variants allowed, md:text-sm) or
// spelled out as var(--text-...). A style with font-medium counts only the
// strings that also carry font-medium; a regular one only those without.
function styleUses(style: Style) {
  const sizeToken = new RegExp(
    `(?:^|:)(?:${escape(style.size)}|text-\\[length:var\\(--${escape(style.size)}\\)\\])$`
  )
  const medium = style.className.includes("font-medium")
  const split = style.size === "text-xs" || style.size === "text-sm"
  let count = 0
  for (const { text } of sources()) {
    for (const literal of text.match(/"[^"\n]*"|'[^'\n]*'|`[^`]*`/g) ?? []) {
      const tokens = literal.slice(1, -1).split(/\s+/)
      const sized = tokens.filter((token) => sizeToken.test(token)).length
      if (sized === 0) continue
      if (split && tokens.some((token) => /(?:^|:)font-medium$/.test(token)) !== medium) continue
      count += sized
    }
  }
  return count
}

function styleRows() {
  return styles.map((style) => {
    const { size, line } = stepOf(style.size)
    return { ...style, px: size, line, weight: weightOf(style.className), uses: styleUses(style) }
  })
}

// The faces layout.tsx loads through next/font: their names, subsets and
// the theme token that points to each (--font-mono: var(--font-geist-mono)).
function faces() {
  const layout = readLayout()
  const inline = variables(readGlobals().split("@theme inline {")[1] ?? "")
  return [...layout.matchAll(/=\s*(\w+)\(\{([^}]*)\}\)/g)].map((match) => {
    const variable = match[2].match(/variable:\s*"([^"]+)"/)?.[1] ?? ""
    const token = Object.keys(inline).find((name) => name.startsWith("font-") && inline[name] === `var(${variable})`)
    return {
      name: match[1].replace(/_/g, " "),
      token: token ? `--${token}` : variable,
      subsets: [...(match[2].match(/subsets:\s*\[([^\]]*)\]/)?.[1] ?? "").matchAll(/"([^"]+)"/g)].map((item) => item[1]),
    }
  })
}

const subsetNames: Record<string, string> = { latin: "Latin", "latin-ext": "Latin extended" }

// The weights in use: 400, the body's, and every weight utility that
// appears in src.
function weights() {
  const used = Object.keys(tailwind())
    .filter((name) => name.startsWith("font-weight-"))
    .filter((name) => countUses(new RegExp(`(?<![\\w-])font-${name.slice("font-weight-".length)}(?![\\w-])`, "g")) > 0)
    .map((name) => Number(tailwind()[name]))
  return [...new Set([400, ...used])].sort((a, b) => a - b)
}

const classUses = (name: string) => countUses(new RegExp(`(?<![\\w-])${escape(name)}(?![\\w-])`, "g"))

export { classUses, faces, styleRows, subsetNames, weights }
export type { Style }
