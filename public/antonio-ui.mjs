#!/usr/bin/env node
// The António installer. Run in an app's folder:
//   antonio-ui init                sets the app up for António: the theme file, the
//                                  registry, the font, the check. Safe to run again.
//   antonio-ui add <name...>       adds pieces, blocks, the brand file or the check;
//                                  `add all` adds every piece. --replace lets it replace
//                                  files that are not António's.
//   antonio-ui add skill           writes António's agent skill to .claude/skills/antonio.
//   antonio-ui update [name...]    finds the pieces in the app that António has
//                                  changed since, says what changed, and updates
//                                  the ones the app did not edit. --check only
//                                  looks; --yes skips the question.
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
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"
import { createInterface } from "node:readline/promises"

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
  popup: "inline-select",
}
const itemName = (name) => aliases[name] ?? name.replace(/^@antonio\//, "")

// ---------- small helpers ----------

const log = join(tmpdir(), `antonio-ui-${Date.now()}.log`)
let logStream
const say = (line = "") => console.log(line)
const step = (line) => console.log(`  ${line}`)
const note = (line) => console.log(`    ${line}`)
const attention = []

function stop(message) {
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
        if (response.status === 404) stop(`There is no António item called "${name}". Pieces are named as on the site: button, menu, date-picker.`)
        if (!response.ok) stop(`António's registry answered ${response.status} for ${url}.`)
        return response.json()
      })()
    )
  }
  return items.get(name)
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
// as the Requirements on the site (get-started/install#requirements).
const requirementsUrl = `${site}/get-started/install#requirements`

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
  addFont()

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
// variable on <html>, beside whatever the layout already has. A font the
// layout already loads is left alone, so running again changes nothing.
// Without them the theme falls back to the system's own sans and mono.
const fonts = [
  { name: "Inter", call: "Inter", local: "inter", variable: "--font-sans" },
  { name: "Geist Mono", call: "Geist_Mono", local: "geistMono", variable: "--font-geist-mono" },
]

function addFont() {
  const layout = layoutFile()
  if (!layout) return note("No root layout found: load Inter on --font-sans and Geist Mono on --font-geist-mono yourself.")
  let source = read(layout)
  const wanted = fonts.filter(({ call, variable }) => !new RegExp(`\\b${call}\\b`).test(source) && !source.includes(`"${variable}"`))
  if (wanted.length === 0) return step("The fonts are already in the root layout")
  const html = source.match(/<html\b[^>]*>/)
  if (!html) return attention.push(`${layout} has no <html> element: load ${wanted.map(({ name, variable }) => `${name} on ${variable}`).join(" and ")} there yourself.`)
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
    `import { ${wanted.map(({ call }) => call).join(", ")} } from "next/font/google"${semi}`,
    "",
    ...wanted.map(({ call, local, variable }) => `const ${local} = ${call}({ subsets: ["latin"], variable: "${variable}" })${semi}`),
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

async function writeBrand(config, entry) {
  const item = await fetchItem("antonio-brand")
  const file = item.files[0]
  const path = localPath(file, config, baseDir() ?? "", entry)
  if (existsSync(at(path))) step(`${path} is yours and stays as it is`)
  else {
    write(path, file.content)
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

async function add(names, replace) {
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
  say(`Adding ${names.join(", ")}\n`)

  // The special items.
  const wanted = []
  for (const raw of names) {
    const name = itemName(raw)
    if (name === "antonio-theme") await writeTheme(config, entry)
    else if (name === "antonio-brand") await writeBrand(config, entry)
    else if (name === "antonio-check") await writeCheck()
    else if (name === "antonio-font") addFont()
    else if (name === "antonio-all") {
      const all = await fetchItem("antonio-all")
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
  for (const word of text.split(/\s+/)) {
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

// ---------- main ----------

const help = `António

  antonio-ui init                 Set up this app for António. New app or existing, safe to run again.
  antonio-ui add <name...>        Add pieces by name, like: add button card
  antonio-ui add all              Add every piece.
  antonio-ui add brand            Add brand.css, for the app's own accent.
  antonio-ui add theme            Update the theme file.
  antonio-ui add skill            Add António's agent skill, so agents build the António way.
  antonio-ui update               See what António changed since, and update the pieces this app did not edit.
  antonio-ui update <name...>     The same for some pieces only.

  --replace   let add or update replace files that are not António's, or that the app edited
              (update keeps a copy of each in .antonio-backup/ first)
  --check     update only looks: nothing is written
  --yes       update without asking

Pieces are named as on the site: button, menu, date-picker.`

const [command, ...rest] = process.argv.slice(2)
const replace = rest.includes("--replace")
const yes = rest.includes("--yes") || rest.includes("-y")
const check = rest.includes("--check")
const names = rest.filter((arg) => !arg.startsWith("-"))

if (command === "init") await init()
else if (command === "add") {
  if (names.length === 0) stop("Name the pieces to add, like: antonio-ui add button")
  await add(names, replace)
} else if (command === "update") await update(names, { replace, yes, check })
else {
  say(help)
  if (command && !["help", "--help", "-h"].includes(command)) process.exit(1)
}
