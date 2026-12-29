// Holds the shared rule numbers (packages/cli/bin/rules.mjs), which the
// check command reads, against the theme: every type step, rhythm distance
// and spacing step there is the one globals.css sets.
// Run by lint; exits 1 with one line per problem.
import { readFileSync } from "node:fs"

import { rhythm, sitePage, spacingPx, spacingSteps, typeSpecial, typeSteps } from "../packages/cli/bin/rules.mjs"

const problems = []

const css = readFileSync("src/app/globals.css", "utf8")
const siteStart = css.indexOf('[data-register="site"] {')
const base = css.slice(0, siteStart)
const site = css.slice(siteStart, css.indexOf("}", siteStart))
const wide = css.slice(css.indexOf('[data-register="site"] {', siteStart + 1))
const px = (text, name) => {
  const value = text.match(new RegExp(`--${name}: ([\\d.]+)(px|rem)?;`))
  return value ? Number(value[1]) * (value[2] === "rem" ? 16 : 1) : undefined
}
const step = (text, name) => {
  const size = px(text, `text-${name}`)
  const line = px(text, `text-${name}--line-height`)
  // A line height written as a ratio is that many times the size.
  return [size, line !== undefined && line < 4 ? line * size : line]
}
const same = (a, b) => a[0] === b[0] && a[1] === b[1]
for (const [name, want] of Object.entries({ ...typeSteps.app, ...typeSpecial })) {
  const got = step(base, name)
  if (!same(got, want)) problems.push(`rules.mjs: the ${name} step is ${want.join(" on ")}, the theme sets ${got.join(" on ")}`)
}
for (const [name, want] of Object.entries(typeSteps.site)) {
  const got = name === "display" ? step(wide, name) : name === "display-phone" ? step(site, "display") : step(site, name)
  // A step the site register leaves alone is the app's.
  const kept = got[0] === undefined ? step(base, name) : got
  if (!same(kept, want)) problems.push(`rules.mjs: a site's ${name} step is ${want.join(" on ")}, the theme sets ${kept.join(" on ")}`)
}
// Reading and focused: the first block of each is its own values, and
// reading's display at a desktop is in the media rule after it.
const blockOf = (register, from = 0) => {
  const start = css.indexOf(`\n[data-register="${register}"] {`, from)
  return css.slice(start, css.indexOf("}", start))
}
const reading = blockOf("reading")
const readingWide = css.slice(css.indexOf('\n  [data-register="reading"] {'))
const focused = blockOf("focused")
for (const [register, text] of [["reading", reading], ["focused", focused]])
  for (const [name, want] of Object.entries(typeSteps[register])) {
    const got = register === "reading" && name === "display" ? step(readingWide, name) : step(text, name === "display-phone" ? "display" : name)
    const kept = got[0] === undefined ? step(base, name) : got
    if (!same(kept, want)) problems.push(`rules.mjs: ${register}'s ${name} step is ${want.join(" on ")}, the theme sets ${kept.join(" on ")}`)
  }
for (const [register, text] of [["app", base], ["site", site], ["reading", reading], ["focused", focused]])
  for (const [name, want] of Object.entries(rhythm[register])) {
    const got = px(text, `space-${name}`)
    if (got !== want) problems.push(`rules.mjs: ${register} rhythm ${name} is ${want}, the theme sets ${got}`)
  }
if (rhythm.site.section !== sitePage.section) problems.push("rules.mjs: a site's section distance is not its section rhythm")
// Tailwind's spacing step is 4px: each class step is its pixels over four.
const stepPx = spacingSteps.map((name) => (name === "px" ? 1 : Number(name) * 4))
if (stepPx.join() !== spacingPx.slice(0, stepPx.length).join()) problems.push("rules.mjs: the spacing steps and their pixels do not line up")

if (problems.length) {
  console.error(`check-numbers: ${problems.length} problem${problems.length === 1 ? "" : "s"}`)
  for (const problem of problems) console.error(`  ${problem}`)
  process.exit(1)
}
console.log("check-numbers: the rule numbers match the theme")
