// Holds the packs to being whole apps and sites. src/catalogue/wholes.json
// lists each kind of thing someone makes with António and the screens it
// needs; this fails when:
//   a screen names a block or a state that does not exist
//   a kind's pack does not exist
//   a kind leaves out a screen every app or site needs (home, a list, a
//     record, the main task, create, settings, sign in, empty, error,
//     loading, not found; for a site: home, a second page, sent, legal, not
//     found) without saying why under "skip"
//   a kind marked "whole" still owes a screen
// It prints how far each kind is. Run: node scripts/check-whole.mjs
import { readFileSync } from "node:fs"
import { join } from "node:path"

const root = join(import.meta.dirname, "..")
const read = (path) => readFileSync(join(root, path), "utf8")
const { roles, kinds } = JSON.parse(read("src/catalogue/wholes.json"))

// Every block and its states, from the blocks list.
const blocks = new Map()
for (const part of read("src/app/blocks/blocks.tsx").split(/\n  \{\n    slug: "/).slice(1)) {
  const states = part.match(/\n    states: \[([\s\S]*?)\n    \]/)
  blocks.set(part.slice(0, part.indexOf('"')), states ? [...states[1].matchAll(/value: "([^"]+)"/g)].map((m) => m[1]) : [])
}
const packs = new Set(read("src/catalogue/cards.ts").match(/const packs = \[([^\]]+)\]/)[1].match(/[a-z]+/g))

const problems = []
const lines = []
const slugs = new Set()
for (const kind of kinds) {
  const say = (text) => problems.push(`${kind.name}: ${text}`)
  if (slugs.has(kind.slug)) say(`the slug ${kind.slug} is used twice`)
  slugs.add(kind.slug)
  if (!packs.has(kind.pack)) say(`there is no pack "${kind.pack}"`)
  if (!roles[kind.group]) say(`there is no group "${kind.group}"`)
  for (const where of [{ name: "the cover", ...kind.cover }, ...kind.screens]) {
    if (!where.block) continue
    if (!blocks.has(where.block)) say(`${where.name} names the block "${where.block}", which does not exist`)
    else if (where.state && !blocks.get(where.block).includes(where.state)) say(`${where.name} names the state "${where.state}", which ${where.block} does not have`)
  }
  const covered = new Set(kind.screens.flatMap((screen) => screen.roles))
  for (const role of roles[kind.group] ?? []) {
    if (!covered.has(role) && !kind.skip?.[role]) say(`no screen for "${role}", and no reason under skip`)
    if (covered.has(role) && kind.skip?.[role]) say(`"${role}" has a screen and a skip: keep one`)
  }
  for (const role of covered) if (!(roles[kind.group] ?? []).includes(role)) say(`"${role}" is not a role of a ${kind.group}`)
  const owed = kind.screens.filter((screen) => !screen.block)
  if (kind.whole && owed.length) say(`marked whole, but owes ${owed.map((screen) => screen.name).join(", ")}`)
  if (!kind.whole && !owed.length) say("owes nothing: mark it whole")
  lines.push(`  ${kind.name.padEnd(15)} ${String(kind.screens.length - owed.length).padStart(2)} of ${String(kind.screens.length).padEnd(2)} ${kind.whole ? "whole" : `owes ${owed.map((screen) => screen.name).join(", ")}`}`)
}

if (problems.length) {
  console.error(`check-whole: ${problems.length} problem${problems.length === 1 ? "" : "s"}\n${problems.map((p) => `  ${p}`).join("\n")}`)
  process.exit(1)
}
console.log(`check-whole: ${kinds.length} kinds, ${kinds.filter((kind) => kind.whole).length} whole\n${lines.join("\n")}`)
