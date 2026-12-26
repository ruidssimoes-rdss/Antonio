// Builds the António registry: writes registry.json at the root from the
// source files and their imports, then writes the built items into
// public/r, as `shadcn build` does, which the site serves at /r/<name>.json.
//
// Every file in src/components/ui is an item, named after its file, but for
// the pieces of several files in src/catalogue/item-files.ts. Its
// npm dependencies and registryDependencies come from its imports, so a new
// piece joins on the next build with nothing to list by hand. The script
// stops with an error when a file imports something the registry cannot
// give: an @/ path that is not an item, a relative path, or a package that
// is not in package.json.
//
// It also guards the pieces' APIs (habit 3, docs/blocks.md): it reads each
// ui file's exported names and, for each exported component, its prop
// names with the TypeScript compiler, and compares them with
// docs/api-snapshot.json. A name or prop that disappears (a rename is one)
// stops the build; additions just update the snapshot. To remove one on
// purpose, edit the snapshot by hand in the same commit: that edit is the
// sign the removal was agreed.
//
// Also built here: antonio-theme (globals.css as one file, antonio.css), the Inter
// font, antonio-icons, antonio-brand (a starter brand.css), antonio-check
// (the safe update check, scripts/antonio-check.mjs), antonio-all (every
// piece in one command) and antonio-pack-<pack> (each pack in one command).
//
// The rule for apps, in these notes as on Get started and /llms.txt: an app
// never edits an António file; it wraps or composes in its own file. To
// update, run the check, then add again.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import ts from "typescript"

import { itemFiles, itemOf } from "../src/catalogue/item-files.ts"

const root = join(import.meta.dirname, "..")
const read = (path) => readFileSync(join(root, path), "utf8")
const pkg = JSON.parse(read("package.json"))
const ns = "@antonio"
const siteUrl = read("src/app/get-started/install.ts").match(/siteUrl = "([^"]+)"/)[1]

// Packages the app provides itself: never listed as dependencies.
const provided = new Set(["react", "react-dom", "next"])

// @/ imports the registry can give, and the item each one maps to.
const uiDir = "src/components/ui"
const uiFiles = readdirSync(join(root, uiDir)).filter((file) => /\.tsx?$/.test(file)).sort()
const localItems = new Map([
  ["@/components/icons", "antonio-icons"],
  ["@/components/faces", "antonio-faces"],
  ["@/components/school", "antonio-school"],
  ["@/hooks/use-mobile", "use-mobile"],
  ["@/lib/utils", "utils"],
])
for (const file of uiFiles) localItems.set(`@/components/ui/${file.replace(/\.tsx?$/, "")}`, itemOf(file.replace(/\.tsx?$/, "")))

const problems = []

// The package a bare import comes from: "@base-ui/react/select" is "@base-ui/react".
function packageOf(specifier) {
  const parts = specifier.split("/")
  return specifier.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0]
}

function importsOf(path) {
  const source = ts.createSourceFile(path, read(path), ts.ScriptTarget.Latest, true)
  const found = []
  const visit = (node) => {
    if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier) {
      found.push(node.moduleSpecifier.text)
    } else if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
      const [arg] = node.arguments
      if (arg && ts.isStringLiteralLike(arg)) found.push(arg.text)
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
  return found
}

// Dependencies and registryDependencies of one source file, from its imports.
function needsOf(path, self) {
  const dependencies = new Set()
  const registryDependencies = new Set()
  for (const specifier of importsOf(path)) {
    if (specifier.startsWith(".")) {
      problems.push(`${path} imports "${specifier}": use an @/ path so the registry can map it`)
    } else if (specifier.startsWith("@/")) {
      const item = localItems.get(specifier)
      if (!item) problems.push(`${path} imports "${specifier}", which is not in the registry`)
      else if (item !== self) registryDependencies.add(`${ns}/${item}`)
    } else {
      const name = packageOf(specifier)
      if (provided.has(name)) continue
      const range = pkg.dependencies[name]
      if (!range) problems.push(`${path} imports "${specifier}", but ${name} is not in package.json dependencies`)
      else dependencies.add(`${name}@${range}`)
    }
  }
  return { dependencies: [...dependencies].sort(), registryDependencies: [...registryDependencies].sort() }
}

// The piece entries: name and description for each item, read from the
// source of pieces.tsx (its demos are not loaded). A piece's item is the
// one named after it, or else the one whose name ends in it or starts it
// (Menu is dropdown-menu), or else the
// first its code imports: the same rule as pieceItem in
// src/app/get-started/install.ts.
function pieceEntries() {
  const path = "src/app/library/pieces.tsx"
  const source = ts.createSourceFile(path, read(path), ts.ScriptTarget.Latest, true)
  const entries = []
  const visit = (node) => {
    if (ts.isVariableDeclaration(node) && node.name.getText() === "pieces" && node.initializer && ts.isArrayLiteralExpression(node.initializer)) {
      for (const element of node.initializer.elements) {
        const entry = {}
        for (const prop of element.properties) {
          if (ts.isPropertyAssignment(prop) && ts.isStringLiteralLike(prop.initializer)) entry[prop.name.getText()] = prop.initializer.text
        }
        entries.push(entry)
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
  return entries.map((entry) => {
    const imports = [...entry.code.matchAll(/from "@\/components\/ui\/([a-z0-9-]+)"/g)].map((match) => itemOf(match[1]))
    const named = imports.find((item) => item.endsWith(`-${entry.slug}`) || entry.slug.startsWith(`${item}-`))
    return { ...entry, item: imports.includes(entry.slug) ? entry.slug : (named ?? imports[0]) }
  })
}

const pieces = pieceEntries()
for (const piece of pieces) {
  if (!piece.item || !localItems.has(`@/components/ui/${piece.item}`)) problems.push(`piece ${piece.slug} has no registry item: its code imports no ui file`)
}

// The theme: every token and rule in globals.css, less the site's own
// (its scrollbar, page transitions, the theme toggle's reveal and Get
// started's brand sample).
function parseBlocks(css) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, "")
  const nodes = []
  let i = 0
  while (i < css.length) {
    const brace = css.indexOf("{", i)
    const semi = css.indexOf(";", i)
    if (semi !== -1 && (brace === -1 || semi < brace)) {
      const text = css.slice(i, semi).trim()
      if (text) nodes.push({ statement: text })
      i = semi + 1
      continue
    }
    if (brace === -1) break
    let depth = 1
    let j = brace + 1
    while (depth > 0 && j < css.length) {
      if (css[j] === "{") depth++
      else if (css[j] === "}") depth--
      j++
    }
    nodes.push({ prelude: css.slice(i, brace).trim(), body: css.slice(brace + 1, j - 1) })
    i = j
  }
  return nodes
}

// One line, no spaces inside brackets.
const tidy = (text) => text.replace(/\s+/g, " ").replace(/\(\s+/g, "(").replace(/\s+\)/g, ")")

// A block's body as the object shape of a registry item's css field.
function toObject(body) {
  const out = {}
  for (const node of parseBlocks(body)) {
    if (node.statement !== undefined) {
      const colon = node.statement.indexOf(":")
      if (node.statement.startsWith("@") || colon === -1) out[node.statement] = {}
      else out[node.statement.slice(0, colon).trim()] = node.statement.slice(colon + 1).trim()
    } else {
      out[tidy(node.prelude)] = toObject(node.body)
    }
  }
  return out
}

function varsOf(body) {
  const vars = {}
  for (const [key, value] of Object.entries(toObject(body))) {
    if (key.startsWith("--") && typeof value === "string") vars[key.slice(2)] = value
  }
  return vars
}

function theme() {
  const cssVars = { theme: {}, light: {}, dark: {} }
  const css = {}
  const siteOnly = /scrollbar|view-transition|data-page-nav|@keyframes page-|^@import|brand-sample/
  let light = {}
  for (const node of parseBlocks(read("src/app/globals.css"))) {
    const key = tidy(node.prelude ?? node.statement)
    if (siteOnly.test(key) || key === "html") continue
    if (node.statement !== undefined) css[key] = {}
    else if (key === "@theme inline" || key === "@theme") Object.assign(cssVars.theme, varsOf(node.body))
    else if (key === ":root") Object.assign(cssVars.light, varsOf(node.body))
    else if (key === ":root, .light") {
      light = varsOf(node.body)
      Object.assign(cssVars.light, light)
    } else if (key === ".dark") Object.assign(cssVars.dark, varsOf(node.body))
    else css[key] = toObject(node.body)
  }
  // .light inside a Night page brings Day back for a sample.
  css[".light"] = Object.fromEntries(Object.entries(light).map(([name, value]) => [`--${name}`, value]))
  return { cssVars, css }
}

const { cssVars } = theme()

// The theme as one file, antonio.css: globals.css as written, comments and
// all, less the site's own rules and the Tailwind import (the app's
// globals.css imports Tailwind, then this file). It is written whole into
// the app, never merged into the app's CSS, so the app's own tokens are
// never rewritten and the nested variants (hover, motion) land exactly as
// they are here.
function topLevel(css) {
  const nodes = []
  let i = 0
  let start = 0
  while (i < css.length) {
    if (css.startsWith("/*", i)) {
      i = css.indexOf("*/", i + 2) + 2
      continue
    }
    if (css[i] === ";" || css[i] === "{") {
      let j = i + 1
      if (css[i] === "{") {
        let depth = 1
        while (depth > 0 && j < css.length) {
          if (css.startsWith("/*", j)) {
            j = css.indexOf("*/", j + 2) + 2
            continue
          }
          if (css[j] === "{") depth++
          else if (css[j] === "}") depth--
          j++
        }
      }
      const text = css.slice(start, j)
      const head = text.replace(/\/\*[\s\S]*?\*\//g, "").trim()
      nodes.push({ text, head })
      i = start = j
      continue
    }
    i++
  }
  return nodes
}

const siteOnlyRule = /data-site|data-page-nav|view-transition|scrollbar|@keyframes page-|brand-sample|^html\s*\{|@import "tailwindcss"|@import "\.\/system\//
const themeCss = `/* António theme. Written by the António installer: never edit this file.
   An app's own accent goes in brand.css, imported after this file; the app's
   own tokens live in its globals.css. Credits and licences:
   ${siteUrl}/credits */
${topLevel(read("src/app/globals.css"))
  .filter((node) => !siteOnlyRule.test(node.head))
  .map((node) => node.text)
  .join("")
  .replace(/^\s+/, "\n")
  .replace(/\n{3,}/g, "\n\n")
  .trimEnd()}
`
writeFileSync(join(root, "scripts/antonio.css"), themeCss)

// The brand starter: an app sets --brand and --brand-foreground, Day and
// Night, and they take the place of the tokens that carry an accent. Until
// they are set, each falls back to António's own value from globals.css.
const branded = ["primary", "primary-foreground", "cobalt", "ring", "range", "sidebar-primary", "sidebar-primary-foreground", "sidebar-ring"]
const brandSource = (name) => (name.endsWith("foreground") ? "--brand-foreground" : "--brand")
function brandBlock(values) {
  return branded.map((name) => `  --${name}: var(${brandSource(name)}, ${values[name]});`).join("\n")
}
const brandCss = `/* Brand: an app's own accent over António. The installer imports this
   file in the app's main CSS file, right after antonio.css, so it wins.
   Two ways to fill it:
   1. Let António work it out: npx antonio-ui add brand --accent "#0f766e"
      (and, if wanted, --base warm or cool, --contrast soft or high). It
      writes this file whole, Day and Night, with every pair passing.
   2. By hand: set --brand and --brand-foreground in both blocks.
   Either way, npx antonio-ui check reads this file and says which pair
   fails: the words on the brand, the brand on the page, a card and the app
   panel (4.5:1 each, since it colours text too), the focus ring (3:1), and
   a Night brand no lighter than #efefef.
   The lines under the two settings carry the brand to Primary, the focus
   outline, the Slider range, the Sidebar's primary and cobalt. Leave them
   as they are: nothing else in António is set by an app. */

:root,
.light {
  /* --brand: #0f766e; */
  /* --brand-foreground: #ffffff; */

${brandBlock(Object.fromEntries(branded.map((name) => [name, cssVars.light[name]])))}
}

.dark {
  /* --brand: #5fb8ac; */
  /* --brand-foreground: #111111; */

${brandBlock(Object.fromEntries(branded.map((name) => [name, cssVars.dark[name]])))}
}
`

writeFileSync(join(root, "scripts/brand.css"), brandCss)

const fileType = (file) => (file.endsWith(".tsx") ? "registry:ui" : file.startsWith("use-") ? "registry:hook" : "registry:lib")

const pieceFor = new Map()
for (const piece of pieces) if (!pieceFor.has(piece.item) || piece.slug === piece.item) pieceFor.set(piece.item, piece)

const items = []

items.push(
  {
    name: "antonio-theme",
    type: "registry:item",
    title: "António theme",
    description: `Every António token, Day and Night, in one file, antonio.css: the neutral grey scale, colours, radii, type sizes, the motion curves and durations, the Night ceiling, the custom variants and the focus rules. The app's globals.css imports it right after Tailwind: @import "./antonio.css". It is never merged into the app's own CSS. António is built on open source work: the credits and licences are at ${siteUrl}/credits.`,
    dependencies: ["tw-animate-css", "shadcn"].map((name) => `${name}@${pkg.dependencies[name] ?? pkg.devDependencies[name]}`),
    registryDependencies: [`${ns}/utils`],
    files: [{ path: "scripts/antonio.css", type: "registry:file", target: "~/src/app/antonio.css" }],
  },
  {
    name: "antonio-font",
    type: "registry:font",
    title: "Inter",
    description: "Inter as the sans font, on --font-sans. antonio-ui init serves it from the app so the character sets reach the page; from Google the stock letters show.",
    font: { family: "'Inter', sans-serif", provider: "google", import: "Inter", variable: "--font-sans", subsets: ["latin"] },
  },
  {
    name: "utils",
    type: "registry:lib",
    title: "cn",
    description: "The cn helper that merges class names.",
    ...needsOf("src/lib/utils.ts", "utils"),
    files: [{ path: "src/lib/utils.ts", type: "registry:lib" }],
  },
  {
    name: "use-mobile",
    type: "registry:hook",
    title: "useIsMobile",
    description: "True below 768px, or below the breakpoint it is given.",
    ...needsOf("src/hooks/use-mobile.ts", "use-mobile"),
    files: [{ path: "src/hooks/use-mobile.ts", type: "registry:hook" }],
  },
  {
    name: "antonio-icons",
    type: "registry:component",
    title: "António icons",
    description: "Every icon the pieces, blocks and code samples use: 16 grid, currentColor, 1.4px lines in one tone.",
    ...needsOf("src/components/icons.tsx", "antonio-icons"),
    files: [{ path: "src/components/icons.tsx", type: "registry:component", target: "@components/icons.tsx" }],
  },
  {
    name: "antonio-faces",
    type: "registry:component",
    title: "António faces",
    description: "The people of the example screens, one drawn face each. An app brings its own pictures.",
    ...needsOf("src/components/faces.tsx", "antonio-faces"),
    files: [{ path: "src/components/faces.tsx", type: "registry:component", target: "@components/faces.tsx" }],
  },
  {
    name: "antonio-school",
    type: "registry:component",
    title: "Example school",
    description: "The one frame, menu and signed-in person of the example screens. An app replaces it with its own menu.",
    ...needsOf("src/components/school.tsx", "antonio-school"),
    files: [{ path: "src/components/school.tsx", type: "registry:component", target: "@components/school.tsx" }],
  },
  {
    name: "antonio-brand",
    type: "registry:file",
    title: "Brand",
    description: "A starter brand.css: an app's accent and its foreground, Day and Night. Import it after the António theme.",
    files: [{ path: "scripts/brand.css", type: "registry:file", target: "~/src/app/brand.css" }],
  },
  {
    name: "antonio-check",
    type: "registry:file",
    title: "Check",
    description:
      "The safe update check, scripts/antonio-check.mjs, no dependencies. An app never edits an António file; it wraps or composes in its own file. To update: node scripts/antonio-check.mjs, then add the piece again. It lists the António files that are unchanged, changed upstream only or edited locally, and exits 1 when one was edited locally. It tells an edit from an upstream change by antonio-installed.json, which the installer writes on its own after every add.",
    files: [{ path: "scripts/antonio-check.mjs", type: "registry:file", target: "~/scripts/antonio-check.mjs" }],
  },
)

for (const file of uiFiles) {
  const name = file.replace(/\.tsx?$/, "")
  if (itemOf(name) !== name) continue
  // The item's files: its own, or all of a piece made of several.
  const own = (itemFiles[name] ?? [name]).map((each) => uiFiles.find((entry) => entry.replace(/\.tsx?$/, "") === each))
  const type = own.some((each) => each.endsWith(".tsx")) ? "registry:ui" : fileType(file)
  const needs = own.map((each) => needsOf(`${uiDir}/${each}`, name))
  const piece = pieceFor.get(name)
  items.push({
    name,
    type,
    title: piece?.name ?? name,
    ...(piece ? { description: piece.description } : {}),
    dependencies: [...new Set(needs.flatMap((each) => each.dependencies))].sort(),
    registryDependencies: [...new Set(needs.flatMap((each) => each.registryDependencies))].sort(),
    // Helpers live beside the pieces, where the pieces import them from.
    files: own.map((each) => ({ path: `${uiDir}/${each}`, type: fileType(each), target: `@ui/${each}` })),
  })
}

// Blocks: every entry in src/app/blocks/blocks.tsx is a registry:block, its
// one file in src/components/blocks, with the pieces it imports as
// registryDependencies. An archived block has left that list but keeps its
// item, as an archived piece does, so an app that has a copy can still
// compare and update it.
const { cards, packs, packInfo } = await import(join(root, "src/catalogue/cards.ts"))
function blockEntries() {
  const path = "src/app/blocks/blocks.tsx"
  const source = ts.createSourceFile(path, read(path), ts.ScriptTarget.Latest, true)
  const entries = []
  const visit = (node) => {
    if (ts.isVariableDeclaration(node) && node.name.getText() === "blocks" && node.initializer && ts.isArrayLiteralExpression(node.initializer)) {
      for (const element of node.initializer.elements) {
        const entry = {}
        for (const prop of element.properties) {
          if (ts.isPropertyAssignment(prop) && ts.isStringLiteralLike(prop.initializer)) entry[prop.name.getText()] = prop.initializer.text
        }
        entries.push(entry)
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(source)
  return entries
}

const blockFiles = new Set(readdirSync(join(root, "src/components/blocks")).filter((file) => file.endsWith(".tsx")))
const archivedBlocks = cards
  .filter((card) => card.kind === "block" && card.status === "archived")
  .map(({ slug, supersededBy }) => {
    const name = slug.replace(/-/g, " ").replace(/^./, (letter) => letter.toUpperCase())
    return { slug, name, description: `Archived: use ${supersededBy}.`, file: `src/components/blocks/${slug}.tsx` }
  })
for (const block of [...blockEntries(), ...archivedBlocks]) {
  if (!blockFiles.has(`${block.slug}.tsx`) || block.file !== `src/components/blocks/${block.slug}.tsx`) {
    problems.push(`block ${block.slug} must live in src/components/blocks/${block.slug}.tsx`)
    continue
  }
  blockFiles.delete(`${block.slug}.tsx`)
  // A block named like a piece file (Questionnaire, a piece until 3.0.0)
  // takes over that item: adding it brings the piece's file and the block.
  const pieceIndex = items.findIndex((item) => item.name === block.slug)
  const piece = pieceIndex >= 0 ? items.splice(pieceIndex, 1)[0] : undefined
  const needs = needsOf(block.file, block.slug)
  items.push({
    name: block.slug,
    type: "registry:block",
    title: block.name,
    description: block.description,
    dependencies: [...new Set([...(piece?.dependencies ?? []), ...needs.dependencies])].sort(),
    registryDependencies: [...new Set([...(piece?.registryDependencies ?? []), ...needs.registryDependencies])].sort(),
    files: [...(piece?.files ?? []), { path: block.file, type: "registry:component", target: `@components/blocks/${block.slug}.tsx` }],
  })
}
for (const file of blockFiles) problems.push(`src/components/blocks/${file} has no entry in src/app/blocks/blocks.tsx`)

const pieceItems = [...new Set(pieces.map((piece) => piece.item))].sort()
items.push({
  name: "antonio-all",
  type: "registry:item",
  title: "Every piece",
  description: "Every António piece, with the theme. An app never edits an António file; it wraps or composes in its own file. To update, run the check (antonio-check), then add again.",
  registryDependencies: [`${ns}/antonio-theme`, ...pieceItems.map((name) => `${ns}/${name}`)],
})

// The packs: each one an item that brings its pieces and blocks, so
// `npx antonio-ui add pack reading` is one add. Which pack an item ships in
// is on its card (src/catalogue/cards.ts); archived and internal items join
// no pack. Base is the default install and has no item of its own.
const itemNames = new Set(items.map((item) => item.name))
for (const pack of packs.filter((name) => name !== "base")) {
  const members = cards
    .filter((card) => card.pack === pack && (card.status === "stable" || card.status === "experimental"))
    .map((card) => (card.slug === "menu" ? "dropdown-menu" : card.slug))
  for (const name of members) if (!itemNames.has(name)) throw new Error(`registry: pack ${pack} names ${name}, which is not an item`)
  items.push({
    name: `antonio-pack-${pack}`,
    type: "registry:item",
    title: `${packInfo[pack].name} pack`,
    description: `${packInfo[pack].line} Every piece and block in António's ${packInfo[pack].name} pack, with the theme.`,
    registryDependencies: [`${ns}/antonio-theme`, ...members.sort().map((name) => `${ns}/${name}`)],
  })
}

// The app starter: what a new app's first screen needs beyond the theme
// (init stays the theme only). App Shell and Page Header, the safe update
// check, and the agent skill, so agents build the next screens the António
// way. A starter block (starter-list and the rest) then gives the first
// screen itself.
items.push({
  name: "app-starter",
  type: "registry:item",
  title: "App starter",
  description:
    "A new app's frame in one add: App Shell, Page Header, the safe update check and António's agent skill (.claude/skills/antonio/SKILL.md). Run init first for the theme, then add a starter block for the first screen: starter-list, starter-detail, starter-settings or starter-overview.",
  registryDependencies: [`${ns}/app-shell`, `${ns}/page-header`, `${ns}/antonio-check`],
  files: [{ path: "skills/antonio/SKILL.md", type: "registry:file", target: "~/.claude/skills/antonio/SKILL.md" }],
})
// What changed, per item, from CHANGELOG.md: the lines whose piece name is
// the item's title (or one of a comma list of names), newest first, with
// their release, its day (the line under each "## x.y.z" heading, the last
// day when it spans several) and group. The installer's update shows the ones newer
// than the day the app last took the item. They ride in each item's meta,
// in public/r only: the index stays as it was.
function changesByItem() {
  const months = { January: 1, February: 2, March: 3, April: 4, May: 5, June: 6, July: 7, August: 8, September: 9, October: 10, November: 11, December: 12 }
  const byName = new Map()
  for (const item of items) {
    byName.set(item.title.toLowerCase(), item.name)
    byName.set(item.name.replace(/-/g, " "), item.name)
  }
  // The changelog's names for items whose title differs, and the 3.0.0 names
  // that now live in another item (the installer's aliases).
  const named = { theme: "antonio-theme", installer: null, "separator with label": "separator", "range slider": "slider", popup: "inline-select", "antonio-check": "antonio-check" }
  const itemFor = (name) => {
    const key = name.toLowerCase().replace(/ block$/, "")
    return key in named ? named[key] : (byName.get(key) ?? byName.get(name.toLowerCase()))
  }
  const changes = new Map()
  let date = null
  let version = null
  let kind = null
  for (const line of read("CHANGELOG.md").split("\n")) {
    const release = line.match(/^## (\d+\.\d+\.\d+)$/)
    if (release) {
      version = release[1]
      date = null
      kind = null
      continue
    }
    const day = !date && version && line.match(/(\d{1,2}) (\w+) (\d{4})$/)
    if (day && day[2] in months) {
      date = `${day[3]}-${String(months[day[2]]).padStart(2, "0")}-${day[1].padStart(2, "0")}`
      continue
    }
    const group = line.match(/^### (\w+)/)
    if (group) kind = group[1]
    const entry = line.match(/^- \*\*([^*]+)\*\*: (.+)$/)
    if (!entry || !date) continue
    for (const name of entry[1].split(/,\s*/)) {
      const item = itemFor(name)
      if (!item) continue
      if (!changes.has(item)) changes.set(item, [])
      const list = changes.get(item)
      if (list.length < 12) list.push({ date, ...(version ? { version } : {}), kind, text: entry[2] })
    }
  }
  return changes
}
const changes = changesByItem()
const releaseVersion = pkg.version

// Pictures a block shows that live in the site's public folder. A registry
// item carries text only, so the installer fetches these from the site and
// writes them to the app's public folder at the same path (never over a
// file the app already has). They ride in the item's meta.
const assets = {
  "portfolio-home": portfolioShots(["overview", "sign-in", "list", "detail"]),
  "project-page": portfolioShots(["overview"]),
}
function portfolioShots(names) {
  return names.flatMap((name) => ["day", "night"].map((theme) => `/blocks/portfolio/${name}-${theme}.webp`))
}
for (const [name, paths] of Object.entries(assets)) {
  for (const path of paths) {
    if (!existsSync(join(root, "public", path))) throw new Error(`registry: ${name} ships ${path}, which is not in public/`)
  }
}

for (const item of items) {
  if (item.dependencies?.length === 0) delete item.dependencies
  if (item.registryDependencies?.length === 0) delete item.registryDependencies
}

// The API snapshot: { "button.tsx": { Button: ["size", "variant", ...], buttonVariants: null } }.
// A component's props are the ones António or a library it wraps declares;
// the HTML attributes every element takes (from React's own types) are left
// out, so the snapshot stays readable.
function apiOf() {
  const configPath = join(root, "tsconfig.json")
  const config = ts.parseJsonConfigFileContent(ts.readConfigFile(configPath, ts.sys.readFile).config, ts.sys, root)
  const paths = uiFiles.map((file) => join(root, uiDir, file))
  const program = ts.createProgram(paths, { ...config.options, noEmit: true })
  const checker = program.getTypeChecker()
  const fromReact = (decl) => /node_modules\/(@types\/react|csstype)\//.test(decl.getSourceFile().fileName)
  const propsOf = (type) => {
    const members = type.isUnion() ? type.types : [type]
    const names = new Set()
    for (const member of members) {
      for (const prop of checker.getPropertiesOfType(checker.getApparentType(member))) {
        const decls = prop.getDeclarations() ?? []
        if (decls.length && decls.every(fromReact)) continue
        names.add(prop.getName())
      }
    }
    return [...names].sort()
  }
  const api = {}
  for (const [i, file] of uiFiles.entries()) {
    const source = program.getSourceFile(paths[i])
    const moduleSymbol = source && checker.getSymbolAtLocation(source)
    const exports = {}
    for (const exported of moduleSymbol ? checker.getExportsOfModule(moduleSymbol) : []) {
      const name = exported.getName()
      const symbol = exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported
      const decl = symbol.valueDeclaration
      let props = null
      if (decl && /^[A-Z]/.test(name)) {
        const [signature] = checker.getTypeOfSymbolAtLocation(symbol, decl).getCallSignatures()
        const [param] = signature?.getParameters() ?? []
        if (param) props = propsOf(checker.getTypeOfSymbolAtLocation(param, decl))
      }
      exports[name] = props
    }
    api[file] = Object.fromEntries(Object.entries(exports).sort(([a], [b]) => a.localeCompare(b)))
  }
  return api
}

const snapshotPath = join(root, "docs/api-snapshot.json")
const api = apiOf()
let snapshot = {}
try {
  snapshot = JSON.parse(readFileSync(snapshotPath, "utf8"))
} catch {}
for (const [file, exports] of Object.entries(snapshot)) {
  for (const [name, props] of Object.entries(exports)) {
    const now = api[file]
    if (!now) problems.push(`api: ${uiDir}/${file} is gone, with its exports ${Object.keys(exports).join(", ")}`)
    if (!now) break
    if (!(name in now)) {
      problems.push(`api: ${file} no longer exports ${name}`)
      continue
    }
    for (const prop of props ?? []) {
      if (!now[name]?.includes(prop)) problems.push(`api: ${name} (${file}) lost its prop "${prop}"`)
    }
  }
}
if (problems.some((problem) => problem.startsWith("api: "))) {
  problems.push(
    "api: piece APIs only grow (habit 3, docs/blocks.md). Put the name or prop back; a rename keeps the old name too. To remove one on purpose, delete it from docs/api-snapshot.json by hand in the same commit."
  )
}

if (problems.length > 0) {
  console.error(`registry: ${problems.length} problem${problems.length === 1 ? "" : "s"}\n${problems.map((p) => `- ${p}`).join("\n")}`)
  process.exit(1)
}

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "antonio",
  homepage: siteUrl,
  items,
}
writeFileSync(join(root, "registry.json"), `${JSON.stringify(registry, null, 2)}\n`)

// The same output as `shadcn build`: the index, and one file per item with
// its files' contents inline. Written here so the build needs no network.
rmSync(join(root, "public/r"), { recursive: true, force: true })
mkdirSync(join(root, "public/r"), { recursive: true })
writeFileSync(join(root, "public/r/registry.json"), `${JSON.stringify(registry, null, 2)}\n`)
for (const { type, ...item } of items) {
  const built = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    ...item,
    ...(item.files ? { files: item.files.map((file) => ({ path: file.path, content: read(file.path), type: file.type, ...(file.target ? { target: file.target } : {}) })) } : {}),
    type,
    meta: { release: releaseVersion, ...(changes.has(item.name) ? { changes: changes.get(item.name) } : {}), ...(assets[item.name] ? { assets: assets[item.name] } : {}) },
  }
  writeFileSync(join(root, `public/r/${item.name}.json`), `${JSON.stringify(built, null, 2)}\n`)
}
writeFileSync(snapshotPath, `${JSON.stringify(api, null, 2)}\n`)
// The installer, served beside the registry so node can run it from the
// site until it is on npm (installerFrom in src/app/get-started/install.ts).
writeFileSync(join(root, "public/antonio-ui.mjs"), read("packages/cli/bin/antonio-ui.mjs"))
console.log(`registry: ${items.length} items in public/r; API snapshot in docs/api-snapshot.json`)
