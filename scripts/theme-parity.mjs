// Holds the theme generator to the theme. With no inputs,
// packages/cli/bin/theme.mjs has to return globals.css's Day and Night colour
// tokens value for value, and the grey scale with them. A token in one and
// not the other fails too, so a new colour cannot skip the generator.
// Run: node scripts/theme-parity.mjs
import { readFileSync } from "node:fs"
import { join } from "node:path"

import { generateTheme, leftAlone, parseColour, scale } from "../packages/cli/bin/theme.mjs"

const root = join(import.meta.dirname, "..")
const css = readFileSync(join(root, "src/app/globals.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "")
const block = (prelude) => {
  const start = css.indexOf(`${prelude} {`)
  if (start === -1) throw new Error(`globals.css has no "${prelude}" block`)
  const body = css.slice(css.indexOf("{", start) + 1, css.indexOf("}", start))
  return Object.fromEntries([...body.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]))
}
const greys = Object.fromEntries(Object.entries(block(":root")).filter(([name]) => name.startsWith("antonio-")))
const written = { day: block(":root,\n.light"), night: block(".dark") }
// In the two theme blocks but not colours.
const notColours = new Set(["radius", ...leftAlone])

const theme = generateTheme()
const problems = []
const same = (a, b, lookupA, lookupB) => {
  if (a.replace(/\s+/g, " ") === b.replace(/\s+/g, " ")) return true
  const [x, y] = [parseColour(a, lookupA), parseColour(b, lookupB)]
  return Boolean(x && y && x.r === y.r && x.g === y.g && x.b === y.b && Math.round(x.a * 100) === Math.round(y.a * 100))
}
let count = 0
for (const [name, value] of Object.entries(greys)) {
  count++
  if (scale[name] !== value) problems.push(`--${name}: the theme has ${value}, the generator ${scale[name] ?? "nothing"}`)
}
for (const name of Object.keys(scale)) if (!(name in greys)) problems.push(`--${name}: in the generator, not in the theme`)
for (const side of ["day", "night"]) {
  const lookup = (from) => (name) => from[name.slice(2)] ?? greys[name.slice(2)]
  for (const [name, value] of Object.entries(written[side])) {
    if (notColours.has(name)) continue
    count++
    const made = theme[side][name]
    if (made === undefined) problems.push(`${side} --${name}: in the theme, not in the generator`)
    else if (!same(value, made, lookup(written[side]), lookup(theme[side]))) problems.push(`${side} --${name}: the theme has ${value}, the generator ${made}`)
  }
  for (const name of Object.keys(theme[side])) if (!(name in written[side])) problems.push(`${side} --${name}: in the generator, not in the theme`)
}
const failed = theme.checks.filter((check) => !check.ok)
for (const check of failed) problems.push(`${check.side} ${check.name}: ${check.ratio}, under ${check.min}`)

if (problems.length) {
  console.error(`The theme and its generator differ in ${problems.length} place${problems.length === 1 ? "" : "s"}:\n${problems.map((p) => `  ${p}`).join("\n")}`)
  process.exit(1)
}
console.log(`Theme parity: ${count} colour tokens, Day, Night and the grey scale, match the generator. ${theme.checks.length} contrast checks pass.`)
