#!/usr/bin/env node
// The António installer. Run in an app's folder:
//   antonio-ui init                sets the app up for António: the theme file, the
//                                  registry, the font, the check. Safe to run again.
//   antonio-ui add <name...>       adds pieces, blocks, the brand file or the check;
//                                  `add all` adds every piece. --replace lets it replace
//                                  files that are not António's.
//   antonio-ui add brand --accent "#0f766e" [--base warm|cool] [--contrast soft|high] [--page "#f7f1e6"]
//                                  works the brand file out from these inputs,
//                                  Day and Night, every pair passing its
//                                  contrast check.
//   antonio-ui add skill           writes António's agent skill to .claude/skills/antonio.
//   antonio-ui update [name...]    finds the pieces in the app that António has
//                                  changed since, says what changed, and updates
//                                  the ones the app did not edit. --check only
//                                  looks; --yes skips the question.
//   antonio-ui resolve "<ask>"     the piece that answers an ask, why, the
//                                  runner-up and how to add it.
//   antonio-ui suggest             what António has for this app: archived
//                                  pieces it still uses, what is new since it
//                                  last took any, what goes with what it uses.
//   antonio-ui mcp                 António as an MCP server on stdio: resolve,
//                                  example, suggest and install.
//   antonio-ui list [job|pack]     prints the catalogue by job: core, stable,
//                                  experimental. --json for agents.
//   antonio-ui add pack <name>     adds every piece and block in a pack.
//   antonio-ui look <address...>   draws a running page at five sizes, Day and
//                                  Night, measures it, and puts the pictures
//                                  on one sheet with the questions to answer.
//                                  --quick is Day at two sizes; --json.
//   antonio-ui check --usage       writes antonio-usage.json: the António
//                                  pieces each screen uses, for the catalogue.
//   antonio-ui check [path...]     reads the app's own files against António's
//                                  rules and says where they break, with the
//                                  file, line and fix. Writes nothing. --json
//                                  for agents and scripts; --all lists every
//                                  finding.
//
// It looks before it writes. A new app and an existing one take the same
// command: init never runs the stock setup over an app that has one, never
// merges António into the app's CSS (the theme is its own file, antonio.css,
// imported once), and says which of the app's own CSS names clash with
// António's. add never replaces a file that is not António's, or one the app
// edited, without being told to, says which of the app's imports a
// replacement would break, records what it wrote, and type checks the app
// before and after so only what the add broke is shown.
//
// Pieces are written by the registry installer underneath (pinned below);
// its own output goes to a log file. No dependencies of its own.
import { spawn } from "node:child_process"
import { createHash } from "node:crypto"
import { copyFileSync, createWriteStream, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { createInterface } from "node:readline/promises"
import { createInterface as lines } from "node:readline"
import { fileURLToPath } from "node:url"

import { addName, resolve as resolveAsk } from "./resolve.mjs"
import { readingPieces, spacingSteps as steps } from "./rules.mjs"
import { bases, brandCss, checkTheme, contrasts, generateTheme, readTheme, strayPage } from "./theme.mjs"

const installer = "shadcn@4.23.1"
// ANTONIO_REGISTRY_URL points the installer at another copy of the site,
// for testing a build before it is live.
const site = (process.env.ANTONIO_REGISTRY_URL ?? "https://www.antonio-ui.com").replace(/\/$/, "")
const registryUrl = `${site}/r/{name}.json`
const root = process.cwd()
const recordFile = "antonio-installed.json"

// Short names for the items that carry an antonio- prefix in the registry,
// and the site's names for pieces that live in another piece's file or
// were folded into one (3.0.0).
const aliases = {
  all: "antonio-all",
  theme: "antonio-theme",
  brand: "antonio-brand",
  icons: "antonio-icons",
  check: "antonio-check",
  font: "antonio-font",
  menu: "dropdown-menu",
  "separator-with-label": "separator",
  "range-slider": "slider",
  popup: "select",
}
const itemName = (name) => aliases[name] ?? name.replace(/^@antonio\//, "")

// ---------- small helpers ----------

const log = join(tmpdir(), `antonio-ui-${Date.now()}.log`)
let logStream
const say = (line = "") => console.log(line)
const step = (line) => console.log(`  ${line}`)
const note = (line) => console.log(`    ${line}`)
const attention = []

// Inside the MCP server a stop answers the one call instead of ending the server.
let serving = false
function stop(message) {
  if (serving) throw new Error(message)
  console.error(`\n${message}`)
  process.exit(1)
}

const at = (path) => join(root, path)
const read = (path) => readFileSync(at(path), "utf8")
const normal = (text) => text.replace(/\r\n/g, "\n")
const hash = (text) => createHash("sha256").update(normal(text)).digest("hex")

function readJson(path) {
  const text = read(path)
  try {
    return JSON.parse(text)
  } catch {
    // tsconfig may carry comments and trailing commas.
    return JSON.parse(text.replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, "").replace(/,(\s*[}\]])/g, "$1"))
  }
}

function write(path, content) {
  mkdirSync(dirname(at(path)), { recursive: true })
  writeFileSync(at(path), content)
}

function run(command, args) {
  logStream ??= createWriteStream(log)
  logStream.write(`\n$ ${command} ${args.join(" ")}\n`)
  return new Promise((done) => {
    let output = ""
    const child = spawn(command, args, { cwd: root, stdio: ["ignore", "pipe", "pipe"], shell: process.platform === "win32" })
    const keep = (chunk) => {
      output += chunk
      logStream.write(chunk)
    }
    child.stdout.on("data", keep)
    child.stderr.on("data", keep)
    child.on("error", (error) => {
      logStream.write(`${error.message}\n`)
      done({ code: 1, output })
    })
    child.on("close", (code) => done({ code: code ?? 1, output }))
  })
}

async function mustRun(label, command, args) {
  step(label)
  const { code } = await run(command, args)
  if (code !== 0) stop(`That step did not finish. What happened is in ${log}`)
}

const items = new Map()
async function fetchItem(name) {
  if (!items.has(name)) {
    items.set(
      name,
      (async () => {
        const url = registryUrl.replace("{name}", name)
        let response
        try {
          response = await fetch(url)
        } catch (error) {
          stop(`Could not reach António's registry at ${url}: ${error.message}`)
        }
        if (response.status === 404 && name.startsWith("antonio-pack-")) stop(`There is no pack called "${name.slice(13)}". antonio-ui list shows the packs.`)
        if (response.status === 404) stop(`There is no António item called "${name}". Pieces are named as on the site: button, menu, date-picker.`)
        if (!response.ok) stop(`António's registry answered ${response.status} for ${url}.`)
        return response.json()
      })()
    )
  }
  return items.get(name)
}

// ---------- the catalogue ----------

// The site's catalogue: every piece and block with its job, pack, status,
// the names it went by before, and what replaced it when it was archived.
// add reads it to point an old name at the right piece; list prints it.
let catalogueAnswer
async function fetchCatalogue({ needed = false } = {}) {
  catalogueAnswer ??= (async () => {
    // Tests read a catalogue file instead of the site.
    if (process.env.ANTONIO_CATALOGUE_FILE) return JSON.parse(readFileSync(process.env.ANTONIO_CATALOGUE_FILE, "utf8"))
    try {
      const response = await fetch(`${site}/catalogue.json`)
      if (response.ok) return response.json()
    } catch {}
    if (needed) stop(`Could not read António's catalogue at ${site}/catalogue.json.`)
    return null
  })()
  return catalogueAnswer
}

const special = new Set(["all", "theme", "brand", "icons", "check", "font", "skill"])

// Each asked name as the catalogue has it now: an archived piece is swapped
// for the one that replaced it, an old name for the current one, and each
// swap is said out loud so people and agents learn the new name.
async function currentNames(names) {
  const catalogue = await fetchCatalogue()
  if (!catalogue) return names
  const built = catalogue.items.filter((item) => item.kind === "piece" || item.kind === "block")
  return names.flatMap((raw) => {
    const name = raw.replace(/^@antonio\//, "")
    if (special.has(name) || name.startsWith("antonio-")) return raw
    const combination = catalogue.combinations?.find((each) => each.slug === name)
    if (combination) {
      step(`${combination.name} is made of ${combination.parts.join(", ")}. Its code: ${site}/combinations/${combination.slug}.md`)
      return combination.parts.map((part) => addName(built.find((i) => i.kind === "piece" && i.slug === part) ?? { slug: part }))
    }
    const item = built.find((i) => i.slug === name) ?? built.find((i) => i.aliases.some((alias) => alias.split("/").pop() === name))
    if (!item) return raw
    if (item.status === "archived" && item.supersededBy) {
      const next = built.find((i) => i.kind === item.kind && i.slug === item.supersededBy)
      step(`${item.name} was archived. Adding ${next?.name ?? item.supersededBy} instead, which does its job.`)
      return next ? addName(next) : item.supersededBy
    }
    if (item.status === "internal") step(`${item.name} is a part of other pieces now, not one to build with. Adding it anyway.`)
    if (item.slug !== name) step(`${name} is called ${item.slug} now.`)
    return addName(item)
  })
}

// antonio-ui list [job or pack...]: what António has, by job, with the
// status of each. Experimental pieces may still change.
async function listCatalogue(filters, { json }) {
  const catalogue = await fetchCatalogue({ needed: true })
  const wanted = filters.map((f) => f.toLowerCase())
  const live = catalogue.items.filter(
    (item) =>
      (item.kind === "piece" || item.kind === "block") &&
      (item.status === "stable" || item.status === "experimental") &&
      (!wanted.length || wanted.includes(item.job.toLowerCase()) || wanted.includes(item.pack) || wanted.includes(item.kind) || wanted.includes(`${item.kind}s`))
  )
  if (json) {
    console.log(JSON.stringify(live.map((item) => ({ item, ...item })).map(({ item, kind, slug, name, line, job, pack, status, layer }) => ({ kind, slug, name, line, job, pack, status, core: layer === "core", add: `npx antonio-ui add ${addName(item)}` })), null, 2))
    return
  }
  if (!live.length) stop(`Nothing matches ${filters.join(", ")}. Jobs: ${catalogue.jobs.map((j) => j.toLowerCase()).join(", ")}. Packs: ${catalogue.packs.map((p) => p.slug).join(", ")}.`)
  say(`António${filters.length ? `: ${filters.join(", ")}` : ""}\n`)
  const column = Math.max(...live.map((item) => item.slug.length)) + 4
  for (const job of catalogue.jobs) {
    const rows = live.filter((item) => item.job === job)
    if (!rows.length) continue
    say(`  ${job}`)
    for (const item of rows) {
      const tag = item.status === "experimental" ? "experimental  " : item.layer === "core" ? "core          " : "              "
      say(`    ${item.slug.padEnd(column)}${tag}${item.kind === "block" ? "block" : ""}`)
    }
    say("")
  }
  say(`${live.length} item${live.length === 1 ? "" : "s"}. Add one with antonio-ui add <name>, or a pack with antonio-ui add pack <name>.`)
  say(`Packs: ${catalogue.packs.filter((p) => p.slug !== "base").map((p) => p.slug).join(", ")}. Every piece with its picture: ${site}/catalogue`)
}

// ---------- the app ----------

function packageJson() {
  if (!existsSync(at("package.json"))) stop("Run this in your app's folder: there is no package.json here.")
  return readJson("package.json")
}

function dependencyVersion(pkg, name) {
  return pkg.dependencies?.[name] ?? pkg.devDependencies?.[name]
}

function majorOf(range) {
  const match = String(range ?? "").match(/(\d+)/)
  return match ? Number(match[1]) : null
}

// The app's own package manager, so a dependency lands in the lockfile the
// app already keeps: the packageManager field in package.json, else the
// lockfile here or in a folder above (an app inside a workspace), else npm.
// The registry installer underneath finds it the same way for the pieces'
// dependencies.
function packageManager() {
  const commands = { npm: ["install"], pnpm: ["add"], yarn: ["add"], bun: ["add"] }
  const lockfiles = [
    ["pnpm-lock.yaml", "pnpm"],
    ["pnpm-workspace.yaml", "pnpm"],
    ["bun.lock", "bun"],
    ["bun.lockb", "bun"],
    ["yarn.lock", "yarn"],
    ["package-lock.json", "npm"],
    ["npm-shrinkwrap.json", "npm"],
  ]
  let dir = root
  while (true) {
    const pkgFile = join(dir, "package.json")
    if (existsSync(pkgFile)) {
      try {
        const field = String(JSON.parse(readFileSync(pkgFile, "utf8")).packageManager ?? "").split("@")[0]
        if (commands[field]) return { name: field, add: commands[field] }
      } catch {}
    }
    const found = lockfiles.find(([file]) => existsSync(join(dir, file)))
    if (found) return { name: found[1], add: commands[found[1]] }
    const up = dirname(dir)
    if (up === dir) break
    dir = up
  }
  return { name: "npm", add: commands.npm }
}

// Where "@/" points: tsconfig's paths, else src/ when there is one.
function baseDir() {
  for (const file of ["tsconfig.json", "jsconfig.json"]) {
    if (!existsSync(at(file))) continue
    try {
      const paths = readJson(file).compilerOptions?.paths?.["@/*"]
      if (paths?.[0]) return paths[0].replace(/\*$/, "").replace(/^\.\//, "")
      return null
    } catch {}
  }
  return existsSync(at("src")) ? "src/" : ""
}

// The app's main CSS file: the one with @import "tailwindcss".
function cssEntry(config) {
  const named = config?.tailwind?.css
  // An app that named antonio.css itself (set up by hand before the
  // installer) keeps its main file elsewhere: the one that imports it.
  if (named && existsSync(at(named)) && !/(^|\/)antonio\.css$/.test(named)) return named
  const candidates = ["src/app/globals.css", "app/globals.css", "src/styles/globals.css", "styles/globals.css", "src/index.css", "src/globals.css"]
  return candidates.find((path) => existsSync(at(path)) && /@import\s+["'](tailwindcss|\.\/antonio\.css)["']/.test(read(path))) ?? null
}

function layoutFile() {
  return ["src/app/layout.tsx", "app/layout.tsx", "src/app/layout.jsx", "app/layout.jsx"].find((path) => existsSync(at(path))) ?? null
}

// ---------- CSS ----------

// Top-level statements and blocks, comments kept with what follows them.
function topLevel(css) {
  const nodes = []
  let i = 0
  let start = 0
  while (i < css.length) {
    if (css.startsWith("/*", i)) {
      const end = css.indexOf("*/", i + 2)
      i = end === -1 ? css.length : end + 2
      continue
    }
    if (css[i] === ";" || css[i] === "{") {
      let j = i + 1
      let body = ""
      if (css[i] === "{") {
        let depth = 1
        while (depth > 0 && j < css.length) {
          if (css.startsWith("/*", j)) {
            const end = css.indexOf("*/", j + 2)
            j = end === -1 ? css.length : end + 2
            continue
          }
          if (css[j] === "{") depth++
          else if (css[j] === "}") depth--
          j++
        }
        body = css.slice(i + 1, j - 1)
      }
      const text = css.slice(start, j)
      const head = css
        .slice(start, i)
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .replace(/\s+/g, " ")
        .trim()
      nodes.push({ text, head, body, block: css[i] === "{" })
      i = start = j
      continue
    }
    i++
  }
  const rest = css.slice(start)
  if (rest.trim()) nodes.push({ text: rest, head: "", body: "", block: false, trailing: true })
  return nodes
}

const declared = (css) => [...css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/(--[\w-]+(?:-\*)?)\s*:\s*([^;}]+)/g)].map((m) => ({ name: m[1], value: m[2].trim() }))
const variantsIn = (css) => [...css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/@custom-variant\s+([\w-]+)/g)].map((m) => m[1])

// A block of tokens only (no nested rules but a :root inside a colour
// scheme query), every one a name António sets: a stock theme António
// replaces, as the usual setups and app starters write them.
function isStockThemeBlock(node, antonioNames) {
  if (!node.block) return false
  const themeHeads = /^(:root|\.dark|:root, ?\.dark|@theme|@theme inline|@media \(prefers-color-scheme: ?dark\))$/
  if (!themeHeads.test(node.head)) return false
  let body = node.body
  if (node.head.startsWith("@media")) {
    const inner = topLevel(body).filter((child) => child.head)
    if (inner.length !== 1 || inner[0].head !== ":root") return false
    body = inner[0].body
  }
  if (/[{}]/.test(body.replace(/\/\*[\s\S]*?\*\//g, ""))) return false
  const names = declared(body).map((d) => d.name)
  const others = body
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .split(";")
    .map((part) => part.trim())
    .filter((part) => part && !part.startsWith("--"))
  return names.length > 0 && others.every((part) => /^color-scheme\s*:/.test(part)) && names.every((name) => antonioNames.has(name))
}

// An app starter's body rule: only background, colour and a font.
function isStarterBody(node) {
  if (!node.block || node.head !== "body") return false
  const props = node.body
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .split(";")
    .map((part) => part.split(":")[0].trim())
    .filter(Boolean)
  return props.length > 0 && props.every((prop) => ["background", "color", "font-family"].includes(prop))
}

// The light --primary of each stock base colour: a default, not an accent.
const stockPrimaries = new Set(["oklch(0.205 0 0)", "oklch(0.21 0.006 285.885)", "oklch(0.216 0.006 56.043)", "oklch(0.21 0.034 264.665)", "oklch(0.208 0.042 265.755)"])

const stockLines = [/^@import ["']tw-animate-css["']$/, /^@import ["']shadcn\/tailwind\.css["']$/, /^@custom-variant dark \(&:is\(\.dark \*\)\)$/]

// Takes António's place in the app's main CSS file: imports antonio.css
// at the top, drops the stock theme António replaces, and lists
// what still clashes.
function placeTheme(entry, themeCss) {
  const antonioNames = new Set(declared(themeCss).map((d) => d.name))
  const antonioVariants = new Set(variantsIn(themeCss))
  const css = read(entry)
  const nodes = topLevel(css)
  const kept = []
  const dropped = []
  let accent = null
  for (const node of nodes) {
    if (!node.block && stockLines.some((line) => line.test(node.head))) {
      dropped.push(node.head)
      continue
    }
    if (isStockThemeBlock(node, antonioNames)) {
      const primary = declared(node.body).find((d) => d.name === "--primary")
      if (primary && node.head === ":root" && !stockPrimaries.has(primary.value.replace(/\s+/g, " "))) accent = primary.value
      dropped.push(`${node.head} { ${declared(node.body).length} tokens }`)
      continue
    }
    if (isStarterBody(node)) {
      dropped.push("body { the starter's background, colour and font }")
      continue
    }
    kept.push(node)
  }

  const importLine = `@import "./antonio.css";`
  const hasImport = kept.some((node) => /^@import ["']\.\/antonio\.css["']$/.test(node.head))
  let output = kept.map((node) => node.text).join("")
  const tailwind = /(@import\s+["']tailwindcss["'][^;]*;)/
  // A hand-made antonio.css may have imported tailwindcss itself; the theme
  // file never does, so the main file does it.
  if (!tailwind.test(output)) output = `@import "tailwindcss";\n${output}`
  if (!hasImport) output = output.replace(tailwind, `$1\n${importLine}`)
  output = `${output.replace(/^\s+/, "").replace(/\n{3,}/g, "\n\n").trimEnd()}\n`
  if (output !== css) write(entry, output)

  // What the app still sets that António sets too. The app's CSS comes after
  // antonio.css, so its values win.
  const own = declared(output)
  const clashes = [...new Set(own.map((d) => d.name).filter((name) => antonioNames.has(name)))]
  const variantClashes = [...new Set(variantsIn(output).filter((name) => antonioVariants.has(name)))]
  const wipes = own.filter((d) => /^--[\w-]+-\*$/.test(d.name) && d.value === "initial").map((d) => d.name)
  return { changed: output !== css, hadImport: hasImport, dropped, accent, clashes, variantClashes, wipes }
}

// ---------- the record ----------

function readRecord() {
  return existsSync(at(recordFile)) ? readJson(recordFile) : { files: {} }
}

// The record, antonio-installed.json, keeps three things:
//   files     each António file as the app has it, right after the installer
//             wrote it: a file that no longer matches was edited in the app.
//   upstream  each file as António's registry sent it: when the registry's
//             copy no longer matches, António changed it since.
//   items     the day the app last took each item, so update can say what
//             changed after it.
// Written only when something in it changed, so a run that changed nothing
// leaves no diff.
const sorted = (object) => Object.fromEntries(Object.entries(object).sort(([a], [b]) => a.localeCompare(b)))
function writeRecord(files, itemNames = []) {
  const record = readRecord()
  const keep = (r) => JSON.stringify({ registry: r.registry, files: r.files, upstream: r.upstream, items: r.items })
  const before = keep(record)
  record.registry = registryUrl
  record.files ??= {}
  record.upstream ??= {}
  record.items ??= {}
  for (const file of files) {
    if (!existsSync(at(file.path))) continue
    record.files[file.path] = hash(read(file.path))
    if (file.content !== undefined) record.upstream[file.path] = hash(file.content)
  }
  const today = new Date().toISOString().slice(0, 10)
  for (const name of itemNames) record.items[name] = today
  record.files = sorted(record.files)
  record.upstream = sorted(record.upstream)
  record.items = sorted(record.items)
  if (existsSync(at(recordFile)) && keep(record) === before) return
  record.recorded = new Date().toISOString()
  const { registry, recorded, files: hashes, upstream, items } = record
  write(recordFile, `${JSON.stringify({ registry, recorded, files: hashes, upstream, items }, null, 2)}\n`)
}

// ---------- components.json ----------

function readConfig() {
  return existsSync(at("components.json")) ? readJson("components.json") : null
}

function aliasesOf(config) {
  return { components: "@/components", ui: "@/components/ui", lib: "@/lib", hooks: "@/hooks", utils: "@/lib/utils", ...config?.aliases }
}

// The app path a registry file lands at, as the registry installer puts it.
function localPath(file, config, base, entry) {
  const name = file.path.split("/").pop()
  const target = file.target
  if (/^~\/src\/app\/(antonio|brand)\.css$/.test(target ?? "")) return join(dirname(entry), name)
  if (target?.startsWith("~/")) return target.slice(2)
  const a = aliasesOf(config)
  const onDisk = (alias) => (alias.startsWith("@/") ? base + alias.slice(2) : alias)
  for (const key of ["ui", "components", "lib", "hooks"]) {
    if (target?.startsWith(`@${key}/`)) return `${onDisk(a[key])}/${target.slice(key.length + 2)}`
  }
  if (target) return target
  const folder = { "registry:ui": "ui", "registry:lib": "lib", "registry:hook": "hooks" }[file.type] ?? "components"
  return `${onDisk(a[folder])}/${name}`
}

function asWritten(content, config) {
  const a = aliasesOf(config)
  return content
    .replaceAll("@/components/ui/", `${a.ui}/`)
    .replaceAll("@/components/", `${a.components}/`)
    .replaceAll("@/lib/", `${a.lib}/`)
    .replaceAll("@/hooks/", `${a.hooks}/`)
}

// ---------- imports and exports ----------

function exportsOf(source) {
  const names = new Set()
  for (const match of source.matchAll(/export\s*(?:type\s*)?\{([^}]*)\}/g)) {
    for (const part of match[1].split(",")) {
      const name = part.trim().replace(/^type\s+/, "").split(/\s+as\s+/).pop().trim()
      if (name) names.add(name)
    }
  }
  for (const match of source.matchAll(/export\s+(?:default\s+)?(?:async\s+)?(?:function|const|let|class|type|interface|enum)\s+(\w+)/g)) names.add(match[1])
  return names
}

function sourceFiles(dir, out = []) {
  if (!existsSync(at(dir))) return out
  for (const entry of readdirSync(at(dir))) {
    if (entry === "node_modules" || entry.startsWith(".")) continue
    const path = dir ? `${dir}/${entry}` : entry
    if (statSync(at(path)).isDirectory()) sourceFiles(path, out)
    else if (/\.(tsx?|jsx?|mdx)$/.test(entry)) out.push(path)
  }
  return out
}

// The names the app imports from a module, by file.
function importsFrom(modulePath, files) {
  const found = []
  const escaped = modulePath.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")
  const pattern = new RegExp(`import\\s+(?:type\\s+)?\\{([^}]*)\\}\\s+from\\s+["']${escaped}["']`, "g")
  for (const file of files) {
    const source = read(file)
    for (const match of source.matchAll(pattern)) {
      const names = match[1]
        .split(",")
        .map((part) => part.trim().replace(/^type\s+/, "").split(/\s+as\s+/)[0].trim())
        .filter(Boolean)
      found.push({ file, names })
    }
  }
  return found
}

// ---------- type check ----------

async function typeErrors() {
  if (!existsSync(at("tsconfig.json")) || !existsSync(at("node_modules/typescript"))) return null
  const { output } = await run("npx", ["tsc", "--noEmit", "--pretty", "false"])
  return new Set(output.split("\n").filter((line) => /error TS\d+/.test(line)).map((line) => line.trim()))
}

// ---------- init ----------

// What António needs, checked all at once before anything is written, so
// an app that misses two things hears about both in one run. The same list
// as the Requirements on the site (get-started#requirements).
const requirementsUrl = `${site}/get-started#requirements`

function versionAtLeast(version, [major, minor = 0]) {
  const [a, b] = String(version).split(".").map(Number)
  return a > major || (a === major && b >= minor)
}

function requirementProblems(pkg, base, entry) {
  const problems = []
  if (!versionAtLeast(process.versions.node, [20, 18])) {
    problems.push(`Node 20.18 or newer. This is Node ${process.versions.node}.`)
  }
  const next = majorOf(dependencyVersion(pkg, "next"))
  if (next === null) {
    problems.push("next 15 or newer with the App Router, in package.json. António's pieces are written for it; other frameworks and bundlers are not supported.")
  } else if (next < 15) {
    problems.push(`next 15 or newer. This app has ${dependencyVersion(pkg, "next")}.`)
  } else if (!layoutFile()) {
    problems.push("The App Router: a root layout at app/layout.tsx or src/app/layout.tsx. The pages router alone is not supported.")
  }
  const react = majorOf(dependencyVersion(pkg, "react"))
  if (react === null) problems.push("react 19 in package.json.")
  else if (react < 19) problems.push(`react 19. This app has ${dependencyVersion(pkg, "react")}.`)
  const tailwind = majorOf(dependencyVersion(pkg, "tailwindcss"))
  if (tailwind !== 4) problems.push(`tailwindcss 4 in package.json. This app has ${dependencyVersion(pkg, "tailwindcss") ?? "none"}.`)
  if (!existsSync(at("tsconfig.json"))) problems.push("TypeScript: a tsconfig.json. The pieces are .tsx files.")
  else if (base === null) problems.push('The "@/" import alias. In tsconfig.json, under compilerOptions: "paths": { "@/*": ["./src/*"] } (or "./*" without a src folder).')
  if (tailwind === 4 && !entry) problems.push('A CSS file with @import "tailwindcss" (like src/app/globals.css). António\'s theme is imported from there.')
  return problems
}

async function init() {
  const pkg = packageJson()
  say("Setting up António\n")

  // 1. What the app is: every requirement, checked before anything is written.
  const base = baseDir()
  let config = readConfig()
  const entry = cssEntry(config)
  const problems = requirementProblems(pkg, base, entry)
  if (problems.length) {
    stop(
      `Nothing was written. This app is missing what António needs:\n${problems.map((line) => `  - ${line}`).join("\n")}\n\nEvery requirement, and how to start a new app that has them: ${requirementsUrl}`
    )
  }
  const next = majorOf(dependencyVersion(pkg, "next"))
  const fresh = !config
  step(`Found the app, its main CSS file ${entry}${fresh ? "" : " and its components.json"}`)

  // 2. components.json: written when there is none; else only the registry is added.
  if (fresh) {
    config = {
      $schema: "https://ui.shadcn.com/schema.json",
      style: "base-nova",
      rsc: Boolean(next),
      tsx: existsSync(at("tsconfig.json")),
      tailwind: { config: "", css: entry, baseColor: "neutral", cssVariables: true, prefix: "" },
      iconLibrary: "lucide",
      rtl: false,
      aliases: { components: "@/components", utils: "@/lib/utils", ui: "@/components/ui", lib: "@/lib", hooks: "@/hooks" },
      registries: { "@antonio": registryUrl },
    }
    write("components.json", `${JSON.stringify(config, null, 2)}\n`)
    step("Wrote components.json")
  } else {
    config.registries ??= {}
    const pointsAtTheme = config.tailwind?.css !== entry
    if (config.registries["@antonio"] !== registryUrl || pointsAtTheme) {
      config.registries["@antonio"] = registryUrl
      if (pointsAtTheme) config.tailwind = { ...config.tailwind, css: entry }
      write("components.json", `${JSON.stringify(config, null, 2)}\n`)
      step(pointsAtTheme ? `components.json now names ${entry} as the main CSS file` : "Connected the António registry in components.json")
    } else step("The António registry is already connected")
    if (config.style && !String(config.style).startsWith("base")) {
      note(`This app's other pieces are on the ${config.style} style; they stay as they are. António's pieces accept asChild too.`)
    }
  }

  // 3. The packages the theme imports.
  const missing = ["tw-animate-css", "shadcn", "cn"].filter((name) => !dependencyVersion(pkg, name))
  if (missing.length) {
    const pm = packageManager()
    await mustRun(`Installing what the theme imports, with ${pm.name}: ${missing.join(", ")}`, pm.name, [...pm.add, ...missing])
  }

  // 4. The fonts, once: Inter on --font-sans and Geist Mono on
  // --font-geist-mono in the root layout.
  await addFont()

  // 5. The theme: its own file, imported once.
  await writeTheme(config, entry)

  // 6. The cn helper, if the app has none.
  const utils = `${base}lib/utils.ts`
  if (!existsSync(at(utils)) && !existsSync(at(utils.replace(/\.ts$/, ".js")))) {
    write(utils, 'export { cn } from "cn"\n')
    step(`Wrote ${utils}`)
  }

  // 7. The check, so an update can tell an António file from the app's own work.
  await writeCheck()

  finish("Done. Add a piece next: antonio-ui add button")
}

async function writeTheme(config, entry) {
  const theme = await fetchItem("antonio-theme")
  const file = theme.files.find((f) => f.path.endsWith("antonio.css"))
  const path = localPath(file, config, baseDir() ?? "", entry)
  const before = existsSync(at(path)) ? read(path) : null
  write(path, file.content)
  step(before === null ? `Wrote the theme to ${path}` : before === file.content ? `The theme in ${path} is current` : `Updated the theme in ${path}`)
  writeRecord([{ path, content: normal(file.content) }], ["antonio-theme"])

  const placed = placeTheme(entry, file.content)
  if (!placed.hadImport) note(`${entry} imports it, at the top`)
  if (placed.dropped.length) {
    note(`Took out the stock theme António replaces, from ${entry}:`)
    for (const line of placed.dropped) note(`  ${line}`)
  }
  if (placed.accent) {
    attention.push(
      `Your accent was --primary: ${placed.accent}. To keep it: antonio-ui add brand, then set --brand to it in brand.css.`
    )
  }
  if (placed.wipes.length) {
    attention.push(
      `${entry} sets ${placed.wipes.map((name) => `${name}: initial`).join(", ")}. That clears every name it covers, António's included, so pieces lose their colours. Remove the line; list your own names after it if you need them.`
    )
  }
  if (placed.clashes.length) {
    attention.push(
      `Your CSS sets ${placed.clashes.length} name${placed.clashes.length === 1 ? "" : "s"} António sets too, and yours win since they come after antonio.css: ${placed.clashes.join(", ")}. António's pieces will read your values. Rename yours to keep António's look; an accent belongs in brand.css (antonio-ui add brand).`
    )
  }
  if (placed.variantClashes.length) {
    attention.push(`Your CSS defines its own ${placed.variantClashes.map((name) => `${name}:`).join(" and ")} variant, which replaces António's. Remove it unless you mean to.`)
  }
}

// The fonts: Inter on --font-sans for text and Geist Mono on
// --font-geist-mono for code, each one import line, one const and its
// variable on <html>, beside whatever the layout already has. Inter is
// served from the app itself: its file (the variable Latin cut, about
// 100 KB, SIL OFL 1.1) goes in fonts/ beside the root layout and loads
// through next/font/local, since a shared font host strips the character
// sets the theme switches on (open digits, tailed l). A font the layout
// already loads is left alone, so running again changes nothing; Inter
// still loaded from Google gets a note on how to move it.
// Without them the theme falls back to the system's own sans and mono.
const fonts = [
  { name: "Inter", call: "Inter", local: "inter", variable: "--font-sans", file: "InterVariable.woff2" },
  { name: "Geist Mono", call: "Geist_Mono", local: "geistMono", variable: "--font-geist-mono" },
]

async function addFont() {
  const layout = layoutFile()
  if (!layout) return note("No root layout found: load Inter on --font-sans and Geist Mono on --font-geist-mono yourself.")
  let source = read(layout)
  if (/\bInter\s*\(/.test(source) && /from\s+["']next\/font\/google["']/.test(source) && /\bInter\b[^\n]*next\/font\/google|import\s*\{[^}]*\bInter\b[^}]*\}\s*from\s*["']next\/font\/google/.test(source)) {
    attention.push(
      `${layout} loads Inter from Google, which strips the character sets António switches on (open digits, tailed l), so stock letters show. To serve it from the app: save ${site}/fonts/InterVariable.woff2 as fonts/InterVariable.woff2 beside the layout, then load it with localFont({ src: "./fonts/InterVariable.woff2", variable: "--font-sans", weight: "100 900" }) from next/font/local in place of Inter(...).`
    )
  }
  const wanted = fonts.filter(({ call, variable }) => !new RegExp(`\\b${call}\\b`).test(source) && !source.includes(`"${variable}"`))
  if (wanted.length === 0) return step("The fonts are already in the root layout")
  const html = source.match(/<html\b[^>]*>/)
  if (!html) return attention.push(`${layout} has no <html> element: load ${wanted.map(({ name, variable }) => `${name} on ${variable}`).join(" and ")} there yourself.`)
  const local = wanted.filter(({ file }) => file)
  for (const { file } of local) {
    const target = join(dirname(layout), "fonts", file)
    if (existsSync(at(target))) continue
    const url = `${site}/fonts/${file}`
    let response
    try {
      response = await fetch(url)
    } catch (error) {
      stop(`Could not fetch the font at ${url}: ${error.message}`)
    }
    if (!response.ok) stop(`António's site answered ${response.status} for ${url}.`)
    mkdirSync(dirname(at(target)), { recursive: true })
    writeFileSync(at(target), Buffer.from(await response.arrayBuffer()))
    step(`Wrote ${target}`)
  }
  const google = wanted.filter(({ file }) => !file)
  const variables = wanted.map(({ local }) => `\${${local}.variable}`).join(" ")
  let tag = html[0]
  const literal = tag.match(/className="([^"]*)"/)
  const template = tag.match(/className=\{`([^`]*)`\}/)
  const expression = tag.match(/className=\{([^}]*(?:\([^)]*\))?[^}]*)\}/)
  if (literal) tag = tag.replace(literal[0], `className={\`${variables} ${literal[1]}\`}`)
  else if (template) tag = tag.replace(template[0], `className={\`${variables} ${template[1]}\`}`)
  else if (expression) tag = tag.replace(expression[0], `className={\`${variables} \${${expression[1]}}\`}`)
  else tag = tag.replace(/<html\b/, `<html className={\`${variables}\`}`)
  source = source.replace(html[0], tag)
  const imports = [...source.matchAll(/^import[^;]*;?\s*$/gm)]
  const last = imports.at(-1)
  const end = last ? last.index + last[0].length : 0
  const semi = /;\s*$/m.test(last?.[0] ?? ";") ? ";" : ""
  const lines = [
    ...(google.length ? [`import { ${google.map(({ call }) => call).join(", ")} } from "next/font/google"${semi}`] : []),
    ...(local.length && !/\blocalFont\b/.test(source) ? [`import localFont from "next/font/local"${semi}`] : []),
    "",
    ...local.map(({ local, variable, file }) => `const ${local} = localFont({ src: "./fonts/${file}", variable: "${variable}", weight: "100 900" })${semi}`),
    ...google.map(({ call, local, variable }) => `const ${local} = ${call}({ subsets: ["latin"], variable: "${variable}" })${semi}`),
  ]
  source = `${source.slice(0, end)}\n${lines.join("\n")}\n${source.slice(end)}`
  write(layout, source)
  step(`Added ${wanted.map(({ name }) => name).join(" and ")} to ${layout}`)
}

async function writeCheck() {
  const item = await fetchItem("antonio-check")
  const file = item.files[0]
  const path = file.target.replace(/^~\//, "")
  const before = existsSync(at(path)) ? read(path) : null
  if (before !== file.content) write(path, file.content)
  step(before === null ? `Wrote the update check to ${path}` : before === file.content ? "The update check is current" : `Updated the update check in ${path}`)
}

async function writeBrand(config, entry, look) {
  // Beside the app's main CSS file, where antonio.css is.
  const path = join(dirname(entry), "brand.css")
  if (look) {
    // Worked out from the inputs: the whole file, Day and Night.
    let theme
    try {
      theme = generateTheme(look)
    } catch (error) {
      stop(`António could not make that theme: ${error.message}.`)
    }
    const content = brandCss(theme)
    const before = existsSync(at(path)) ? read(path) : null
    const made = before === null || /^\/\* Made by: antonio-ui add brand/.test(before)
    if (before !== null && normal(before) !== normal(content) && !made && !look.yes) {
      stop(`${path} is yours and was written by hand. To replace it with the worked out one, run the same line with --yes.`)
    }
    if (before === null || normal(before) !== normal(content)) write(path, content)
    step(before === null ? `Wrote ${path}` : normal(before) === normal(content) ? `${path} is already this theme` : `Replaced ${path}`)
    const { accent, base, contrast, page } = theme.inputs
    note(`Accent ${accent ?? "António's ink"}, ${base} greys, ${contrast} contrast`)
    if (accent) note(`Day Primary ${theme.day.primary} with ${theme.day["primary-foreground"]} words, Night ${theme.night.primary} with ${theme.night["primary-foreground"]}`)
    if (accent && look.accent && theme.day.primary.toLowerCase() !== accent.toLowerCase()) note(`Day uses ${theme.day.primary}, the nearest to ${accent} that reads at 4.5:1 on the page`)
    if (page) note(`Page ${theme.day.background} by Day, ${theme.night.background} by Night: cards, menus, the app frame and every word follow it`)
    note(`${theme.checks.length} contrast checks pass, Day and Night`)
  } else if (existsSync(at(path))) step(`${path} is yours and stays as it is`)
  else {
    const item = await fetchItem("antonio-brand")
    write(path, item.files[0].content)
    step(`Wrote ${path}: set --brand and --brand-foreground there, Day and Night`)
  }
  const css = read(entry)
  if (!/@import\s+["']\.\/brand\.css["']/.test(css)) {
    const after = /(@import\s+["']\.\/antonio\.css["'];)/
    write(entry, after.test(css) ? css.replace(after, `$1\n@import "./brand.css";`) : `${css.trimEnd()}\n@import "./brand.css";\n`)
    note(`${entry} imports it right after antonio.css`)
  }
}

// The agent skill, as the site serves it at /skill.md. It is António's file:
// adding it again brings the current version.
const skillPath = ".claude/skills/antonio/SKILL.md"
async function writeSkill() {
  const url = `${site}/skill.md`
  let response
  try {
    response = await fetch(url)
  } catch (error) {
    stop(`Could not reach ${url}: ${error.message}`)
  }
  if (!response.ok) stop(`António's site answered ${response.status} for ${url}.`)
  const content = await response.text()
  const before = existsSync(at(skillPath)) ? read(skillPath) : null
  if (before !== content) write(skillPath, content)
  step(before === null ? `Wrote the agent skill to ${skillPath}` : before === content ? "The agent skill is current" : `Updated the agent skill in ${skillPath}`)
}

// ---------- add ----------

// Every file adding these items writes: the items and what they bring, as
// the app will have them.
async function collect(wanted, config, base, entry) {
  const files = []
  const pictures = new Set()
  const seen = new Set()
  const queue = [...wanted]
  while (queue.length) {
    const name = queue.shift()
    if (seen.has(name) || name === "antonio-theme" || name === "antonio-font") continue
    seen.add(name)
    const item = await fetchItem(name)
    for (const file of item.files ?? []) files.push({ item: name, path: localPath(file, config, base, entry), content: normal(asWritten(file.content, config)) })
    for (const path of item.meta?.assets ?? []) pictures.add(path)
    for (const dep of item.registryDependencies ?? []) if (dep.startsWith("@antonio/")) queue.push(dep.replace(/^@antonio\//, ""))
  }
  return { files, items: [...seen], pictures: [...pictures] }
}

// Where one António file stands in the app:
//   new       not in the app yet
//   current   the same as António's copy, or as António wrote it with
//             nothing changed on either side since
//   behind    António changed it since, and the app did not
//   edited    the app changed it since António wrote it
//   unknown   different from António's copy, with no record of what António
//             wrote: an edit cannot be told from an update
function statusOf(file, record) {
  if (!existsSync(at(file.path))) return "new"
  const local = normal(read(file.path))
  if (local === file.content) return "current"
  const mine = record.files?.[file.path]
  if (!mine) return "unknown"
  if (hash(local) !== mine) return "edited"
  const sent = record.upstream?.[file.path]
  if (sent && sent === hash(file.content)) return "current"
  return "behind"
}

// A copy of each file in .antonio-backup/<time>/, before it is replaced. A
// dot folder, so the type check and the build leave the copies alone.
function backUp(paths) {
  if (!paths.length) return null
  const folder = `.antonio-backup/${new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-")}`
  for (const path of paths) {
    if (!existsSync(at(path))) continue
    mkdirSync(dirname(at(`${folder}/${path}`)), { recursive: true })
    copyFileSync(at(path), at(`${folder}/${path}`))
  }
  return folder
}

// The pictures a block shows (its meta.assets, paths on António's site),
// fetched and written to the app's public folder at the same path. A
// picture the app already has is left alone: it may be the app's own.
function missingPictures(paths) {
  return paths.filter((path) => !existsSync(at(join("public", path))))
}
async function writePictures(paths) {
  const missing = missingPictures(paths)
  if (!missing.length) return
  for (const path of missing) {
    let response
    try {
      response = await fetch(`${site}${path}`)
    } catch (error) {
      stop(`Could not fetch the picture ${site}${path}: ${error.message}`)
    }
    if (!response.ok) stop(`António's site answered ${response.status} for the picture ${site}${path}.`)
    write(join("public", path), Buffer.from(await response.arrayBuffer()))
  }
  const folders = [...new Set(missing.map((path) => join("public", dirname(path))))]
  step(`Added ${missing.length} picture${missing.length === 1 ? "" : "s"} to ${folders.join(", ")}`)
}

// Writes the items through the registry installer, which also adds their
// dependencies with the app's own package manager, then records what it
// wrote and type checks the app before and after.
async function writeItems(wanted, collected, label = "Fetching and writing the files") {
  const before = await typeErrors()
  const was = new Map(collected.files.map((file) => [file.path, existsSync(at(file.path)) ? normal(read(file.path)) : null]))
  await mustRun(label, "npx", ["--yes", installer, "add", ...wanted.map((name) => `@antonio/${name}`), "--yes", "--overwrite"])
  // A file the installer left as it was, still unlike António's copy, was not
  // written (the app's components.json points at another registry, say): it
  // is not recorded as António's latest.
  const unwritten = collected.files.filter((file) => {
    const now = existsSync(at(file.path)) ? normal(read(file.path)) : null
    return now !== file.content && now === was.get(file.path)
  })
  if (unwritten.length) {
    attention.push(
      `${unwritten.length} file${unwritten.length === 1 ? " was" : "s were"} not written, so ${unwritten.length === 1 ? "it stays" : "they stay"} as before: ${unwritten.map((file) => file.path).join(", ")}. Check that components.json's "@antonio" registry is ${registryUrl}.`
    )
  }
  writeRecord(
    collected.files.filter((file) => !unwritten.includes(file)),
    collected.items
  )
  step(`Recorded ${collected.files.length} António file${collected.files.length === 1 ? "" : "s"} in ${recordFile}`)
  await writePictures(collected.pictures ?? [])

  const after = before && (await typeErrors())
  if (after) {
    const added = [...after].filter((line) => !before.has(line))
    if (added.length) {
      attention.push(
        `The type check found ${added.length} new error${added.length === 1 ? "" : "s"}:\n${added
          .slice(0, 20)
          .map((line) => `      ${line}`)
          .join("\n")}${added.length > 20 ? `\n      and ${added.length - 20} more` : ""}`
      )
    } else step("Type check: nothing new")
  }
}

async function add(names, replace, look) {
  packageJson()
  // The skill needs no setup, so it comes first, and alone it is all there is to do.
  if (names.includes("skill")) {
    await writeSkill()
    names = names.filter((name) => name !== "skill")
    if (!names.length) return finish("Done. Agents that read .claude/skills now build the António way.")
  }
  const config = readConfig()
  if (!config?.registries?.["@antonio"]) stop("This app is not set up for António yet. Run antonio-ui init first.")
  const entry = cssEntry(config)
  const base = baseDir() ?? ""
  // add pack reading: every piece and block in the pack, as one item.
  let label = names.join(", ")
  if (names[0] === "pack") {
    if (names.length === 1) stop("Name the pack, like: antonio-ui add pack reading. antonio-ui list shows them.")
    label = `the ${names.slice(1).join(" and ")} pack${names.length > 2 ? "s" : ""}`
    names = names.slice(1).map((pack) => `antonio-pack-${pack}`)
  }
  say(`Adding ${label}\n`)
  names = await currentNames(names)

  // The special items.
  const wanted = []
  for (const raw of names) {
    const name = itemName(raw)
    if (name === "antonio-theme") await writeTheme(config, entry)
    else if (name === "antonio-brand") await writeBrand(config, entry, look)
    else if (name === "antonio-check") await writeCheck()
    else if (name === "antonio-font") await addFont()
    else if (name === "antonio-all" || name.startsWith("antonio-pack-")) {
      const all = await fetchItem(name)
      for (const dep of all.registryDependencies ?? []) {
        const depName = dep.replace(/^@antonio\//, "")
        if (depName !== "antonio-theme") wanted.push(depName)
      }
    } else wanted.push(name)
  }
  if (!wanted.length) return finish("Done.")

  const collected = await collect(wanted, config, base, entry)
  const { files } = collected

  // Look before writing.
  const record = readRecord()
  const app = sourceFiles(base.replace(/\/$/, "")).filter((file) => !files.some((f) => f.path === file))
  const foreign = []
  const edited = []
  const breaks = []
  let fresh = 0
  let updates = 0
  for (const file of files) {
    const status = statusOf(file, record)
    if (status === "new") fresh++
    if (status === "new" || status === "current") continue
    if (status === "behind") updates++
    else if (status === "edited") edited.push(file.path)
    else foreign.push(file.path)

    const modulePath = `@/${file.path.slice(base.length).replace(/\.(tsx?|jsx?)$/, "")}`
    const offered = exportsOf(file.content)
    for (const use of importsFrom(modulePath, app)) {
      const lost = use.names.filter((name) => !offered.has(name))
      if (lost.length) breaks.push(`${use.file} imports ${lost.join(", ")} from ${modulePath}, which António's ${file.item} does not export`)
    }
  }

  step(`${files.length} file${files.length === 1 ? "" : "s"}: ${fresh} new, ${updates} António update${updates === 1 ? "" : "s"}, ${files.length - fresh - updates - foreign.length - edited.length} already current`)
  if (edited.length || foreign.length || breaks.length) {
    if (edited.length) {
      say("\nEdited in this app since António wrote them (adding would lose that work):")
      for (const path of edited) note(path)
    }
    if (foreign.length) {
      say("\nNot António's (the app's own, or a stock copy): adding would replace them:")
      for (const path of foreign) note(path)
    }
    if (breaks.length) {
      say("\nImports that would break:")
      for (const line of breaks) note(line)
    }
    if (!replace) {
      if (edited.length) {
        say("\nNothing was written. Move any edit into a file of the app's own that wraps or composes the piece,")
        say("or, to replace these files with António's anyway, run the same command with --replace.")
      } else {
        say("\nNothing was written. These are stock copies or the app's own files; to swap them for António's,")
        say("run the same command with --replace.")
      }
      process.exit(1)
    }
    const folder = backUp([...edited, ...foreign])
    say(`\n--replace: replacing them.${folder ? ` The app's copies are kept in ${folder}.` : ""}`)
  }

  await writeItems(wanted, collected)
  finish("Done.")
}

// ---------- update ----------

const width = Math.min(process.stdout.columns || 88, 100)

// Words wrapped to the terminal, the first line after a label column.
function wrapped(label, text, column) {
  const room = Math.max(width - column, 32)
  const lines = []
  let line = ""
  // Split on plain spaces only: a no-break space holds a command together.
  for (const word of text.split(/[ \t\n]+/)) {
    if (line && line.length + word.length + 1 > room) {
      lines.push(line)
      line = word
    } else line = line ? `${line} ${word}` : word
  }
  if (line) lines.push(line)
  return lines.map((text, i) => `${(i === 0 ? label : "").padEnd(column)}${text}`)
}

const plain = (text) => text.replace(/`([^`]+)`/g, "$1")
const list = (names) => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`)
const sentence = (text) => text.replace(/^[a-z]/, (letter) => letter.toUpperCase())
const shortDate = (date) => {
  const [, month, day] = date.split("-").map(Number)
  return `${day} ${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][month - 1]}`
}

// What changed in an item since the app took it, from the registry's notes.
function changesSince(item, since) {
  const all = item.meta?.changes ?? []
  if (!since) return { lines: all.slice(0, 2), known: false }
  return { lines: all.filter((change) => change.date >= since), known: true }
}

// Items the app keeps as its own, or that are only a list of others.
const notUpdated = new Set(["antonio-brand", "antonio-all", "antonio-font"])

async function update(names, { replace, yes, check }) {
  packageJson()
  const config = readConfig()
  if (!config?.registries?.["@antonio"]) stop("This app is not set up for António yet. Run antonio-ui init first.")
  const entry = cssEntry(config)
  const base = baseDir() ?? ""
  const record = readRecord()
  const index = await fetchItem("registry")

  // The António items in this app: those with a file here.
  const present = index.items.filter(
    (item) => !notUpdated.has(item.name) && item.files?.some((file) => entry !== null || !file.target?.startsWith("~/src/app/") ? existsSync(at(localPath(file, config, base, entry))) : false)
  )
  const asked = names.map(itemName)
  for (const name of asked) {
    if (!present.some((item) => item.name === name)) stop(`${name} is not in this app. To add it: antonio-ui add ${name}`)
  }
  const looked = asked.length ? present.filter((item) => asked.includes(item.name)) : present

  const items = []
  for (let i = 0; i < looked.length; i += 8) items.push(...(await Promise.all(looked.slice(i, i + 8).map((item) => fetchItem(item.name)))))
  const release = items.find((item) => item.meta?.release)?.meta.release

  const rows = []
  for (const item of items) {
    const files = (item.files ?? []).map((file) => ({
      path: localPath(file, config, base, entry),
      content: normal(item.name === "antonio-theme" ? file.content : asWritten(file.content, config)),
    }))
    const statuses = files.map((file) => ({ ...file, status: statusOf(file, record) }))
    const worst = ["edited", "unknown", "behind", "new"].find((status) => statuses.some((file) => file.status === status)) ?? "current"
    rows.push({ item, status: worst === "new" ? "behind" : worst, files: statuses })
  }
  const by = (status) => rows.filter((row) => row.status === status)
  const behind = by("behind")
  const edited = by("edited")
  const unknown = by("unknown")

  // An item is held back when adding it would also replace a file of
  // another item that the app edited (it brings that item with it).
  const replacing = new Set(replace ? [...edited, ...unknown].map((row) => row.item.name) : [])
  const held = []
  const ready = []
  for (const row of behind) {
    if (row.item.name === "antonio-theme") {
      ready.push(row)
      continue
    }
    const { files } = await collect([row.item.name], config, base, entry)
    const blocking = files.filter((file) => !replacing.has(file.item) && ["edited", "unknown"].includes(statusOf(file, record)))
    if (blocking.length) held.push({ ...row, because: [...new Map(blocking.map((file) => [file.item, statusOf(file, record)])).entries()] })
    else ready.push(row)
  }
  const titleOf = (name) => rows.find((row) => row.item.name === name)?.item.title ?? name

  // The report.
  const column = Math.min(Math.max(...rows.map((row) => row.item.title.length), 8) + 6, 26)
  say(`António update\n`)
  step(`Checked ${rows.length} António item${rows.length === 1 ? "" : "s"} in this app against António${release ? ` ${release}` : ""}`)

  if (ready.length) {
    say(`\n  Ready to update: ${ready.length}`)
    for (const row of ready) {
      const { lines, known } = changesSince(row.item, record.items?.[row.item.name])
      if (!lines.length) {
        say(`    ${row.item.title.padEnd(column - 4)}Small fixes, nothing to note`)
        continue
      }
      lines.forEach((change, i) => {
        const text = `${change.kind === "Breaking" ? "Breaking: " : ""}${plain(sentence(change.text))}`
        const [first, ...more] = wrapped("", text, column + 8)
        say(`${(i === 0 ? `    ${row.item.title}` : "").padEnd(column)}${(i > 0 && lines[i - 1].date === change.date ? "" : shortDate(change.date)).padEnd(8)}${first.trimStart()}`)
        for (const line of more) say(line)
      })
      if (!known) say(`${"".padEnd(column + 8)}(the latest notes: there is no record of when this app took it)`)
    }
  }
  if (held.length) {
    say(`\n  Waiting on another piece: ${held.length}`)
    for (const row of held) {
      for (const line of wrapped(`    ${row.item.title}`, `It brings ${list(row.because.map(([name, status]) => `${titleOf(name)} (${status === "edited" ? "edited here" : "no record"})`))} with it, so it waits until ${row.because.length === 1 ? "that is" : "those are"} sorted.`, column)) say(line)
    }
  }
  if (edited.length) {
    say(`\n  Edited in this app${replace ? ", replaced (your copies are kept)" : ", left as they are"}: ${edited.length}`)
    for (const row of edited) {
      const changed = row.files.filter((file) => file.status === "edited").map((file) => file.path)
      const upstream = record.upstream ? row.files.some((file) => file.status === "edited" && record.upstream[file.path] && record.upstream[file.path] !== hash(file.content)) : null
      for (const line of wrapped(`    ${row.item.title}`, `${changed.join(", ")}${upstream ? ". António changed it too." : upstream === false ? ". António has not changed it since." : ""}`, column)) say(line)
    }
    if (!replace) {
      say("")
      for (const line of wrapped("", "To keep an edit through updates, move it into a file of the app's own that wraps or composes the piece. To take António's file anyway: antonio-ui update <name> --replace. Your copy is kept in .antonio-backup/ first.", 4)) say(line)
    }
  }
  if (unknown.length) {
    say(`\n  Different from António's, with no record of what António wrote: ${unknown.length}`)
    for (const row of unknown) {
      const paths = row.files.filter((file) => file.status === "unknown").map((file) => file.path)
      for (const line of wrapped(`    ${row.item.title}`, paths.join(", "), column)) say(line)
    }
    if (!replace) {
      say("")
      for (const line of wrapped("", "These were added before the installer kept a record, or by hand, so an edit cannot be told from an update. If the app never edited them: antonio-ui update --replace. Your copies are kept in .antonio-backup/ first.", 4)) say(line)
    }
  }
  const current = by("current").length
  if (current) say(`\n  Current: ${current}`)

  // Pictures a block in the app shows but the app is missing (blocks added
  // before the installer brought them). Adding one never replaces anything.
  const pictures = missingPictures([...new Set(items.flatMap((item) => item.meta?.assets ?? []))])
  if (pictures.length) {
    if (check) say(`\n  Missing pictures: ${pictures.length}, added on the next antonio-ui update`)
    else {
      say("")
      await writePictures(pictures)
    }
  }

  const toWrite = [...ready, ...(replace ? [...edited, ...unknown] : [])]
  if (!toWrite.length) {
    say(behind.length || edited.length || unknown.length ? "\nNothing to update on its own." : "\nEverything is current.")
    return logStream?.end()
  }
  if (check) {
    say(`\n${toWrite.length} to update. Nothing was written: run antonio-ui update to update them.`)
    return logStream?.end()
  }
  const breaking = ready.some((row) => changesSince(row.item, record.items?.[row.item.name]).lines.some((change) => change.kind === "Breaking"))
  const question = `\nUpdate ${toWrite.length === 1 ? toWrite[0].item.title : `these ${toWrite.length}`}?${breaking ? " Breaking changes are listed above: the type check after the update shows what they touch." : ""}`
  if (!yes) {
    if (!process.stdin.isTTY) {
      say(`${question}\nRun antonio-ui update --yes to update them.`)
      return logStream?.end()
    }
    const prompt = createInterface({ input: process.stdin, output: process.stdout })
    const answer = (await prompt.question(`${question} (Y/n) `)).trim().toLowerCase()
    prompt.close()
    if (answer && !["y", "yes"].includes(answer)) {
      say("Nothing was written.")
      return logStream?.end()
    }
  }
  say("")

  const theme = toWrite.find((row) => row.item.name === "antonio-theme")
  const pieces = toWrite.filter((row) => row !== theme).map((row) => row.item.name)
  const folder = replace ? backUp([...edited, ...unknown].flatMap((row) => row.files.filter((file) => ["edited", "unknown"].includes(file.status)).map((file) => file.path))) : null
  if (folder) step(`Kept the app's copies in ${folder}`)
  if (theme) await writeTheme(config, entry)
  if (pieces.length) await writeItems(pieces, await collect(pieces, config, base, entry), `Updating ${pieces.map(titleOf).join(", ")}`)
  finish(`Updated ${toWrite.length}: ${toWrite.map((row) => row.item.title).join(", ")}.`, { night: false })
}

function finish(done, { night = true } = {}) {
  if (attention.length) {
    say("\nNeeds your eye:")
    for (const line of attention) say(`  - ${line}`)
  }
  say(`\n${done}`)
  if (night) say("Night: put the dark class on <html> (class=\"dark\"). Day is the default.")
  logStream?.end()
}

// ---------- check ----------

// antonio-ui check reads the app's own files against António's rules and
// says where they break: the file and line, the rule, and how to fix it. It
// never writes. Two kinds of finding:
//   breaks        the theme's rules, read exactly: a colour, size, radius,
//                 weight or curve that does not come from a token, an icon
//                 from outside António, a dash, a token the app sets over
//                 António's, an António file edited in the app. The check
//                 exits 1 when there is one, so it can run before a merge.
//   worth a look  the composition rules (António's Patterns rules) that code
//                 can only hint at: a box inside a box, too many actions in
//                 the top row, too many metrics or columns, an edit control
//                 in every row, a dash in an empty cell, a page without its
//                 top row, a reading piece on a page that is not a reading
//                 page; and the type and surface rules: more than one
//                 display line on a page, a size off the type ladder,
//                 display type or a figure at 500, a name or value in the
//                 muted grey, two signals on one box (an edge and a shadow,
//                 or a fill and an edge); and words and behaviour: a button
//                 that does not name its action, two filled buttons in one
//                 view, a window inside a window, a size that changes on
//                 hover, a coloured stripe down a box. Shown, never failing.
// The rest of the Patterns rules need eyes, not a check; the report names them.
// António's own files (its record, components/ui, the icons, antonio.css)
// and brand.css are left out of the theme rules: they are where the tokens
// and the accent live. A line is skipped on purpose with a comment on it or
// the line above: antonio-check-ignore <rule>: why
// The composition rules read the app's code with the app's own TypeScript;
// without it they are skipped, and the report says so.

const rulesUrl = `${site}/patterns/rules`

// Each rule: its name in the report and how to fix it. Ids are what an
// ignore comment and --json name.
const checkRules = {
  colour: { kind: "break", name: "Colours come from the theme", fix: "Use a token class (bg-background, text-muted-foreground, border-border, bg-destructive/10 with text-destructive-ink) or var(--token). The app's own accent goes in brand.css as --brand. Never pure black or white." },
  value: { kind: "break", name: "No one-off values", fix: "A bracketed colour, radius, shadow, font, duration or curve: use the theme's (rounded-md, shadow-paper, duration-quick, ease-drum), or a bracket that only reads a token, like bg-(--brand)." },
  size: { kind: "break", name: "Sizes from the scale", fix: "A pixel or rem size in brackets: use a spacing step (h-7, w-80) or a size token (h-(--size-row)). 1px hairlines are fine." },
  spacing: { kind: "break", name: "Spacing on the 4px steps", fix: "Padding, margin and gaps step 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48 and 64px: classes 0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 16. Nothing between." },
  motion: { kind: "break", name: "Motion on the theme's variables", fix: "Use duration-overlay (100ms), duration-quick (150ms) or duration-move (300ms), not a number step." },
  weight: { kind: "break", name: "Two weights", fix: "Use font-normal (400) or font-medium (500)." },
  icons: { kind: "break", name: "Icons from António", fix: 'Import icons from "@/components/icons" (npx antonio-ui add icons). A missing icon is a gap: log it in ANTONIO-GAPS.md.' },
  dashes: { kind: "break", name: "No em or en dashes", fix: "Use a comma, colon, full stop or hyphen." },
  theme: { kind: "break", name: "António's tokens stay António's", fix: "The app's CSS sets a name antonio.css sets, and the app's value wins. Rename yours; the accent belongs in brand.css (npx antonio-ui add brand)." },
  edited: { kind: "break", name: "António files stay as António wrote them", fix: "Move the change into a file of the app's own that wraps or composes the piece, then npx antonio-ui update <name> --replace. A missing prop is a gap: log it in ANTONIO-GAPS.md." },
  "brand-contrast": { kind: "break", name: "The brand file passes contrast", fix: "A pair in brand.css is under its minimum, so words or marks in the brand colour are hard to read. Deepen the Day colour or lighten the Night one, or let António work it out: npx antonio-ui add brand --accent \"#yourcolour\" --yes, with --page \"#yourpage\" if the page has a colour." },
  "brand-unread": { kind: "look", name: "A brand colour the check could not read", fix: "The check reads hex, rgb(), oklch() and var(). Write the colour one of those ways so its contrast can be checked." },
  "brand-page": { kind: "look", name: "The app frame does not follow the page colour", fix: "App Shell stands on --sheet and --sidebar, so --background alone changes nothing inside it. Let António work every surface out from the page: npx antonio-ui add brand --page \"#yourpage\" --yes (with --accent as well, if the app has one)." },
  "app-colours": { kind: "look", name: "Colours of the app's own", fix: "Tokens the app names in its own CSS. Fine for what António has no token for, such as categories; an accent belongs in brand.css, and every one needs a Night value too." },
  boxes: { kind: "look", rule: "Sections, not boxes", name: "A box inside a box", fix: 'A plain Card inside a Card is a section on its own: drop look="box" or look="paper" from the inner one. On António before 5.0, give it look="section".' },
  "by-hand": { kind: "look", rule: "Space by relationship", name: "A page spaced by hand", fix: "Page Column's parts and Site Column set the gaps, widths and type for their kind of page. Drop the gap, padding, width and text classes; for another rhythm, use another column." },
  "no-mood": { kind: "look", name: "A reading piece on a page that is not a reading page", fix: "It takes its type and gaps from the page, so here it reads at an app's sizes (body 13px, not 17px). Put the page's content in <ReadingColumn bare>, which adds the register and the widths to a frame of your own and nothing else, or set data-register=\"reading\" on the frame. If an app's sizes are what you want, say so with an ignore comment." },
  actions: { kind: "look", rule: "One primary action, at most two others", name: "Too much in the top row", fix: "One primary and at most two secondary actions; the rest go in more. A destructive action always goes in more." },
  metrics: { kind: "look", rule: "Metrics earn their place", name: "More than four metrics", fix: "Keep the metrics whose number changes a decision on this screen, four at most, and none that repeat a total." },
  columns: { kind: "look", rule: "Columns fit the panel", name: "More than seven columns shown", fix: "Order by priority and keep the rest under Columns with defaultHidden; pinFirst keeps the first column in view." },
  "edit-in-rows": { kind: "look", rule: "Edit in one place", name: "An edit control in every row", fix: "Show values as plain text; edit in the aside or on the focused row." },
  "empty-cells": { kind: "look", rule: "Edit in one place", name: "A placeholder in an empty cell", fix: "Leave a cell with no value blank: no dash, N/A or None." },
  "top-row": { kind: "look", rule: "One page skeleton", name: "A page without its top row", fix: "Start every page with the Page Header top row (PageHeader look=\"toprow\"), even with no actions, so nothing moves between pages." },
  "panel-title": { kind: "look", rule: "One page skeleton", name: "A title in the panel", fix: "The breadcrumb in the top strip names the page: drop PageHeaderTitle from the page." },
  display: { kind: "look", rule: "One lead per screen", name: "More than one display line on a page", fix: "One thing on a page sits at the display size: the hero's headline, or the page's one key figure. Display type comes from the hero (Page Header size=\"display\" or \"hero\", the Editorial hero); every other heading takes the section step (Page Header size=\"section\", text-section)." },
  ladder: { kind: "look", name: "A size off the type ladder", fix: "Type comes from António's ladder: text-xs (12), text-sm (13), and the named steps text-lead, text-section, text-heading, text-figure and text-display, which take a site's sizes inside a Site Column. Tailwind's text-base to text-9xl are not on it (a field's text-base for phones is fine)." },
  "display-weight": { kind: "look", name: "Display type or a figure at 500", fix: "Display type and figures are set at the display weight, 400: weight-display, not font-medium. 500 is for labels, names and section heads." },
  "muted-name": { kind: "look", rule: "Ink first", name: "A name or value in the muted grey", fix: "Names, values, headings and body are in ink (the text colour, Text's default). Muted is for metadata only: dates, counts, captions and help text." },
  "two-signals": { kind: "look", rule: "One signal per box", name: "Two signals on one box", fix: "A box carries one signal: a fill, an edge or a shadow. A menu or popover has its shadow and no edge; a card has its edge (border-(--raised-edge), which Night drops for the fill); a well has its fill and no edge." },
  "side-stripe": { kind: "look", rule: "One signal per box", name: "A coloured stripe down a box", fix: "Take the stripe off and say it in words, or use an Alert, which has its own tone. A line that marks the current place in a list is fine." },
  "button-words": { kind: "look", rule: "A button says what it does", name: "A button that does not name its action", fix: "Name the action and what it acts on: \"Save booking\", not \"Submit\"; \"Delete lesson\", not \"Yes\". Cancel, Close and Back are clear as they are." },
  "two-filled": { kind: "look", rule: "One primary action, at most two others", name: "Two filled buttons in one view", fix: "One filled button leads. Make the others variant=\"outline\", \"secondary\" or \"ghost\"." },
  "window-in-window": { kind: "look", rule: "One window at a time", name: "A window inside a window", fix: "Use a step inside the first one, or a page. Only an Alert Dialog may open over another, for the question that stops someone losing work." },
  jumps: { kind: "look", rule: "Nothing jumps", name: "A size that changes on hover or focus", fix: "Hover and focus change a colour or a fill. For an edge that appears, keep a border-transparent at rest." },
}

// The Patterns rules no check can read from code.
const byEye = [
  [1, "One job per screen"],
  [3, "At most two bands before the content"],
  [6, "One colour column per table"],
  [7, "One problem, one place"],
  [9, "Long lists fold"],
  [11, "Records read top to bottom by use"],
  [12, "Build it twice"],
  [29, "Say it once, in plain words"],
  [33, "A view can be shared"],
]

const palette = "black|white|(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\\d{2,3}"
const colourUtility = "bg|text|border(?:-[xytrblse])?|ring|ring-offset|outline|fill|stroke|from|via|to|decoration|caret|accent|divide|placeholder|shadow"
// The steps live in rules.mjs, which Canvas measures a drawn page by too.
const spacingSteps = new Set(steps)

// Sizes: a pixel or rem in brackets, but not 0px or 1px, and not radius,
// shadow, font or motion, which have rules of their own.
function bracketSize(match) {
  const value = match[1] ?? match[2]
  if (/^-?(?:rounded|shadow|inset-shadow|drop-shadow|font|duration|delay|ease)(?:-|$)/.test(match[0].replace(/^-/, ""))) return false
  return [...value.matchAll(/(?<![a-zA-Z0-9.])-?(\d*\.?\d+)(px|rem)(?![a-zA-Z0-9])/g)].some(([, n, unit]) => !(unit === "px" && (n === "0" || n === "1")))
}

// A bracketed value is fine when it only reads tokens.
function oneOff(match) {
  const [, util, value] = match
  // A colour in the brackets is the colour rule's to report.
  if (/#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb)\(/.test(value)) return false
  if (util === "font") return !/^var\(--[\w-]+\)$/.test(value)
  const readsTokens = value.includes("var(--")
  if (/^(bg|text|border|ring|outline|fill|stroke|from|via|to|decoration|caret|accent|divide|placeholder)/.test(util)) {
    if (/^-?[\d.]+(px|rem|em|%)?$/.test(value) || /^(length|number|percentage):/.test(value)) return false
    return !(readsTokens && !/#|\b(rgba?|hsla?|oklch)\(/.test(value))
  }
  if (util.startsWith("rounded")) return !(value === "inherit" || readsTokens)
  if (util === "duration" || util === "delay") return !/^var\(--duration-[a-z]+\)$/.test(value)
  if (util === "ease") return !/^var\(--ease-[a-z]+\)$/.test(value)
  return !/^var\(--[\w-]+\)$/.test(value)
}

const codeChecks = [
  // Six or eight digits always; three or four only with a letter in them and in one case, so "#123" and "#Fee" in copy are left alone.
  { rule: "colour", re: /(?<![\w&#/-])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|(?=[0-9]*[a-fA-F])(?:[0-9a-f]{3,4}|[0-9A-F]{3,4}))(?![\w-])/g },
  { rule: "colour", re: /\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb)\(/g },
  { rule: "colour", re: new RegExp(`(?<![\\w-])(?:${colourUtility})-(?:${palette})(?:/\\d+)?(?![\\w-])`, "g") },
  { rule: "value", re: /(?<![\w-])-?(bg|text|border(?:-[xytrblse])?|ring|ring-offset|outline|fill|stroke|from|via|to|decoration|caret|accent|divide|placeholder|shadow|inset-shadow|drop-shadow|rounded(?:-[a-z]+)?|font|duration|delay|ease)-\[((?:[^[\]]|\[[^\]]*\])*)\]/g, test: oneOff },
  { rule: "size", re: /(?<![\w-])-?(?:[a-z][a-z0-9-]*-\[((?:[^[\]]|\[[^\]]*\])*)\]|\[(-{0,2}[a-z][\w-]*:(?:[^[\]]|\[[^\]]*\])*)\])(?!:)/g, test: bracketSize },
  { rule: "spacing", re: /(?<![\w-])-?(?:p[xytrblse]?|m[xytrblse]?|gap(?:-[xy])?|space-[xy])-(\d+(?:\.\d+)?)(?![\w.-])/g, test: (match) => !spacingSteps.has(match[1]) },
  { rule: "motion", re: /(?<![\w-])(?:duration|delay)-(?!0(?![\w.]))\d+(?![\w-])/g },
  { rule: "weight", re: /(?<![\w-])font-(?:thin|extralight|light|semibold|bold|extrabold|black)(?![\w-])|fontWeight:\s*["']?(?!(?:400|500)\b|["']?normal)[\w"']+|font-weight:\s*(?!(?:400|500|normal|inherit|var)\b)\w+/g },
]
const cssChecks = [codeChecks[0], codeChecks[1], codeChecks[7], { rule: "colour", re: /@apply[^;]*/g, test: (match) => new RegExp(`(?:${colourUtility})-(?:${palette})`).test(match[0]) }]

// The text with its comments blanked out, line breaks kept, so the theme
// rules read code and copy, never a note about them. Strings stay.
function withoutComments(text, css) {
  let out = ""
  let i = 0
  let quote = null
  while (i < text.length) {
    const c = text[i]
    if (quote) {
      out += c
      if (c === "\\") {
        out += text[i + 1] ?? ""
        i += 2
        continue
      }
      if (c === quote || (c === "\n" && quote !== "`")) quote = null
      i++
      continue
    }
    if (c === "/" && text[i + 1] === "*") {
      const end = text.indexOf("*/", i + 2)
      const stop = end === -1 ? text.length : end + 2
      out += text.slice(i, stop).replace(/[^\n]/g, " ")
      i = stop
      continue
    }
    if (!css && c === "/" && text[i + 1] === "/" && text[i - 1] !== ":") {
      const end = text.indexOf("\n", i)
      const stop = end === -1 ? text.length : end
      out += " ".repeat(stop - i)
      i = stop
      continue
    }
    if (c === '"' || c === "'" || (!css && c === "`")) quote = c
    out += c
    i++
  }
  return out
}

// The app's files: its source and its CSS, never node_modules, builds or dot folders.
function appFiles(dir, out = []) {
  if (!existsSync(at(dir || "."))) return out
  for (const entry of readdirSync(at(dir || "."))) {
    if (["node_modules", "public", "dist", "build", "out", "coverage"].includes(entry) || entry.startsWith(".")) continue
    const path = dir ? `${dir}/${entry}` : entry
    const stat = statSync(at(path))
    if (stat.isDirectory()) appFiles(path, out)
    else if (/\.(tsx?|jsx?|mdx|css)$/.test(entry) && !/\.d\.ts$/.test(entry) && !/^(next|tailwind|postcss|eslint|vite|vitest|jest|playwright)\.config\./.test(entry)) out.push(path)
  }
  return out
}

function loadTypeScript() {
  try {
    return createRequire(at("package.json"))("typescript")
  } catch {
    return null
  }
}

async function checkApp(paths, { json, all }) {
  packageJson()
  const config = readConfig()
  const base = baseDir() ?? ""
  const entry = cssEntry(config)
  const record = readRecord()
  const recorded = new Set(Object.keys(record.files ?? {}))
  const a = aliasesOf(config)
  const onDisk = (alias) => (alias.startsWith("@/") ? base + alias.slice(2) : alias)
  const uiDir = `${onDisk(a.ui)}/`
  const iconsFile = `${onDisk(a.components)}/icons.tsx`
  const themeFile = [...recorded].find((path) => /(^|\/)antonio\.css$/.test(path)) ?? (entry ? join(dirname(entry), "antonio.css") : null)
  const antonios = (path) => recorded.has(path) || path.startsWith(uiDir) || path === iconsFile || /(^|\/)(antonio|brand)\.css$/.test(path) || path === "scripts/antonio-check.mjs"
  if (!config?.registries?.["@antonio"] && !existsSync(at(themeFile ?? "antonio.css"))) stop("This app is not set up for António yet. Run antonio-ui init first.")

  const scope = paths.map((path) => path.replace(/^\.\//, "").replace(/\/$/, ""))
  const inScope = (path) => !scope.length || scope.some((s) => path === s || path.startsWith(`${s}/`))
  // The app's source: the folder "@/" points at, else the usual folders at
  // the root. Tests are left out: they hold values on purpose.
  const roots = base ? [base.replace(/\/$/, "")] : ["app", "components", "lib", "hooks", "styles"]
  const isTest = (path) => /(^|\/)(__tests__|__mocks__|tests?)\/|\.(test|spec|stories)\.[jt]sx?$/.test(path)
  const everything = roots.flatMap((dir) => appFiles(dir)).filter((path) => !isTest(path))
  const files = everything.filter(inScope)
  const own = files.filter((path) => !antonios(path))
  const findings = []
  const ignored = (lines, i, rule) => [lines[i], lines[i - 1] ?? ""].some((line) => new RegExp(`antonio-check-ignore\\s+(?:[\\w-]+\\s*,\\s*)*${rule}\\b`).test(line))
  const add = (file, lines, i, rule, found, column = 0) => {
    if (ignored(lines, i, rule)) return
    findings.push({ file, line: i + 1, column: column + 1, rule, found: found.trim().slice(0, 60) })
  }

  // 1. The theme's rules, line by line.
  const antonioNames = themeFile && existsSync(at(themeFile)) ? new Set(declared(read(themeFile)).map((d) => d.name)) : new Set()
  for (const file of own) {
    const text = read(file)
    const css = file.endsWith(".css")
    const lines = text.split("\n")
    const code = withoutComments(text, css).split("\n")
    lines.forEach((line, i) => {
      // A page's theme colour for the browser's own bar has to be a literal.
      if (/\bthemeColor\b|name=["']theme-color["']/.test(code[i])) return
      for (const check of css ? cssChecks : codeChecks) {
        // A colour the app names as its own token in its CSS (a category or
        // chart colour) is its call: worth a look, not a break.
        const rule = css && check.rule === "colour" && /^\s*--[\w-]+\s*:/.test(code[i]) ? "app-colours" : check.rule
        for (const match of code[i].matchAll(check.re)) if (!check.test || check.test(match)) add(file, lines, i, rule, match[0], match.index)
      }
      // In copy only: a note in a comment is the app's own business.
      for (const match of code[i].matchAll(/[\u2013\u2014]|&[mn]dash;/g)) add(file, lines, i, "dashes", code[i].slice(Math.max(0, match.index - 24), match.index + 24), match.index)
      if (!css) {
        for (const match of code[i].matchAll(/(?:from|import)\s*\(?\s*["']([^"']+)["']/g)) {
          const from = match[1]
          if (/icon/i.test(from) && !/^(\.|@\/|~\/)/.test(from)) add(file, lines, i, "icons", `"${from}"`, match.index)
        }
      }
      if (css) {
        for (const match of code[i].matchAll(/(--[\w-]+)\s*:/g)) if (antonioNames.has(match[1])) add(file, lines, i, "theme", match[1], match.index)
      }
    })
  }

  // The brand file: every pair it has to pass, Day and Night, over the theme.
  const brandFile = themeFile ? join(dirname(themeFile), "brand.css") : null
  if (brandFile && existsSync(at(brandFile)) && inScope(brandFile)) {
    // Over the app's own antonio.css, and António's values for what an older one lacks.
    const under = existsSync(at(themeFile)) ? readTheme(read(themeFile)) : undefined
    const brand = readTheme(read(brandFile), under)
    for (const side of strayPage(brand, under)) findings.push({ file: brandFile, line: 0, column: 0, rule: "brand-page", found: `${side}: --background is set, --sheet and --sidebar are not` })
    for (const result of checkTheme(brand)) {
      if (result.ok) continue
      if (result.ratio === null) findings.push({ file: brandFile, line: 0, column: 0, rule: "brand-unread", found: `${result.side}: ${result.pair}` })
      else findings.push({ file: brandFile, line: 0, column: 0, rule: "brand-contrast", found: `${result.side}: ${result.pair} is ${result.ratio}, needs ${result.min}` })
    }
  }

  // 2. António's files, as António wrote them.
  const unrecorded = []
  for (const path of [...recorded].filter(inScope)) {
    if (!existsSync(at(path)) || /(^|\/)brand\.css$/.test(path)) continue
    if (hash(read(path)) !== record.files[path]) findings.push({ file: path, line: 0, column: 0, rule: "edited", found: "changed since António wrote it" })
  }
  for (const path of files.filter((path) => path.startsWith(uiDir) && !recorded.has(path))) unrecorded.push(path)

  // 3. The composition rules, from the syntax tree.
  const ts = loadTypeScript()
  if (ts) {
    const uiModule = (from) => from.startsWith(`${a.ui}/`) || /\/components\/ui\/[\w-]+$/.test(from)
    const usesShell = everything.some((file) => !antonios(file) && /\bAppShell\b/.test(read(file)))
    const sources = new Map()
    const parse = (file) => {
      if (!sources.has(file)) sources.set(file, ts.createSourceFile(file, read(file), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX))
      return sources.get(file)
    }
    const cardFile = `${uiDir}card.tsx`
    const answers = existsSync(at(cardFile)) && read(cardFile).includes("--box-fill")
    for (const file of own.filter((path) => /\.(tsx|jsx)$/.test(path))) {
      const source = parse(file)
      const lines = source.text.split("\n")
      const lineOf = (node) => source.getLineAndCharacterOfPosition(node.getStart(source)).line
      const report = (node, rule, found) => add(file, lines, lineOf(node), rule, found)
      // The António pieces this file imports, by the local name.
      const pieces = new Map()
      for (const statement of source.statements) {
        if (!ts.isImportDeclaration(statement) || !uiModule(statement.moduleSpecifier.text)) continue
        const bindings = statement.importClause?.namedBindings
        if (bindings && ts.isNamedImports(bindings)) for (const element of bindings.elements) pieces.set(element.name.text, (element.propertyName ?? element.name).text)
      }
      if (!pieces.size) continue
      const tagOf = (node) => (ts.isJsxElement(node) ? node.openingElement : ts.isJsxSelfClosingElement(node) ? node : null)
      const pieceOf = (node) => {
        const tag = tagOf(node)
        return tag ? pieces.get(tag.tagName.getText(source)) : undefined
      }
      const attribute = (node, name) => tagOf(node)?.attributes.properties.find((p) => ts.isJsxAttribute(p) && p.name.getText(source) === name)
      const stringAttribute = (node, name) => {
        const value = attribute(node, name)?.initializer
        return value && ts.isStringLiteral(value) ? value.text : undefined
      }
      const expressionOf = (attr) => (attr?.initializer && ts.isJsxExpression(attr.initializer) ? attr.initializer.expression : undefined)
      // An identifier's array: const columns = [...], or useMemo(() => [...]).
      const arrayOf = (expression) => {
        if (!expression) return null
        if (ts.isArrayLiteralExpression(expression)) return expression
        if (ts.isIdentifier(expression)) {
          let found = null
          const look = (node) => {
            if (found) return
            if (ts.isVariableDeclaration(node) && node.name.getText(source) === expression.text && node.initializer) found = arrayOf(node.initializer)
            ts.forEachChild(node, look)
          }
          look(source)
          return found
        }
        if (ts.isCallExpression(expression) && expression.arguments[0] && (ts.isArrowFunction(expression.arguments[0]) || ts.isFunctionExpression(expression.arguments[0]))) {
          const body = expression.arguments[0].body
          if (ts.isParenthesizedExpression(body)) return arrayOf(body.expression)
          return arrayOf(body)
        }
        if (ts.isAsExpression(expression) || ts.isSatisfiesExpression?.(expression) || ts.isParenthesizedExpression(expression)) return arrayOf(expression.expression)
        return null
      }
      const propertyOf = (object, name) => (ts.isObjectLiteralExpression(object) ? object.properties.find((p) => ts.isPropertyAssignment(p) && p.name.getText(source) === name) : undefined)
      const boxed = (node) => {
        const look = stringAttribute(node, "look")
        return pieceOf(node) === "Card" && (look === undefined || look === "default" || look === "box" || look === "paper")
      }
      // From 5.0 a plain Card inside a Card is a section, so only a kept box
      // is a box inside a box.
      const keptBox = (node) => boxed(node) && (!answers || ["box", "paper"].includes(stringAttribute(node, "look")))
      const columns = new Set(["ReadingColumn", "FocusedColumn", "PageSections", "PageSection", "PageRow", "PageActions"])
      const editControls = new Set(["Input", "Textarea", "Select", "NativeSelect", "Switch", "NumberField", "Combobox", "Autocomplete", "DatePicker"])
      let metrics = []
      // Words that leave the action out. English only.
      const vague = /^(?:submit|ok|okay|yes|no|confirm|proceed|click here|learn more)$/i
      const windows = /^(?:Dialog|Sheet|Drawer|AlertDialog)Content$/
      // An element's own words, or null when it holds a value.
      const wordsOf = (node) => {
        if (!ts.isJsxElement(node)) return null
        let words = ""
        const read = (child) => {
          if (ts.isJsxText(child)) words += child.text
          else if (ts.isJsxElement(child) || ts.isJsxFragment(child)) child.children.forEach(read)
          else if (ts.isJsxExpression(child) && child.expression) words += ts.isStringLiteral(child.expression) ? child.expression.text : "\u0000"
        }
        node.children.forEach(read)
        return words.replace(/\s+/g, " ").trim()
      }
      const visit = (node, inBox, inCell, inWindow = false) => {
        const piece = pieceOf(node)
        if (piece && (piece === "Button" || /(?:MenuItem|DialogAction|DialogClose|DialogTrigger)$/.test(piece))) {
          const words = wordsOf(node)
          if (words && vague.test(words)) report(node, "button-words", `"${words}"`)
        }
        if (piece === "PageHeaderActions") {
          for (const name of ["primary", "secondary"]) {
            const value = expressionOf(attribute(node, name))
            for (const object of value ? (ts.isObjectLiteralExpression(value) ? [value] : arrayOf(value)?.elements ?? []) : []) {
              const label = propertyOf(object, "label")?.initializer
              if (label && ts.isStringLiteral(label) && vague.test(label.text.trim())) report(object, "button-words", `"${label.text}"`)
            }
          }
        }
        if (inWindow && ["Dialog", "Sheet", "Drawer"].includes(piece)) report(node, "window-in-window", `<${piece}> inside a window`)
        if (piece && keptBox(node) && inBox) report(node, "boxes", "<Card> inside a <Card>")
        if (columns.has(piece)) {
          const byHand = (stringAttribute(node, "className") ?? "").split(/\s+/).find((name) => /^(?:gap|space|p[xytrblse]?|max-w|text|leading)-/.test(name.split(":").pop()))
          if (byHand) report(node, "by-hand", `<${piece}> with ${byHand}`)
        }
        if (piece === "StatCard") metrics.push(node)
        if (piece && editControls.has(piece) && inCell) report(node, "edit-in-rows", `<${tagOf(node).tagName.getText(source)}> in a table cell`)
        if (inCell && (ts.isStringLiteral(node) || ts.isJsxText(node)) && /^\s*(-|\u2013|\u2014|N\/A|n\/a|None)\s*$/.test(node.text) && node.text.trim()) report(node, "empty-cells", `"${node.text.trim()}"`)
        if (piece === "PageHeaderActions") {
          const secondary = arrayOf(expressionOf(attribute(node, "secondary")))
          if (secondary && secondary.elements.length > 2) report(node, "actions", `${secondary.elements.length} secondary actions`)
          for (const name of ["primary", "secondary"]) {
            const value = expressionOf(attribute(node, name))
            const objects = value ? (ts.isObjectLiteralExpression(value) ? [value] : arrayOf(value)?.elements ?? []) : []
            for (const object of objects) {
              const variant = propertyOf(object, "variant")
              if (variant && ts.isStringLiteral(variant.initializer) && variant.initializer.text === "destructive") report(object, "actions", `a destructive ${name} action`)
            }
          }
        }
        if (piece === "DataTable") {
          const columns = arrayOf(expressionOf(attribute(node, "columns")))
          const shown = columns?.elements.filter((column) => {
            const id = ts.isObjectLiteralExpression(column) ? propertyOf(column, "id") : undefined
            return !(id && ts.isStringLiteral(id.initializer) && ["select", "actions"].includes(id.initializer.text))
          })
          if (shown && shown.length > 7 && !attribute(node, "defaultHidden")) report(node, "columns", `${shown.length} columns, none hidden`)
        }
        if (piece === "PageHeaderTitle" && usesShell && /(^|\/)app\//.test(file)) report(node, "panel-title", "<PageHeaderTitle>")
        const cell = inCell || piece === "TableCell" || (ts.isPropertyAssignment(node) && node.name.getText(source) === "cell")
        ts.forEachChild(node, (child) => visit(child, inBox || (piece !== undefined && boxed(node)), cell, inWindow || windows.test(piece ?? "")))
      }
      visit(source, false, false)

      // Filled buttons, a view at a time: what one return draws, with the
      // parts it takes from this file's own constants. Left out: what shows
      // only sometimes (a condition, a size of window), what repeats in a
      // list, and what is in a window or a menu, a view of its own.
      const constants = new Map()
      for (const statement of source.statements) if (ts.isVariableStatement(statement)) for (const { name, initializer } of statement.declarationList.declarations) if (initializer && ts.isIdentifier(name) && !ts.isArrowFunction(initializer) && !ts.isFunctionExpression(initializer)) constants.set(name.text, initializer)
      const apart = /(?:Dialog|Sheet|Drawer|Popover|HoverCard|Menu|Tabs)Content$/
      const filledIn = (root) => {
        const found = []
        const taken = new Set()
        const look = (node) => {
          if (ts.isConditionalExpression(node) || ts.isFunctionLike(node)) return
          if (ts.isBinaryExpression(node) && [ts.SyntaxKind.AmpersandAmpersandToken, ts.SyntaxKind.BarBarToken, ts.SyntaxKind.QuestionQuestionToken].includes(node.operatorToken.kind)) return
          const piece = pieceOf(node)
          if (piece && apart.test(piece)) return
          // App Shell's takeover covers the page it opens over.
          if (ts.isJsxAttribute(node) && node.name.getText(source) === "takeover") return
          // Its phone footer is the page's main button on a phone, where the
          // one at the top leaves.
          if (ts.isJsxAttribute(node) && node.name.getText(source) === "phoneLayout") return
          if (tagOf(node) && /(?:^|[\s:])hidden(?:\s|$)/.test(stringAttribute(node, "className") ?? "")) return
          if (piece === "Button" && (!attribute(node, "variant") || stringAttribute(node, "variant") === "default")) found.push(node)
          if (piece === "PageHeaderActions" && attribute(node, "primary")) found.push(node)
          if (ts.isIdentifier(node) && constants.has(node.text) && !taken.has(node.text) && !(ts.isPropertyAccessExpression(node.parent) && node.parent.name === node) && !(ts.isJsxAttribute(node.parent) && node.parent.name === node) && !(ts.isPropertyAssignment(node.parent) && node.parent.name === node)) {
            taken.add(node.text)
            look(constants.get(node.text))
          }
          ts.forEachChild(node, look)
        }
        look(root)
        return found
      }
      const said = new Set()
      const views = (node) => {
        const drawn = ts.isReturnStatement(node) ? node.expression : ts.isArrowFunction(node) && !ts.isBlock(node.body) ? node.body : null
        if (drawn) {
          const [, second] = filledIn(drawn).sort((x, y) => x.getStart(source) - y.getStart(source))
          if (second && !said.has(second)) {
            said.add(second)
            report(second, "two-filled", `${wordsOf(second) && !wordsOf(second).includes("\u0000") ? `"${wordsOf(second)}"` : `<${tagOf(second).tagName.getText(source)}>`} beside another`)
          }
        }
        ts.forEachChild(node, views)
      }
      views(source)
      if (metrics.length > 4) report(metrics[4], "metrics", `${metrics.length} StatCards in one file`)
    }

    // A piece made for a reading page needs a page that says it is one: a
    // Reading Column, Course Frame or data-register round it, in its own file,
    // in a component of the app's own that it sits in, in a file that uses
    // that one, or in a layout above. A file nothing uses is left alone.
    const readsMood = (path) => existsSync(at(path)) && /var\(--text-(?:body|copy|lead|section|page-title)\)/.test(read(path)) && !/--text-book\b/.test(read(path))
    const waiting = new Set(Object.keys(readingPieces).filter((name) => readsMood(`${uiDir}${name}.tsx`)))
    if (waiting.size) {
      const screens = everything.filter((path) => /\.(tsx|jsx)$/.test(path) && !antonios(path))
      const ownFile = (from, specifier) => {
        const stem = specifier.startsWith("@/") ? base + specifier.slice(2) : specifier.startsWith(".") ? join(dirname(from), specifier) : null
        const path = stem && [".tsx", ".jsx", "/index.tsx", "/index.jsx"].map((ext) => stem + ext).find((path) => existsSync(at(path)))
        return path && !antonios(path) ? path : null
      }
      // Each file: the tags in it that are the app's own components or
      // reading pieces, each with the app's own components it sits in.
      const maps = new Map()
      const mapOf = (file) => {
        if (maps.has(file)) return maps.get(file)
        const source = parse(file)
        const own = new Map()
        const reading = new Map()
        for (const statement of source.statements) {
          if (!ts.isImportDeclaration(statement) || !statement.importClause) continue
          const from = statement.moduleSpecifier.text
          const { name, namedBindings } = statement.importClause
          const locals = [...(name ? [[name.text, "default"]] : []), ...(namedBindings && ts.isNamedImports(namedBindings) ? namedBindings.elements.map((e) => [e.name.text, (e.propertyName ?? e.name).text]) : [])]
          const piece = uiModule(from) ? from.split("/").pop() : null
          if (piece && waiting.has(piece)) for (const [local, exported] of locals) if (!readingPieces[piece] || readingPieces[piece].includes(exported)) reading.set(local, exported)
          const path = piece ? null : ownFile(file, from)
          if (path) for (const [local] of locals) own.set(local, path)
        }
        const tags = []
        const visit = (node, around) => {
          const tag = ts.isJsxElement(node) ? node.openingElement : ts.isJsxSelfClosingElement(node) ? node : null
          let inside = around
          if (tag) {
            const name = tag.tagName.getText(source)
            if (own.has(name) || reading.has(name)) tags.push({ node, path: own.get(name), piece: reading.get(name), around })
            if (own.has(name)) inside = [...around, own.get(name)]
          }
          // const Panel = dynamic(() => import("./panel")), or lazy().
          if (ts.isVariableDeclaration(node) && node.initializer && ts.isCallExpression(node.initializer)) {
            const path = ownFile(file, node.initializer.getText(source).match(/\bimport\(\s*["']([^"']+)["']/)?.[1] ?? "")
            if (path) own.set(node.name.getText(source), path)
          }
          ts.forEachChild(node, (child) => visit(child, inside))
        }
        visit(source, [])
        const map = { tags, named: /<(?:CourseFrame|ReadingColumn|FocusedColumn|SiteColumn|SiteGrid)\b|\bdata-register\b/.test(withoutComments(source.text, false)) }
        maps.set(file, map)
        return map
      }
      // A component that sets the mood for what is put inside it, itself or
      // through another of the app's own that it is built on.
      const frames = (file, seen = new Set()) => {
        if (seen.has(file)) return false
        seen.add(file)
        const { named, tags } = mapOf(file)
        return named || tags.some((tag) => tag.path && ts.isJsxElement(tag.node) && frames(tag.path, seen))
      }
      const layoutsOver = (page) => {
        const out = []
        for (let dir = dirname(page); ; dir = dirname(dir)) {
          const layout = ["layout.tsx", "layout.jsx"].map((name) => `${dir}/${name}`).find((path) => path !== page && existsSync(at(path)))
          if (layout) out.push(layout)
          if (/(^|\/)app$/.test(dir) || dir === "." || dir === dirname(dir)) return out
        }
      }
      const isScreen = (file) => /(^|\/)app\/(?:.*\/)?(?:page|layout|template|error|not-found|loading)\.(tsx|jsx)$/.test(file) || /(^|\/)(?:pages\/.*|main|index|App)\.(tsx|jsx)$/.test(file)
      // Whether some screen shows this file with no mood round it.
      const bare = (file, seen = new Set()) => {
        if (seen.has(file)) return false
        seen.add(file)
        if (mapOf(file).named) return false
        if (isScreen(file)) return !layoutsOver(file).some((layout) => frames(layout))
        return screens.some((user) => mapOf(user).tags.some((tag) => tag.path === file && !tag.around.some((path) => frames(path))) && bare(user, seen))
      }
      for (const file of own.filter((path) => /\.(tsx|jsx)$/.test(path))) {
        const said = new Set()
        const lines = read(file).split("\n")
        for (const tag of mapOf(file).tags) {
          if (!tag.piece || said.has(tag.piece) || tag.around.some((path) => frames(path)) || !bare(file)) continue
          said.add(tag.piece)
          add(file, lines, parse(file).getLineAndCharacterOfPosition(tag.node.getStart()).line, "no-mood", `<${tag.piece}> with no reading page round it`)
        }
      }
    }

    // Every page in an App Shell app starts with its top row: in the page,
    // a layout above it, or a file of the app's own that the page imports.
    if (usesShell) {
      const appDir = everything.find((path) => /(^|\/)app\/layout\.(tsx|jsx)$/.test(path))?.replace(/layout\.(tsx|jsx)$/, "")
      const resolve = (from, specifier) => {
        const stem = specifier.startsWith("@/") ? base + specifier.slice(2) : specifier.startsWith(".") ? join(dirname(from), specifier) : null
        if (!stem) return null
        return [".tsx", ".ts", ".jsx", "/index.tsx"].map((ext) => stem + ext).find((path) => existsSync(at(path))) ?? null
      }
      // A file, or one of the app's own that it imports (two steps deep), that says this.
      const says = (word, file, depth = 0) => {
        if (new RegExp(`\\b${word}\\b`).test(read(file))) return true
        if (depth > 1) return false
        return [...read(file).matchAll(/from\s+["']([^"']+)["']/g)].some(([, specifier]) => {
          const path = resolve(file, specifier)
          return path && !antonios(path) && says(word, path, depth + 1)
        })
      }
      // The page and the layouts above it, up to the app folder.
      const chain = (page) => {
        const out = [page]
        let dir = dirname(page)
        while (true) {
          const layout = ["layout.tsx", "layout.jsx"].map((name) => `${dir}/${name}`).find((path) => existsSync(at(path)))
          if (layout) out.push(layout)
          if (`${dir}/` === appDir || dir === "." || dir === dirname(dir)) break
          dir = dirname(dir)
        }
        return out
      }
      const outside = new Set()
      for (const page of own.filter((path) => appDir && path.startsWith(appDir) && /(^|\/)page\.(tsx|jsx)$/.test(path))) {
        const files = chain(page)
        // Sign in, print sheets and the like sit outside the shell: the rule is for the panel.
        if (!files.some((file) => says("AppShell", file))) {
          outside.add(page)
          continue
        }
        if (!files.some((file) => says("PageHeader", file)) && !/\bredirect\(|\bnotFound\(/.test(read(page))) findings.push({ file: page, line: 1, column: 1, rule: "top-row", found: "no PageHeader in the page or its layouts" })
      }
      for (let i = findings.length - 1; i >= 0; i--) if (findings[i].rule === "panel-title" && outside.has(findings[i].file)) findings.splice(i, 1)
    }
  }

  // 4. The type and surface rules, read from each string of classes as a
  // whole. Prefixed classes (hover:, md:) are states and sizes of their own.
  const ladderSize = /^text-(?:base|lg|[2-9]?xl)(?:\/[\w.]+)?$/
  const displaySize = /^text-(?:display|display-lg|hero|figure)$|^text-\[length:var\(--text-(?:display|hero|figure)\)\]$/
  const edgeClass = /^(?:border|border-(?:border|input|foreground\/\d+)|ring|ring-1|ring-foreground\/\d+)$/
  const fillClass = /^bg-(?:muted|secondary|accent|card|foreground\/[\d.]+)$/
  const isField = (classes) => classes.some((name) => /^(?:border-input|placeholder:|file:)/.test(name)) || classes.some((name) => /^md:text-sm$/.test(name))
  for (const file of own.filter((path) => /\.(tsx|jsx|ts|js)$/.test(path))) {
    const text = withoutComments(read(file), false)
    const lines = read(file).split("\n")
    for (const match of text.matchAll(/"([^"\n]*)"|'([^'\n]*)'|`([^`]*)`/g)) {
      const value = match[1] ?? match[2] ?? match[3]
      if (!/\b(?:text|border|shadow|ring|bg|font|p[xytrblse]?)-|:border\b/.test(value)) continue
      const classes = value.split(/\s+/).filter(Boolean)
      const bare = classes.filter((name) => !name.includes(":"))
      const line = text.slice(0, match.index).split("\n").length - 1
      const jump = classes.find((name) => /^(?:[\w-]+:)*(?:group-|peer-)?(?:hover|focus|focus-visible|active):(?:font-(?:normal|medium)|text-(?:xs|sm|body|lead|section|heading)|p[xytrblse]?-[\d.]+|border(?:-[xytrblse])?(?:-\d)?)$/.test(name))
      if (jump && !(/:border/.test(jump) && bare.some((name) => /^border(?:-[xytrblse])?(?:-\d)?$/.test(name)))) add(file, lines, line, "jumps", jump)
      const stripe = bare.find((name) => /^border-[lrse]-(?:2|4|8)$/.test(name))
      if (stripe && bare.some((name) => /^(?:bg|rounded)(?:-|$)/.test(name)) && bare.some((name) => /^border(?:-[lrse])?-(?:primary|destructive|warning|success|info|brand|mark|chart|\(--|\[|[a-z]+-\d{2,3})/.test(name))) add(file, lines, line, "side-stripe", stripe)
      const ladder = classes.find((name) => ladderSize.test(name.split(":").pop()))
      if (ladder && !isField(classes)) add(file, lines, line, "ladder", ladder)
      const display = bare.find((name) => displaySize.test(name))
      if (display && bare.includes("font-medium")) add(file, lines, line, "display-weight", `${display} font-medium`)
      if (bare.includes("text-muted-foreground") && bare.some((name) => /^text-(?:lead|section|heading|page-title|figure|display|hero|base|lg|[2-9]?xl)$|^text-\[length:var\(--text-(?:lead|section|heading|page-title|figure|display)\)\]$/.test(name))) add(file, lines, line, "muted-name", "text-muted-foreground on a heading size")
      const edged = bare.some((name) => edgeClass.test(name)) && !bare.some((name) => /^(?:border-(?:transparent|0|none|popover-border|\(--panel-edge\)|\(--raised-edge\))|ring-0)$/.test(name))
      const shadow = bare.find((name) => /^shadow-(?!none$)[\w-]+$/.test(name))
      const fill = bare.find((name) => fillClass.test(name))
      if (edged && shadow) add(file, lines, line, "two-signals", `an edge and ${shadow}`)
      else if (edged && fill && !isField(classes)) add(file, lines, line, "two-signals", `an edge and ${fill}`)
    }
  }
  if (ts) {
    const uiModule = (from) => from.startsWith(`${a.ui}/`) || /\/components\/ui\/[\w-]+$/.test(from)
    const headings = new Set(["h1", "h2", "h3", "h4"])
    const namedPieces = new Set(["PageHeaderTitle", "CardTitle", "DialogTitle", "SheetTitle", "DrawerTitle", "AlertDialogTitle", "StatCardValue"])
    // The display lines in a file: display classes, a hero-sized Page Header
    // title, a figure at the display size. Counted per page with the app's
    // own files it imports (one step).
    const displayLines = new Map()
    const displaysIn = (file) => {
      if (displayLines.has(file)) return displayLines.get(file)
      const source = ts.createSourceFile(file, read(file), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
      const found = []
      const lines = source.text.split("\n")
      const visit = (node) => {
        const tag = ts.isJsxElement(node) ? node.openingElement : ts.isJsxSelfClosingElement(node) ? node : null
        if (tag) {
          const name = tag.tagName.getText(source)
          const attr = (key) => {
            const found = tag.attributes.properties.find((p) => ts.isJsxAttribute(p) && p.name.getText(source) === key)
            return found?.initializer && ts.isStringLiteral(found.initializer) ? found.initializer.text : undefined
          }
          const classes = (attr("className") ?? "").split(/\s+/)
          const line = source.getLineAndCharacterOfPosition(tag.getStart(source)).line
          const isDisplay =
            (/Title$/.test(name) && ["display", "hero"].includes(attr("size"))) ||
            (name === "Text" && attr("variant") === "figure" && attr("size") === "display") ||
            classes.some((c) => /^text-(?:display|display-lg|hero)$|^text-\[length:var\(--text-(?:display|hero)\)\]$/.test(c))
          if (isDisplay && !/antonio-check-ignore\s+(?:[\w-]+\s*,\s*)*display\b/.test(`${lines[line]}\n${lines[line - 1] ?? ""}`)) found.push({ file, line })
          const muted = classes.includes("text-muted-foreground") || attr("variant") === "muted"
          if (muted && (headings.has(name) || namedPieces.has(name)) && !/(?:eyebrow|label|caption)/i.test(attr("className") ?? "") && !findings.some((f) => f.file === file && f.line === line + 1 && f.rule === "muted-name")) add(file, lines, line, "muted-name", `<${name}> in muted`)
        }
        ts.forEachChild(node, visit)
      }
      visit(source)
      displayLines.set(file, found)
      return found
    }
    const resolveOwn = (from, specifier) => {
      const stem = specifier.startsWith("@/") ? (base ?? "") + specifier.slice(2) : specifier.startsWith(".") ? join(dirname(from), specifier) : null
      if (!stem) return null
      const path = [".tsx", ".jsx", "/index.tsx"].map((ext) => stem + ext).find((path) => existsSync(at(path)))
      return path && !antonios(path) && !uiModule(specifier) ? path : null
    }
    for (const page of own.filter((path) => /(^|\/)page\.(tsx|jsx)$/.test(path))) {
      const files = [page, ...[...read(page).matchAll(/from\s+["']([^"']+)["']/g)].map(([, specifier]) => resolveOwn(page, specifier)).filter(Boolean)]
      const all = [...new Set(files)].flatMap((file) => displaysIn(file))
      if (all.length > 1) findings.push({ file: page, line: all[1].file === page ? all[1].line + 1 : 1, column: 1, rule: "display", found: `${all.length} display lines${all.some((d) => d.file !== page) ? ` (with ${[...new Set(all.filter((d) => d.file !== page).map((d) => d.file))].join(", ")})` : ""}` })
    }
    for (const file of own.filter((path) => /\.(tsx|jsx)$/.test(path) && !/(^|\/)page\.(tsx|jsx)$/.test(path))) displaysIn(file)
  }

  // The report.
  const breaks = findings.filter((f) => checkRules[f.rule].kind === "break")
  const looks = findings.filter((f) => checkRules[f.rule].kind === "look")
  if (json) {
    console.log(JSON.stringify({ files: files.length, breaks: breaks.length, worthALook: looks.length, findings: findings.map((f) => ({ ...f, kind: checkRules[f.rule].kind, name: checkRules[f.rule].name, fix: checkRules[f.rule].fix, patternsRule: checkRules[f.rule].rule })), byEye: byEye.map(([number, name]) => ({ number, name })), composition: Boolean(ts), unrecorded }, null, 2))
    process.exit(breaks.length ? 1 : 0)
  }

  say("António check\n")
  step(`Read ${own.length} of the app's own file${own.length === 1 ? "" : "s"}${scope.length ? ` in ${scope.join(", ")}` : ""} and ${files.length - own.length} of António's`)
  const shown = all ? Infinity : 8
  const section = (title, list) => {
    if (!list.length) return
    say(`\n${title}: ${list.length}`)
    const groups = Object.keys(checkRules).map((rule) => [rule, list.filter((f) => f.rule === rule)]).filter(([, group]) => group.length).sort((x, y) => y[1].length - x[1].length)
    for (const [rule, group] of groups) {
      const { name, fix, rule: pattern } = checkRules[rule]
      say(`\n  ${name}${pattern ? `  (rule: ${pattern})` : ""}  ${group.length}`)
      for (const line of wrapped("", fix, 4)) say(line)
      const places = group.slice(0, shown).map((f) => [f.line ? `${f.file}:${f.line}` : f.file, f.found])
      const column = Math.min(Math.max(...places.map(([place]) => place.length)) + 6, 64)
      for (const [place, found] of places) say(`    ${place.padEnd(column - 4)}${found}`)
      if (group.length > shown) say(`    and ${group.length - shown} more (--all lists every one)`)
    }
  }
  section("Breaks", breaks)
  section("Worth a look", looks)
  if (!findings.length) say("\n  Nothing breaks António's rules here.")

  say("")
  if (unrecorded.length) for (const line of wrapped("", `${unrecorded.length} António file${unrecorded.length === 1 ? " has" : "s have"} no record, so an edit there cannot be told from an update: antonio-ui update --check lists ${unrecorded.length === 1 ? "it" : "them"}.`, 2)) say(line)
  if (!ts) for (const line of wrapped("", "The composition rules were skipped: they read the code with the app's TypeScript, and there is none in node_modules. Install the app's packages and run again.", 2)) say(line)
  for (const line of wrapped("", `Read these by eye, no check can see them: rules ${list(byEye.map(([number]) => String(number)))} on ${rulesUrl}`, 2)) say(line)
  if (findings.length) {
    const ids = Object.keys(checkRules).filter((rule) => rule !== "edited" && findings.some((f) => f.rule === rule))
    for (const line of wrapped("", `To keep a line on purpose, name its rule and say why, on the line or the one above: ${`// antonio-check-ignore ${ids[0]}: the reason`.replace(/ /g, "\u00a0")}. The rules in this run: ${ids.join(", ")}.`, 2)) say(line)
  }
  say(`\n${breaks.length ? `${breaks.length} break${breaks.length === 1 ? "" : "s"}` : "No breaks"}, ${looks.length} worth a look.`)
  logStream?.end()
  process.exit(breaks.length ? 1 : 0)
}

// antonio-ui check --usage: which António pieces and blocks each screen of
// the app uses, following the page's own imports (and its layouts') down to
// António's files. Written to antonio-usage.json; António's catalogue reads
// these files to know which pieces real screens use, so a piece is only
// called stable once one does.
// The app as António sees it: which of António's pieces and blocks are in
// it, and which each screen uses (following each page's imports, and its
// layouts', down to António's files).
async function scanApp() {
  const pkg = packageJson()
  const config = readConfig()
  if (!config?.registries?.["@antonio"]) stop("This app is not set up for António yet. Run antonio-ui init first.")
  const base = baseDir() ?? ""
  const entry = cssEntry(config)
  const catalogue = await fetchCatalogue({ needed: true })
  const stem = (path) => path.replace(/\.(tsx|ts|jsx|js)$/, "")
  const owner = new Map()
  for (const item of catalogue.items) for (const target of item.files ?? []) owner.set(stem(localPath({ path: target, target }, config, base, entry)), item.slug)
  const everything = appFiles("")
  const onDisk = new Set(everything)
  const appDir = everything.find((path) => /(^|\/)app\/layout\.(tsx|jsx)$/.test(path))?.replace(/layout\.(tsx|jsx)$/, "")
  if (appDir === undefined) stop("Could not find the app folder (app/layout.tsx). check --usage reads Next.js apps.")
  const resolve = (from, spec) => {
    let path
    if (spec.startsWith(".")) path = join(dirname(from), spec)
    else if (spec.startsWith("@/")) path = base + spec.slice(2)
    else return null
    if (owner.has(stem(path))) return path
    for (const ext of ["", ".tsx", ".ts", ".jsx", ".js", "/index.tsx", "/index.ts"]) if (onDisk.has(path + ext)) return path + ext
    return null
  }
  const screens = {}
  for (const page of everything.filter((path) => path.startsWith(appDir) && /(^|\/)page\.(tsx|jsx)$/.test(path))) {
    const roots = [page]
    for (let dir = dirname(page); `${dir}/`.startsWith(appDir); dir = dirname(dir)) {
      const layout = ["layout.tsx", "layout.jsx"].map((name) => `${dir}/${name}`).find((path) => onDisk.has(path))
      if (layout) roots.push(layout)
      if (`${dir}/` === appDir) break
    }
    const seen = new Set()
    const used = new Set()
    const queue = [...roots]
    while (queue.length) {
      const file = queue.pop()
      if (seen.has(file)) continue
      seen.add(file)
      const slug = owner.get(stem(file))
      if (slug) {
        used.add(slug)
        continue
      }
      for (const match of read(file).matchAll(/(?:from|import)\s*\(?\s*["']([^"']+)["']/g)) {
        const next = resolve(file, match[1])
        if (next) queue.push(next)
      }
    }
    const name = dirname(page).slice(appDir.length - 1).replace(/\/\([^)]+\)/g, "").replace(/^\//, "") || "home"
    if (used.size) screens[name] = [...used].sort()
  }
  const installed = new Set([...owner].filter(([path]) => ["", ".tsx", ".ts", ".jsx", ".js"].some((ext) => onDisk.has(path + ext))).map(([, slug]) => slug))
  return { pkg, catalogue, screens, installed }
}

async function usage() {
  const { pkg, screens } = await scanApp()
  const app = (pkg.name ?? "app").replace(/^@[^/]+\//, "")
  const file = "antonio-usage.json"
  write(file, `${JSON.stringify({ app, verified: true, source: `Written by antonio-ui check --usage on ${new Date().toISOString().slice(0, 10)}.`, screens: Object.fromEntries(Object.entries(screens).sort()) }, null, 2)}\n`)
  const count = new Set(Object.values(screens).flat()).size
  say("António usage\n")
  step(`${Object.keys(screens).length} screen${Object.keys(screens).length === 1 ? "" : "s"} use ${count} António piece${count === 1 ? "" : "s"} and block${count === 1 ? "" : "s"}. Written to ${file}.`)
  for (const line of wrapped("", `To tell António which pieces this app uses, copy ${file} into António as src/catalogue/usage/${app}.json.`, 2)) say(line)
}

// ---------- suggest ----------

// What António has for this app now, from what the app already uses:
//   still here     archived pieces the app has, and what replaced them;
//   new since      pieces and blocks António added after the app last took
//                  any, the ones near what it uses first;
//   goes with      pieces that sit beside the ones it uses: named as a pair
//                  on a card, or built together in two or more of António's
//                  blocks.
// Nothing is written. --json for agents.
async function suggestions() {
  const { catalogue, screens, installed } = await scanApp()
  const record = readRecord()
  const live = (item) => (item.kind === "piece" || item.kind === "block") && (item.status === "stable" || item.status === "experimental")
  const find = (slug, kind) => catalogue.items.find((i) => i.slug === slug && (!kind || i.kind === kind))
  const used = new Set(Object.values(screens).flat())
  const have = new Set([...installed, ...used])
  const lastTaken = Object.values(record.items ?? {}).sort().at(-1) ?? null
  const usedItems = [...have].map((slug) => find(slug)).filter(Boolean)
  const usedJobs = new Set(usedItems.map((item) => item.job))

  const archived = usedItems
    .filter((item) => item.status === "archived" && item.supersededBy)
    .map((item) => ({ slug: item.slug, name: item.name, use: item.supersededBy, useName: find(item.supersededBy, item.kind)?.name ?? item.supersededBy }))

  const fresh = lastTaken
    ? catalogue.items
        .filter((item) => live(item) && item.added && item.added.date > lastTaken && !have.has(item.slug))
        .map((item) => ({ item, near: usedJobs.has(item.job) }))
        .sort((a, b) => Number(b.near) - Number(a.near) || b.item.added.date.localeCompare(a.item.added.date) || a.item.name.localeCompare(b.item.name))
        .map(({ item, near }) => ({ slug: item.slug, name: item.name, kind: item.kind, line: item.line, added: item.added.date, status: item.status, near }))
    : []

  // Pairs: named on the cards, then built together in António's own blocks.
  const together = new Map()
  const blocks = catalogue.items.filter((item) => item.kind === "block" && live(item))
  for (const item of usedItems) {
    for (const slug of item.pairsWith ?? []) together.set(slug, { score: 100, with: item.name })
    for (const block of blocks) {
      const parts = block.composedOf.filter((ref) => ref.kind === "piece").map((ref) => ref.slug)
      if (!parts.includes(item.slug)) continue
      for (const slug of parts) {
        if (slug === item.slug) continue
        const was = together.get(slug) ?? { score: 0, with: item.name }
        together.set(slug, { score: was.score + 1, with: was.with })
      }
    }
  }
  const pairs = [...together]
    .filter(([slug, { score }]) => score >= 2 && !have.has(slug) && live(find(slug, "piece") ?? {}))
    .sort((a, b) => b[1].score - a[1].score || a[0].localeCompare(b[0]))
    .slice(0, 8)
    .map(([slug, { with: alongside }]) => ({ slug, name: find(slug, "piece").name, line: find(slug, "piece").line, with: alongside }))

  return { lastTaken, uses: [...have].sort(), archived, fresh, pairs }
}

const short = (line) => (line.length > 72 ? `${line.slice(0, 71).replace(/[\s,.:;]+\S*$/, "")}...` : line)

async function suggest({ json }) {
  const result = await suggestions()
  if (json) {
    console.log(JSON.stringify(result, null, 2))
    return
  }
  say("António for this app\n")
  step(`It uses ${result.uses.length} of António's pieces and blocks${result.lastTaken ? `, last taken on ${result.lastTaken}` : ""}.`)
  if (result.archived.length) {
    say("\n  Archived, with what replaced them")
    for (const a of result.archived) note(`${a.name}: use ${a.useName} (antonio-ui add ${a.use})`)
  }
  if (result.fresh.length) {
    say(`\n  New since ${result.lastTaken}`)
    for (const f of result.fresh.slice(0, 8)) note(`${f.slug.padEnd(22)}${short(f.line)}${f.status === "experimental" ? " (experimental)" : ""}`)
    if (result.fresh.length > 8) note(`and ${result.fresh.length - 8} more (--json lists them all)`)
  }
  if (result.pairs.length) {
    say("\n  Goes with what it uses")
    for (const p of result.pairs) note(`${p.slug.padEnd(22)}with ${p.with}: ${short(p.line)}`)
  }
  if (!result.archived.length && !result.fresh.length && !result.pairs.length) step("Nothing to suggest: the app is up to date with what it uses.")
  say("\nAdd any of them with antonio-ui add <name>.")
}

// ---------- resolve and the MCP server ----------

// antonio-ui resolve "<ask>": the piece that answers it, why, the
// runner-up, and how to add it. The same answer the site's /resolve gives.
async function resolveCommand(ask, { json }) {
  if (!ask) stop('Say what the screen has to do, like: antonio-ui resolve "pick a date range"')
  const catalogue = await fetchCatalogue({ needed: true })
  const answer = resolveAsk(catalogue, ask, { site })
  if (json) {
    console.log(JSON.stringify(answer ?? { ask, piece: null }, null, 2))
    process.exit(answer ? 0 : 1)
  }
  if (!answer) {
    say(`Nothing in António answers "${ask}" yet. If an app needs it, log it as a gap.`)
    process.exit(1)
  }
  say(`${answer.piece.name}${answer.piece.status === "experimental" ? " (experimental)" : ""}\n`)
  for (const line of wrapped("", answer.reason, 2)) say(line)
  if (answer.options.length > 1) {
    say("\nEasily taken for each other:")
    for (const { name, when } of answer.options) step(`${name}: ${when}`)
  } else if (answer.runnerUp) step(`Runner-up: ${answer.runnerUp.name}.`)
  say("")
  step(answer.piece.install)
  step(`Example: ${answer.piece.example}`)
}

// antonio-ui mcp: António as an MCP server on stdio, for agents and app
// builders. Three tools: resolve (an ask to a piece, with the reason and
// the runner-up), example (a piece's page as Markdown: what it is for, its
// code and props) and install (adds pieces to the app the server runs in).
// No dependencies: the protocol is JSON lines on stdin and stdout.
async function mcp() {
  serving = true
  const version = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "..", "package.json"), "utf8")).version
  const tools = [
    {
      name: "resolve",
      description: "Find the António piece or block for what a screen has to do, like 'pick a date range' or 'confirm a destructive action'. Describe what it looks like if you don't know its name, like 'a bar across the top with links and tools'. Returns the piece, or a combination of pieces, why it fits, up to three options with when to use each, the runner-up, its install command and where its example is. Same ask, same answer, every time.",
      inputSchema: { type: "object", properties: { ask: { type: "string", description: "What the UI has to do, in plain words." } }, required: ["ask"] },
    },
    {
      name: "example",
      description: "An António piece or block's page as Markdown: when to use it, its code and its props. Name it as the catalogue does: date-picker, alert-dialog, sign-in.",
      inputSchema: { type: "object", properties: { name: { type: "string" } }, required: ["name"] },
    },
    {
      name: "suggest",
      description: "What António has for the app this server runs in: archived pieces it still uses and their replacements, pieces and blocks added since it last took any, and pieces that go with the ones it uses.",
      inputSchema: { type: "object", properties: {} },
    },
    {
      name: "install",
      description: "Add António pieces or blocks to the app this server runs in (npx antonio-ui add). It never replaces a file that is not António's or one the app edited. An archived name adds its replacement.",
      inputSchema: { type: "object", properties: { names: { type: "array", items: { type: "string" }, minItems: 1 } }, required: ["names"] },
    },
  ]
  const text = (value, isError = false) => ({ content: [{ type: "text", text: typeof value === "string" ? value : JSON.stringify(value, null, 2) }], ...(isError && { isError: true }) })
  async function call(name, args = {}) {
    if (name === "resolve") {
      const catalogue = await fetchCatalogue()
      if (!catalogue) return text(`Could not read António's catalogue at ${site}/catalogue.json.`, true)
      const answer = resolveAsk(catalogue, String(args.ask ?? ""), { site })
      return answer ? text(answer) : text(`Nothing in António answers "${args.ask}" yet. Build it from core pieces and log the gap.`, true)
    }
    if (name === "example") {
      const catalogue = await fetchCatalogue()
      const combination = catalogue?.combinations?.find((each) => each.slug === args.name)
      const item = combination ? { ...combination, status: "stable", path: `/combinations/${combination.slug}` } : catalogue?.items.find((i) => (i.kind === "piece" || i.kind === "block") && (i.slug === args.name || i.aliases.some((alias) => alias.split("/").pop() === args.name)))
      if (!item) return text(`There is no António piece or block called "${args.name}". Use resolve to find one.`, true)
      try {
        const response = await fetch(`${site}${item.status === "archived" && item.supersededBy ? item.path.replace(item.slug, item.supersededBy) : item.path}.md`)
        if (!response.ok) return text(`António's site answered ${response.status} for ${item.name}'s page.`, true)
        return text(await response.text())
      } catch (error) {
        return text(`Could not reach António's site: ${error.message}`, true)
      }
    }
    if (name === "suggest") {
      try {
        return text(await suggestions())
      } catch (error) {
        return text(`Could not read this app: ${error.message}`, true)
      }
    }
    if (name === "install") {
      const names = Array.isArray(args.names) ? args.names.map(String).filter((n) => /^[a-z0-9@/-]+$/.test(n)) : []
      if (!names.length) return text("Name the pieces to add, like [\"date-picker\"].", true)
      const result = await new Promise((done) => {
        const child = spawn(process.execPath, [fileURLToPath(import.meta.url), "add", ...names], { cwd: root, env: process.env })
        let output = ""
        child.stdout.on("data", (chunk) => (output += chunk))
        child.stderr.on("data", (chunk) => (output += chunk))
        child.on("close", (code) => done({ code, output }))
      })
      return text(result.output.trim() || `antonio-ui add ended with ${result.code}`, result.code !== 0)
    }
    return null
  }
  const send = (message) => process.stdout.write(`${JSON.stringify({ jsonrpc: "2.0", ...message })}\n`)
  for await (const line of lines({ input: process.stdin })) {
    if (!line.trim()) continue
    let message
    try {
      message = JSON.parse(line)
    } catch {
      send({ id: null, error: { code: -32700, message: "Parse error" } })
      continue
    }
    const { id, method, params } = message
    if (id === undefined) continue // a notification
    if (method === "initialize") send({ id, result: { protocolVersion: params?.protocolVersion ?? "2025-06-18", capabilities: { tools: {} }, serverInfo: { name: "antonio", version } } })
    else if (method === "ping") send({ id, result: {} })
    else if (method === "tools/list") send({ id, result: { tools } })
    else if (method === "tools/call") {
      const result = await call(params?.name, params?.arguments).catch((error) => text(error.message, true))
      if (result) send({ id, result })
      else send({ id, error: { code: -32602, message: `Unknown tool: ${params?.name}` } })
    } else send({ id, error: { code: -32601, message: `Method not found: ${method}` } })
  }
}

// ---------- main ----------

const help = `António

  antonio-ui init                 Set up this app for António. New app or existing, safe to run again.
  antonio-ui add <name...>        Add pieces by name, like: add button card
  antonio-ui add all              Add every piece.
  antonio-ui add brand            Add brand.css, for the app's own accent.
  antonio-ui add brand --accent "#0f766e"
                                  Work brand.css out from an accent, Day and Night, contrast checked.
                                  --base warm or cool tints the greys; --contrast soft or high.
                                  --page "#f7f1e6" colours the page; cards, the frame and words follow.
  antonio-ui add theme            Update the theme file.
  antonio-ui add skill            Add António's agent skill, so agents build the António way.
  antonio-ui update               See what António changed since, and update the pieces this app did not edit.
  antonio-ui update <name...>     The same for some pieces only.
  antonio-ui check                Read this app against António's rules: where it breaks them, and the fix.
  antonio-ui check <path...>      The same for some folders or files only.
  antonio-ui look <address...>    Look at the finished page: drawn at five sizes, Day and Night, measured, on one sheet.
                                  Like: look localhost:3000/bookings. --quick is faster. Needs Chrome.
  antonio-ui check --usage        Write antonio-usage.json: which António pieces each screen uses.
  antonio-ui resolve "<ask>"      Which piece answers what the screen has to do, and why. --json for agents.
  antonio-ui suggest              What António has for this app: replacements, what is new, what goes with it.
  antonio-ui mcp                  Run António as an MCP server for agents: resolve, example and install.
  antonio-ui list [job or pack]   What António has, by job: which are core and which experimental.
  antonio-ui add pack <name>      Add a pack: every piece and block for one kind of app, like: add pack reading

  --replace   let add or update replace files that are not António's, or that the app edited
              (update keeps a copy of each in .antonio-backup/ first)
  --check     update only looks: nothing is written
  --yes       update without asking
  --json      check answers in JSON, for agents and scripts
  --all       check lists every finding, not the first 8 of each rule

Pieces are named as on the site: button, menu, date-picker.`

const [command, ...given] = process.argv.slice(2)
// Options that take a value: --accent "#0f766e" or --accent=#0f766e.
const valued = {}
const rest = []
for (let i = 0; i < given.length; i++) {
  const match = given[i].match(/^--(accent|base|contrast|page)(?:=(.*))?$/)
  if (!match) rest.push(given[i])
  else valued[match[1]] = match[2] ?? given[++i] ?? ""
}
const replace = rest.includes("--replace")
const yes = rest.includes("--yes") || rest.includes("-y")
const check = rest.includes("--check")
const names = rest.filter((arg) => !arg.startsWith("-"))
// The inputs of a worked out brand file.
let look = null
if (Object.keys(valued).length) {
  if (command !== "add" || !names.map(itemName).includes("antonio-brand")) stop("--accent, --base, --contrast and --page go with: antonio-ui add brand")
  if (valued.accent !== undefined && !/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(valued.accent)) stop(`--accent takes a hex colour in quotes, like --accent "#0f766e"`)
  if (valued.page !== undefined && !/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(valued.page)) stop(`--page takes a hex colour in quotes, like --page "#f7f1e6"`)
  if (valued.base !== undefined && !(valued.base in bases)) stop(`--base is one of: ${Object.keys(bases).join(", ")}`)
  if (valued.contrast !== undefined && !contrasts.includes(valued.contrast)) stop(`--contrast is one of: ${contrasts.join(", ")}`)
  look = { accent: valued.accent, base: valued.base ?? "neutral", contrast: valued.contrast ?? "standard", page: valued.page, yes }
}

if (command === "init") await init()
else if (command === "add") {
  if (names.length === 0) stop("Name the pieces to add, like: antonio-ui add button")
  await add(names, replace, look)
} else if (command === "update") await update(names, { replace, yes, check })
else if (command === "look") await (await import("./look.mjs")).lookCommand(names, { json: rest.includes("--json"), quick: rest.includes("--quick") })
else if (command === "check" && rest.includes("--usage")) await usage()
else if (command === "resolve") await resolveCommand(rest.filter((arg) => !arg.startsWith("--")).join(" "), { json: rest.includes("--json") })
else if (command === "mcp") await mcp()
else if (command === "suggest") await suggest({ json: rest.includes("--json") })
else if (command === "list") await listCatalogue(names, { json: rest.includes("--json") })
else if (command === "check") await checkApp(names, { json: rest.includes("--json"), all: rest.includes("--all") })
else {
  say(help)
  if (command && !["help", "--help", "-h"].includes(command)) process.exit(1)
}
