// Builds António's catalogue: reads the cards (src/catalogue/cards.ts), each
// section's own list (names, lines, code and demos), the registry (what
// each piece and block is made of) and the usage files (which real screens
// use what), checks all of it, and writes src/catalogue/catalogue.json. The
// sidebar, Search, the Catalogue page, the pack pages, /llms.txt, the
// redirects, the registry's packs, the skill and the installer all read
// that one file, so they cannot drift apart.
//
// It stops the build on a broken card: a missing field, a duplicate slug, a
// list entry with no card (or a card with no entry), an alias that does not
// resolve or clashes, an edge to an item that does not exist, a stable item
// no screen uses, a core piece built from parts that are not core, a live
// item built from an archived one. Cards added after the baseline release
// must also have a preview, an example, accessibility notes and stay under
// the size budget; older cards that miss those are listed as debt.
//
// Run with --check to only check (lint), without writing.
import { readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs"
import { gzipSync } from "node:zlib"
import { join } from "node:path"
import ts from "typescript"
import { z } from "zod"

import { pageOf } from "../src/catalogue/item-files.ts"

const root = join(import.meta.dirname, "..")
const read = (path) => readFileSync(join(root, path), "utf8")
const checkOnly = process.argv.includes("--check")

const { cards, jobs, packs, packInfo, kinds, statuses } = await import(join(root, "src/catalogue/cards.ts"))
const { intents } = await import(join(root, "src/catalogue/intents.ts"))
const { alike } = await import(join(root, "src/catalogue/alike.ts"))
const { combinations } = await import(join(root, "src/catalogue/combinations.ts"))
const { resolve, words } = await import(join(root, "packages/cli/bin/resolve.mjs"))
const { moodsMarkdown } = await import(join(root, "src/app/patterns/moods.ts"))
const { tasteMarkdown, tasteRules } = await import(join(root, "src/app/patterns/taste.ts"))

// Cards before this release were filed in one go; the stricter checks
// (preview, example, a11y, size) apply to every card after it.
const baseline = "3.10.0"
// A piece's source, gzipped, past which it is flagged.
const sizeBudget = 9000

const errors = []
const fail = (message) => errors.push(message)

// --- The sections' own lists, read from source --------------------------

function entriesOf(path, list) {
  const source = ts.createSourceFile(path, read(path), ts.ScriptTarget.Latest, true)
  const out = []
  const visit = (node) => {
    if (ts.isVariableDeclaration(node) && node.name.getText() === list && node.initializer && ts.isArrayLiteralExpression(node.initializer)) {
      for (const element of node.initializer.elements) {
        if (!ts.isObjectLiteralExpression(element)) continue
        const entry = {}
        for (const prop of element.properties) {
          if (!ts.isPropertyAssignment(prop)) continue
          const key = prop.name.getText()
          const value = prop.initializer
          if (ts.isStringLiteralLike(value)) entry[key] = value.text
          else if (key === "stage" && ts.isObjectLiteralExpression(value)) {
            const fields = Object.fromEntries(
              value.properties.filter(ts.isPropertyAssignment).map((p) => [p.name.getText(), ts.isStringLiteralLike(p.initializer) ? p.initializer.text : p.initializer.getText()])
            )
            entry.stage = fields
          } else entry[key] = true
        }
        out.push(entry)
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
  if (out.length === 0) throw new Error(`catalogue: nothing found in ${list} (${path})`)
  return out
}

const lists = {
  piece: entriesOf("src/app/library/pieces.tsx", "pieces").map((e) => ({ ...e, line: e.description, path: `library/${e.slug}` })),
  block: entriesOf("src/app/blocks/blocks.tsx", "blocks").map((e) => ({ ...e, line: e.description, path: `blocks/${e.slug}` })),
  pattern: entriesOf("src/app/patterns/patterns.ts", "patterns").map((e) => ({ ...e, line: e.caption, path: `patterns/${e.slug}` })),
  foundation: entriesOf("src/app/foundations/foundations.tsx", "foundations").map((e) => ({ ...e, line: e.why, path: `foundations/${e.slug}` })),
  motion: entriesOf("src/app/motion/motion.tsx", "behaviours").map((e) => ({ ...e, line: e.why, path: `motion/${e.slug}` })),
}

// The rules, by the anchor their title gives them on the Rules page.
const anchor = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
lists.rule = [...read("src/app/patterns/patterns.ts").matchAll(/number: (\d+),\n\s+title: "([^"]+)",\n\s+rule: "((?:[^"\\]|\\.)*)"/g)].map(([, number, title, rule]) => ({
  slug: anchor(title),
  name: `${number}. ${title}`,
  number: Number(number),
  line: rule.replace(/\\"/g, '"').split(". ")[0] + ".",
  path: `patterns/rules#${anchor(title)}`,
}))

// --- Card shape -----------------------------------------------------------

const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
const card = z
  .object({
    kind: z.enum(kinds),
    slug,
    status: z.enum(statuses),
    job: z.enum(jobs).optional(),
    tags: z.array(z.enum(jobs)).optional(),
    pack: z.enum(packs).optional(),
    layer: z.enum(["core", "composed"]).optional(),
    aliases: z.array(z.string().regex(/^[a-z]+\/[a-z0-9-]+$/)).optional(),
    supersededBy: slug.optional(),
    redirectTo: z.string().regex(/^[a-z]+\/[a-z0-9-]+$/).optional(),
    alternativeTo: z.array(slug).optional(),
    pairsWith: z.array(slug).optional(),
    synonyms: z.array(z.string().min(2)).optional(),
    line: z.string().min(10).optional(),
    short: z.string().min(4).max(28).regex(/[^.]$/).optional(),
    a11y: z.string().min(10).optional(),
    since: z.string().regex(/^\d+\.\d+\.\d+$/).optional(),
  })
  .strict()
  .superRefine((value, ctx) => {
    const built = value.kind === "piece" || value.kind === "block"
    const live = value.status === "experimental" || value.status === "stable"
    if (built && live && !value.short) ctx.addIssue({ code: "custom", message: "needs short, its few words for the Catalogue list" })
    if (!built && value.short) ctx.addIssue({ code: "custom", message: "short is for pieces and blocks only" })
    if (built) for (const field of ["job", "pack", "layer"]) if (!value[field]) ctx.addIssue({ code: "custom", message: `needs ${field}` })
    if (!built) for (const field of ["job", "tags", "pack", "layer"]) if (value[field]) ctx.addIssue({ code: "custom", message: `${field} is for pieces and blocks only` })
    if (value.status === "archived" && !value.supersededBy) ctx.addIssue({ code: "custom", message: "archived needs supersededBy" })
    if (value.status === "internal" && !value.redirectTo) ctx.addIssue({ code: "custom", message: "internal needs redirectTo" })
    if (value.supersededBy && value.status !== "archived") ctx.addIssue({ code: "custom", message: "supersededBy is for archived cards" })
    if (value.tags?.includes(value.job)) ctx.addIssue({ code: "custom", message: "tags repeat the primary job" })
  })

const key = (kind, slug) => `${kind}/${slug}`
const byKey = new Map()
for (const entry of cards) {
  const parsed = card.safeParse(entry)
  const name = key(entry.kind, entry.slug)
  if (!parsed.success) {
    fail(`${name}: ${parsed.error.issues.map((issue) => `${issue.path.join(".") || "card"} ${issue.message}`).join("; ")}`)
    continue
  }
  if (byKey.has(name)) fail(`${name}: two cards`)
  byKey.set(name, parsed.data)
}

// --- Cards against the lists ----------------------------------------------

const live = (c) => c.status === "experimental" || c.status === "stable"
for (const kind of kinds) {
  const listed = new Set(lists[kind].map((e) => e.slug))
  for (const entry of lists[kind]) if (!byKey.has(key(kind, entry.slug))) fail(`${key(kind, entry.slug)}: on the site with no card. Add one to src/catalogue/cards.ts (status "experimental").`)
  for (const c of byKey.values()) {
    if (c.kind !== kind) continue
    if (live(c) && !listed.has(c.slug)) fail(`${key(kind, c.slug)}: card says ${c.status}, but its section has no entry`)
    if (!live(c) && listed.has(c.slug)) fail(`${key(kind, c.slug)}: card says ${c.status}, but it is still listed on the site`)
  }
}

// --- What each piece and block is made of (the registry) ------------------

const registry = JSON.parse(read("registry.json"))
// A piece's registry name is its file's name; Menu lives in dropdown-menu.
const fileOf = (c) => (c.kind === "piece" && c.slug === "menu" ? "dropdown-menu" : c.slug)
const cardOfFile = new Map()
for (const c of byKey.values()) if (c.kind === "piece" || c.kind === "block") cardOfFile.set(fileOf(c), c)
const registryItems = new Map(registry.items.map((item) => [item.name, item]))
const composedOf = new Map()
for (const c of byKey.values()) {
  if (c.kind !== "piece" && c.kind !== "block") continue
  const item = registryItems.get(fileOf(c))
  if (!item) {
    fail(`${key(c.kind, c.slug)}: not in registry.json`)
    continue
  }
  const parts = (item.registryDependencies ?? [])
    .map((dep) => cardOfFile.get(dep.replace(/^@antonio\//, "")))
    .filter(Boolean)
    .filter((part) => part !== c)
  composedOf.set(c, parts)
}

// --- Which screens use what -----------------------------------------------

// The site's own screens: every file under src/app and src/components that
// is not a demo, a miniature, a block or a piece, by its route. The page
// that composes a block is one of them.
const skip = [/^src\/components\/(ui|blocks)\//, /^src\/app\/blocks\/(?!\[slug\]\/compose\/)/, /^src\/app\/(library|patterns)\/\[slug\]\/(preview|phone)\//, /^src\/app\/library\/(demos\/|pieces\.tsx|miniatures\.tsx|phone-lab)/, /^src\/app\/motion\/(stages|art|.*-lab)\.tsx/, /^src\/app\/foundations\/art\.tsx/, /^src\/app\/lab\//]
function walk(dir) {
  return readdirSync(join(root, dir), { withFileTypes: true }).flatMap((entry) => {
    const path = `${dir}/${entry.name}`
    if (entry.isDirectory()) return walk(path)
    return /\.(tsx?|mts)$/.test(entry.name) ? [path] : []
  })
}
const screenOf = (path) => {
  if (path.startsWith("src/components/")) return "site/shell"
  const parts = path.replace(/^src\/app\/?/, "").split("/").filter((part) => !/^[[(]/.test(part) && !/\.(tsx?|mts)$/.test(part))
  if (parts[0] === "patterns" && parts[1] === "screens") return `site/patterns/${path.match(/screens\/([a-z-]+)/)?.[1] === "heavy-list" ? "list" : "record"}`
  return parts.length === 0 ? "site/shell" : `site/${parts.slice(0, 2).join("/")}`
}
const usedDirect = new Map()
const mark = (c, screen) => {
  if (!c) return
  if (!usedDirect.has(c)) usedDirect.set(c, new Set())
  usedDirect.get(c).add(screen)
}
for (const path of [...walk("src/app"), ...walk("src/components")]) {
  if (skip.some((pattern) => pattern.test(path))) continue
  const screen = screenOf(path)
  for (const [, file] of read(path).matchAll(/@\/components\/(?:ui|blocks)\/([a-z0-9-]+)/g)) mark(cardOfFile.get(pageOf(file)), screen)
}
// A Pattern that starts from a block uses it: the Pattern is António's own
// worked screen, and the first thing an agent copies.
for (const pattern of lists.pattern) {
  if (pattern.start) mark(byKey.get(key("block", pattern.start)), `site/patterns/${pattern.slug}`)
  if (pattern.stage?.kind === '"block"' || pattern.stage?.kind === "block") mark(byKey.get(key("block", pattern.stage.slug)), `site/patterns/${pattern.slug}`)
}
// The apps' usage files, written by `npx antonio-ui check --usage` in each app.
const unverified = new Set()
for (const file of readdirSync(join(root, "src/catalogue/usage")).filter((name) => name.endsWith(".json"))) {
  const usage = JSON.parse(read(`src/catalogue/usage/${file}`))
  for (const [screen, slugs] of Object.entries(usage.screens)) {
    for (const s of slugs) {
      const c = byKey.get(key("piece", s)) ?? byKey.get(key("block", s))
      if (!c) fail(`usage/${file}: ${screen} names ${s}, which has no card`)
      mark(c, `${usage.app}/${screen}`)
      if (!usage.verified) unverified.add(`${usage.app}/${screen}`)
    }
  }
}
// A screen that renders a block or a piece renders what it is made of too.
const usedBy = new Map()
const spread = (c, screen, seen = new Set()) => {
  if (seen.has(c)) return
  seen.add(c)
  if (!usedBy.has(c)) usedBy.set(c, new Set())
  usedBy.get(c).add(screen)
  for (const part of composedOf.get(c) ?? []) spread(part, screen, seen)
}
for (const [c, screens] of usedDirect) for (const screen of screens) spread(c, screen)

// --- Edges, aliases and the rules of the graph ----------------------------

const target = (kind, s) => byKey.get(key(kind, s))
const pathOf = (c) => (c.kind === "rule" ? `patterns/rules#${c.slug}` : `${{ piece: "library", block: "blocks", pattern: "patterns", foundation: "foundations", motion: "motion" }[c.kind]}/${c.slug}`)
const livePaths = new Set([...byKey.values()].filter(live).map(pathOf))
const aliasOwner = new Map()
for (const c of byKey.values()) {
  for (const alias of c.aliases ?? []) {
    if (aliasOwner.has(alias)) fail(`alias ${alias}: claimed by ${aliasOwner.get(alias)} and ${key(c.kind, c.slug)}`)
    if (livePaths.has(alias)) fail(`alias ${alias} (${key(c.kind, c.slug)}): a live page has that address`)
    aliasOwner.set(alias, key(c.kind, c.slug))
  }
  for (const edge of ["alternativeTo", "pairsWith"]) for (const s of c[edge] ?? []) {
    const other = target("piece", s) ?? target("block", s)
    if (!other) fail(`${key(c.kind, c.slug)}: ${edge} ${s}, which has no card`)
    else if (!live(other)) fail(`${key(c.kind, c.slug)}: ${edge} ${s}, which is ${other.status}`)
  }
  if (c.supersededBy) {
    const next = target(c.kind, c.supersededBy)
    if (!next) fail(`${key(c.kind, c.slug)}: supersededBy ${c.supersededBy}, which has no card`)
    else if (!live(next)) fail(`${key(c.kind, c.slug)}: supersededBy ${c.supersededBy}, which is ${next.status}`)
  }
  if (c.redirectTo && !livePaths.has(c.redirectTo)) fail(`${key(c.kind, c.slug)}: redirectTo ${c.redirectTo}, which is not a live page`)
  for (const part of composedOf.get(c) ?? []) {
    if (live(c) && part.status === "archived") fail(`${key(c.kind, c.slug)} is built from ${part.slug}, which is archived: move it to ${part.supersededBy}`)
    if (c.layer === "core" && part.layer !== "core") fail(`${key(c.kind, c.slug)} is core but is built from ${part.slug}, which is not: make ${part.slug} core, or ${c.slug} composed`)
  }
  // Core is a promise, not a measure: a core piece stays stable whether or
  // not a screen uses it yet (listed below as core without a screen).
  if (c.status === "stable" && c.layer !== "core" && (c.kind === "piece" || c.kind === "block") && !usedBy.get(c)?.size)
    fail(`${key(c.kind, c.slug)}: stable, but no screen uses it. Name its screen in a usage file, or make it experimental.`)
}

// --- Debt: what older cards still miss; required on newer ones ------------

const newer = (version) => {
  if (!version) return false
  const [a, b, c] = version.split(".").map(Number)
  const [x, y, z2] = baseline.split(".").map(Number)
  return a * 1e6 + b * 1e3 + c > x * 1e6 + y * 1e3 + z2
}
const debt = { a11y: [], example: [], preview: [], size: [] }
const sizes = new Map()
for (const c of byKey.values()) {
  if (!live(c) || (c.kind !== "piece" && c.kind !== "block")) continue
  const entry = lists[c.kind].find((e) => e.slug === c.slug)
  const misses = []
  if (!c.a11y) misses.push("a11y")
  if (c.kind === "piece" && !entry?.code) misses.push("example")
  if (c.kind === "piece" && !entry?.Demo) misses.push("preview")
  const file = c.kind === "piece" ? `src/components/ui/${fileOf(c)}.tsx` : entry?.file
  if (c.kind === "piece" && file && existsSync(join(root, file))) {
    const size = gzipSync(read(file)).length
    sizes.set(c, size)
    if (size > sizeBudget) misses.push("size")
  }
  for (const miss of misses) {
    if (newer(c.since)) fail(`${key(c.kind, c.slug)}: new since ${baseline}, so it needs ${miss === "size" ? `to stay under ${sizeBudget} bytes gzipped` : `its ${miss}`}`)
    else debt[miss].push(c.slug)
  }
}

// --- The tokens each item reads --------------------------------------------

const tokens = new Set([...read("src/app/globals.css").matchAll(/^\s*(--[a-z0-9-]+):/gm)].map(([, name]) => name))
const tokensOf = (c) => {
  const entry = lists[c.kind]?.find((e) => e.slug === c.slug)
  const file = c.kind === "piece" ? `src/components/ui/${fileOf(c)}.tsx` : c.kind === "block" ? entry?.file : null
  if (!file || !existsSync(join(root, file))) return []
  return [...new Set([...read(file).matchAll(/(--[a-z0-9-]+)/g)].map(([, name]) => name).filter((name) => tokens.has(name)))].sort()
}

// New and Updated marks only on pages that still exist as themselves.
for (const [, kind, slug] of read("src/lib/marks.ts").matchAll(/"(library|blocks)\/([a-z0-9-]+)"/g)) {
  const c = byKey.get(key(kind === "library" ? "piece" : "block", slug))
  if (!c || c.status === "archived" || c.status === "internal") fail(`src/lib/marks.ts marks ${kind}/${slug}, which is not a live page`)
}

// Intents: on live pieces and blocks, each ask claimed by one item only,
// pick rules pointing at another live item. Every core piece and every ready
// screen has some, and so does each piece added from 6.0.0: a new one says
// what it is for, and an ask another item already answers stops the build.
const intentSchema = z.strictObject({
  intents: z.array(z.string().min(6)).min(1),
  notFor: z.array(z.strictObject({ when: z.string().min(10), signals: z.array(z.string().min(2)).min(1), use: z.string() })).optional(),
})
const claimed = new Map()
for (const [k, entry] of Object.entries(intents)) {
  const c = byKey.get(k)
  if (!c || !["piece", "block"].includes(c.kind)) fail(`intents: ${k} is not a piece or block`)
  else if (c.status !== "stable" && c.status !== "experimental") fail(`intents: ${k} is ${c.status}, so nothing should resolve to it`)
  const parsed = intentSchema.safeParse(entry)
  if (!parsed.success) {
    fail(`intents: ${k}: ${parsed.error.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ")}`)
    continue
  }
  for (const intent of entry.intents) {
    const said = words(intent).join(" ")
    if (claimed.has(said)) fail(`intents: "${intent}" is claimed by ${claimed.get(said)} and ${k}`)
    claimed.set(said, k)
  }
  for (const rule of entry.notFor ?? []) {
    const target = byKey.get(key(c?.kind ?? "piece", rule.use))
    if (!target || (target.status !== "stable" && target.status !== "experimental")) fail(`intents: ${k} sends asks to ${rule.use}, which is not a live ${c?.kind}`)
    if (rule.use === c?.slug) fail(`intents: ${k} sends asks to itself`)
  }
}
for (const c of byKey.values()) if (c.layer === "core" && (c.status === "stable" || c.status === "experimental") && !intents[key(c.kind, c.slug)]) fail(`${key(c.kind, c.slug)}: core, but no intents in src/catalogue/intents.ts`)
for (const c of byKey.values()) {
  const live = c.status === "stable" || c.status === "experimental"
  const owes = c.kind === "block" || (c.kind === "piece" && Number(c.since?.split(".")[0] ?? 0) >= 6)
  if (live && owes && !intents[key(c.kind, c.slug)]) fail(`${key(c.kind, c.slug)}: say what it answers in src/catalogue/intents.ts; if another item answers it already, extend that one`)
}

// Combinations are made of live pieces and claim asks as an item does. Each
// has its example in the demos. Things that look alike name live items only.
const isLive = (c) => c?.status === "stable" || c?.status === "experimental"
const combinationDemos = read("src/app/library/demos/combinations.tsx")
for (const each of combinations) {
  const k = `combination/${each.slug}`
  if (byKey.has(key("piece", each.slug)) || byKey.has(key("block", each.slug))) fail(`combinations: ${each.slug} is already a piece or block`)
  if (each.parts.length < 2) fail(`combinations: ${each.slug} is one piece, not a combination`)
  for (const part of each.parts) if (!isLive(byKey.get(key("piece", part)))) fail(`combinations: ${each.slug} is made of ${part}, which is not a live piece`)
  if (!combinationDemos.includes(`"${each.slug}": `)) fail(`combinations: ${each.slug} has no example in src/app/library/demos/combinations.tsx`)
  for (const intent of each.intents) {
    const said = words(intent).join(" ")
    if (claimed.has(said)) fail(`combinations: "${intent}" is claimed by ${claimed.get(said)} and ${k}`)
    claimed.set(said, k)
  }
}
for (const group of alike) {
  const seen = new Set()
  for (const { use } of group.members) {
    const known = use.startsWith("combination/") ? combinations.some(({ slug }) => `combination/${slug}` === use) : isLive(byKey.get(use))
    if (!known) fail(`alike: ${group.name} names ${use}, which is not live`)
    if (seen.has(use)) fail(`alike: ${group.name} names ${use} twice`)
    seen.add(use)
  }
}

// When each piece and block arrived: the day and release of its New mark
// in src/lib/marks.ts. The installer's suggest command reads it to say what
// is new since an app last took António's pieces.
const marksSource = read("src/lib/marks.ts")
const markDates = new Map()
for (const [, name, rest] of marksSource.matchAll(/const (\w+) = \(kind: MarkKind[^\n]*=>\n([^\n]*)/g)) {
  const date = rest.match(/date: "([\d-]+)"/)?.[1]
  const release = rest.match(/release: "([\d.]+)"/)?.[1]
  // A helper that says only `release` ships in whatever version was current: the day is what counts.
  if (date) markDates.set(name, release ? { date, release } : { date })
}
const added = new Map()
for (const [, name, list] of marksSource.matchAll(/\.\.\.(\w+)\("new", \[([\s\S]*?)\]\)/g)) {
  const when = markDates.get(name)
  if (!when) fail(`src/lib/marks.ts: no day found for ${name}`)
  else for (const [, page] of list.matchAll(/"([^"]+)"/g)) if (!added.has(page)) added.set(page, when)
}

// A line must be plain text in the section's list, or set on the card.
for (const c of byKey.values()) {
  const entry = lists[c.kind].find((e) => e.slug === c.slug)
  if (!c.line && entry && typeof entry.line !== "string") fail(`${key(c.kind, c.slug)}: its line is worked out in code, so give the card a line`)
}

if (errors.length) {
  console.error(`catalogue: ${errors.length} problem${errors.length === 1 ? "" : "s"}\n${errors.map((e) => `  - ${e}`).join("\n")}`)
  process.exit(1)
}

// --- Write ------------------------------------------------------------------

const usedIn = new Map()
for (const [c, parts] of composedOf) for (const part of parts) {
  if (!usedIn.has(part)) usedIn.set(part, [])
  usedIn.get(part).push(c)
}
const ref = (c) => ({ kind: c.kind, slug: c.slug })
const items = [...byKey.values()].map((c) => {
  const entry = lists[c.kind].find((e) => e.slug === c.slug)
  return {
    kind: c.kind,
    slug: c.slug,
    name: entry?.name ?? c.slug.replace(/-/g, " ").replace(/^./, (l) => l.toUpperCase()),
    line: c.line ?? entry?.line ?? "",
    ...(c.short && { short: c.short }),
    path: `/${pathOf(c)}`,
    status: c.status,
    ...(c.job && { job: c.job, tags: c.tags ?? [], pack: c.pack, layer: c.layer }),
    ...(c.kind === "rule" && { number: entry?.number }),
    aliases: c.aliases ?? [],
    ...(c.supersededBy && { supersededBy: c.supersededBy }),
    ...(c.redirectTo && { redirectTo: `/${c.redirectTo}` }),
    ...((c.kind === "piece" || c.kind === "block") && {
      // Where the installer writes it in an app, so `antonio-ui check --usage` can map imports back.
      files: (registryItems.get(fileOf(c))?.files ?? []).map((f) => f.target ?? f.path),
    }),
    alternativeTo: c.alternativeTo ?? [],
    pairsWith: c.pairsWith ?? [],
    composedOf: (composedOf.get(c) ?? []).map(ref),
    usedIn: (usedIn.get(c) ?? []).map(ref),
    usedBy: [...(usedBy.get(c) ?? [])].sort(),
    requiresTokens: tokensOf(c),
    ...(sizes.has(c) && { size: sizes.get(c) }),
    synonyms: c.synonyms ?? [],
    ...(intents[key(c.kind, c.slug)] && { intents: intents[key(c.kind, c.slug)].intents, notFor: intents[key(c.kind, c.slug)].notFor ?? [] }),
    ...(c.a11y && { a11y: c.a11y }),
    ...(c.since && { since: c.since }),
    ...(added.has(pathOf(c)) && { added: added.get(pathOf(c)) }),
  }
})

const ready = items.filter((item) => item.status === "experimental" && item.usedBy.length && (item.kind === "piece" || item.kind === "block"))
const catalogue = {
  note: "Written by scripts/catalogue.mjs from src/catalogue/cards.ts. Do not edit by hand.",
  jobs,
  packs: packs.map((pack) => ({ slug: pack, ...packInfo[pack] })),
  unverifiedScreens: [...unverified].sort(),
  items,
  combinations,
  alike,
}
const json = `${JSON.stringify(catalogue, null, 1)}\n`

// Same ask, same piece: every intent must resolve to its own item, and every
// pick rule must win when its signal is in the ask.
const misses = []
for (const [k, entry] of Object.entries(intents)) {
  const slug = k.split("/")[1]
  for (const intent of entry.intents) {
    const answer = resolve(catalogue, intent)
    if (answer?.piece.slug !== slug) misses.push(`"${intent}" resolves to ${answer?.piece.slug ?? "nothing"}, not ${slug}`)
  }
  for (const rule of entry.notFor ?? []) {
    const ask = `${entry.intents[0]} ${rule.signals[0]}`
    const answer = resolve(catalogue, ask)
    if (answer?.piece.slug !== rule.use) misses.push(`"${ask}" resolves to ${answer?.piece.slug ?? "nothing"}, not ${rule.use} (${k}'s pick rule)`)
  }
}
for (const { slug, intents: asks } of combinations)
  for (const intent of asks) {
    const answer = resolve(catalogue, intent)
    if (answer?.piece.slug !== slug) misses.push(`"${intent}" resolves to ${answer?.piece.slug ?? "nothing"}, not ${slug}`)
  }
if (misses.length) {
  console.error(`catalogue: ${misses.length} ask${misses.length === 1 ? "" : "s"} resolve to the wrong piece\n${misses.map((m) => `  - ${m}`).join("\n")}`)
  process.exit(1)
}

// The skill's own list: core first, then each pack, written between its marks.
const skillPath = "skills/antonio/SKILL.md"
const named = (list) => list.map((item) => item.slug).join(", ")
const pieceList = items.filter((item) => (item.kind === "piece" || item.kind === "block") && item.status === "stable")
const skillBlock = [
  "<!-- catalogue:start (written by scripts/catalogue.mjs) -->",
  "## What António has",
  "",
  `Core pieces, the ones every screen is built from: ${named(pieceList.filter((item) => item.layer === "core"))}.`,
  "",
  ...jobs.map((job) => {
    const list = pieceList.filter((item) => item.layer !== "core" && item.job === job)
    return list.length ? `- ${job}: ${named(list)}.` : null
  }).filter(Boolean),
  "",
  "Not sure which piece? Say what the screen has to do: https://www.antonio-ui.com/resolve?intent=pick%20a%20date%20range or `npx antonio-ui resolve \"pick a date range\"` gives the piece, why, and the runner-up.",
  "",
  "Experimental pieces exist too: they install and work, but no real screen uses them yet. Prefer a stable piece when one fits. The full list, with jobs, packs and status: https://www.antonio-ui.com/catalogue (and as data: https://www.antonio-ui.com/catalogue.json).",
  "<!-- catalogue:end -->",
].join("\n")
// The taste rules (src/app/patterns/taste.ts), written in full between their
// own marks, so the skill says the same as the Rules page and /llms.txt.
const tasteBlock = [
  "<!-- taste:start (written by scripts/catalogue.mjs from src/app/patterns/taste.ts) -->",
  moodsMarkdown(2),
  "",
  "## Taste",
  "",
  `The composition rules keep a screen from carrying too much. These ${tasteRules.length} keep it from looking assembled: how the pieces become one screen, how type, surfaces and space are set on every screen, how a small site is composed, and what a screen says and does when it is used. The pieces already hold the right sizes, colours and surfaces, so most of these rules are about not overriding them. Read them before you build, and check every one before you call a screen or a page done.`,
  "",
  tasteMarkdown(3),
  "<!-- taste:end -->",
].join("\n")
const skill = read(skillPath)
const withList = /<!-- catalogue:start[\s\S]*?<!-- catalogue:end -->/.test(skill)
  ? skill.replace(/<!-- catalogue:start[\s\S]*?<!-- catalogue:end -->/, skillBlock)
  : skill.replace(/\n## /, `\n${skillBlock}\n\n## `)
const skillNext = /<!-- taste:start[\s\S]*?<!-- taste:end -->/.test(withList)
  ? withList.replace(/<!-- taste:start[\s\S]*?<!-- taste:end -->/, tasteBlock)
  : withList.replace(/\n## 1\. /, `\n${tasteBlock}\n\n## 1. `)

if (checkOnly) {
  const stale = [
    read("src/catalogue/catalogue.json") !== json && "src/catalogue/catalogue.json",
    skill !== skillNext && skillPath,
  ].filter(Boolean)
  if (stale.length) {
    console.error(`catalogue: out of date (${stale.join(", ")}). Run npm run catalogue.`)
    process.exit(1)
  }
} else {
  writeFileSync(join(root, "src/catalogue/catalogue.json"), json)
  writeFileSync(join(root, skillPath), skillNext)
}

const count = (status) => items.filter((item) => item.status === status && (item.kind === "piece" || item.kind === "block")).length
console.log(
  `catalogue: ${items.length} items (${count("stable")} stable, ${count("experimental")} experimental, ${count("internal")} internal, ${count("archived")} archived pieces and blocks)` +
    `\n  debt on older cards: ${Object.entries(debt).map(([miss, list]) => `${list.length} without ${miss === "size" ? `a size under ${sizeBudget}` : miss}`).join(", ")}` +
    (unverified.size ? `\n  ${unverified.size} screens come from hand-seeded usage files, not yet from the apps' code` : "") +
    (items.some((item) => item.layer === "core" && !item.usedBy.length) ? `\n  core without a screen yet: ${items.filter((item) => item.layer === "core" && !item.usedBy.length).map((item) => item.slug).join(", ")}` : "") +
    `\n  intents: ${Object.values(intents).reduce((n, e) => n + e.intents.length, 0)} asks on ${Object.keys(intents).length} pieces and blocks, every one resolving to its own` +
    (ready.length ? `\n  ready to promote to stable (a screen uses them): ${ready.map((item) => item.slug).join(", ")}` : "")
)
