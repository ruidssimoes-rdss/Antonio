#!/usr/bin/env node
// The António installer. Run in an app's folder:
//   antonio-ui init                sets the app up for António: the theme file, the
//                                  registry, the font, the check. Safe to run again.
//   antonio-ui add <name...>       adds pieces, blocks, the brand file or the check;
//                                  `add all` adds every piece. --replace lets it replace
//                                  files that are not António's.
//   antonio-ui add skill           writes António's agent skill to .claude/skills/antonio.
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
import { createWriteStream, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join } from "node:path"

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

function packageManager() {
  if (existsSync(at("pnpm-lock.yaml"))) return { name: "pnpm", add: ["add"] }
  if (existsSync(at("yarn.lock"))) return { name: "yarn", add: ["add"] }
  if (existsSync(at("bun.lockb")) || existsSync(at("bun.lock"))) return { name: "bun", add: ["add"] }
  return { name: "npm", add: ["install"] }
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

// Written only when a hash or the registry changed, so a run that changed
// nothing leaves no diff.
function writeRecord(paths) {
  const record = readRecord()
  const before = JSON.stringify({ registry: record.registry, files: record.files })
  record.registry = registryUrl
  record.files ??= {}
  for (const path of paths) if (existsSync(at(path))) record.files[path] = hash(read(path))
  record.files = Object.fromEntries(Object.entries(record.files).sort(([a], [b]) => a.localeCompare(b)))
  if (existsSync(at(recordFile)) && JSON.stringify({ registry: record.registry, files: record.files }) === before) return
  record.recorded = new Date().toISOString()
  write(recordFile, `${JSON.stringify({ registry: record.registry, recorded: record.recorded, files: record.files }, null, 2)}\n`)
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

async function init() {
  const pkg = packageJson()
  say("Setting up António\n")

  // 1. What the app is.
  const tailwind = majorOf(dependencyVersion(pkg, "tailwindcss"))
  if (tailwind !== 4) stop(`António needs tailwindcss 4 in package.json. This app has ${dependencyVersion(pkg, "tailwindcss") ?? "none"}.`)
  if (!dependencyVersion(pkg, "react")) stop("António's pieces are React components, and this app has no react in package.json.")
  const base = baseDir()
  if (base === null) stop('António\'s pieces import from "@/...". Add the alias to tsconfig.json: "paths": { "@/*": ["./src/*"] } (or "./*" without a src folder).')
  let config = readConfig()
  const entry = cssEntry(config)
  if (!entry) stop('Found no CSS file with @import "tailwindcss" (like src/app/globals.css). António\'s theme is imported from there.')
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
    await mustRun(`Installing what the theme imports: ${missing.join(", ")}`, pm.name, [...pm.add, ...missing])
  }

  // 4. The font, once: Inter on --font-sans in the root layout.
  if (next) addFont()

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
  writeRecord([path])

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

// Inter on --font-sans: one import, one line and the variable on <html>,
// beside whatever the layout already has. Never run twice.
function addFont() {
  const layout = layoutFile()
  if (!layout) return note("No root layout found: load Inter on --font-sans yourself.")
  let source = read(layout)
  if (/\bInter\b/.test(source)) return step("Inter is already in the root layout")
  const html = source.match(/<html\b[^>]*>/)
  if (!html) return attention.push(`${layout} has no <html> element: load Inter on --font-sans there yourself.`)
  let tag = html[0]
  const literal = tag.match(/className="([^"]*)"/)
  const template = tag.match(/className=\{`([^`]*)`\}/)
  const expression = tag.match(/className=\{([^}]*(?:\([^)]*\))?[^}]*)\}/)
  if (literal) tag = tag.replace(literal[0], `className={\`\${inter.variable} ${literal[1]}\`}`)
  else if (template) tag = tag.replace(template[0], `className={\`\${inter.variable} ${template[1]}\`}`)
  else if (expression) tag = tag.replace(expression[0], `className={\`\${inter.variable} \${${expression[1]}}\`}`)
  else tag = tag.replace(/<html\b/, "<html className={inter.variable}")
  source = source.replace(html[0], tag)
  const imports = [...source.matchAll(/^import[^;]*;?\s*$/gm)]
  const last = imports.at(-1)
  const end = last ? last.index + last[0].length : 0
  const semi = /;\s*$/m.test(last?.[0] ?? ";") ? ";" : ""
  source = `${source.slice(0, end)}\nimport { Inter } from "next/font/google"${semi}\n\nconst inter = Inter({ subsets: ["latin"], variable: "--font-sans" })${semi}\n${source.slice(end)}`
  write(layout, source)
  step(`Added Inter to ${layout}`)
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

  // Every file the add will write: the items and what they bring.
  const files = []
  const seen = new Set()
  const queue = [...wanted]
  while (queue.length) {
    const name = queue.shift()
    if (seen.has(name) || name === "antonio-theme" || name === "antonio-font") continue
    seen.add(name)
    const item = await fetchItem(name)
    for (const file of item.files ?? []) files.push({ item: name, path: localPath(file, config, base, entry), content: normal(asWritten(file.content, config)) })
    for (const dep of item.registryDependencies ?? []) if (dep.startsWith("@antonio/")) queue.push(dep.replace(/^@antonio\//, ""))
  }

  // Look before writing.
  const record = readRecord().files ?? {}
  const app = sourceFiles(base.replace(/\/$/, "")).filter((file) => !files.some((f) => f.path === file))
  const foreign = []
  const edited = []
  const breaks = []
  let fresh = 0
  let updates = 0
  for (const file of files) {
    if (!existsSync(at(file.path))) {
      fresh++
      continue
    }
    const local = normal(read(file.path))
    if (local === file.content) continue
    if (record[file.path] === hash(local)) updates++
    else if (record[file.path]) edited.push(file.path)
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
    say("\n--replace: replacing them.")
  }

  const before = await typeErrors()
  await mustRun("Fetching and writing the files", "npx", ["--yes", installer, "add", ...wanted.map((name) => `@antonio/${name}`), "--yes", "--overwrite"])
  writeRecord(files.map((file) => file.path))
  step(`Recorded ${files.length} António file${files.length === 1 ? "" : "s"} in ${recordFile}`)

  const after = before && (await typeErrors())
  if (after) {
    const added = [...after].filter((line) => !before.has(line))
    if (added.length) {
      attention.push(
        `The type check found ${added.length} new error${added.length === 1 ? "" : "s"} after the add:\n${added
          .slice(0, 20)
          .map((line) => `      ${line}`)
          .join("\n")}${added.length > 20 ? `\n      and ${added.length - 20} more` : ""}`
      )
    } else step("Type check: nothing new")
  }
  finish("Done.")
}

function finish(done) {
  if (attention.length) {
    say("\nNeeds your eye:")
    for (const line of attention) say(`  - ${line}`)
  }
  say(`\n${done}`)
  say("Night: put the dark class on <html> (class=\"dark\"). Day is the default.")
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

  --replace   let add replace files that are not António's, or that the app edited

Pieces are named as on the site: button, menu, date-picker.`

const [command, ...rest] = process.argv.slice(2)
const replace = rest.includes("--replace")
const names = rest.filter((arg) => !arg.startsWith("--"))

if (command === "init") await init()
else if (command === "add") {
  if (names.length === 0) stop("Name the pieces to add, like: antonio-ui add button")
  await add(names, replace)
} else {
  say(help)
  if (command && !["help", "--help", "-h"].includes(command)) process.exit(1)
}
