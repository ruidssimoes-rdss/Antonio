#!/usr/bin/env node
// António check: run it in an app before adding António pieces again. It
// finds every file in the app that came from an António registry item,
// compares it with the registry's current copy and prints three lists:
//   unchanged                 the same as the registry: safe to add again
//   changed upstream only     António changed it, the app did not: safe, it will update
//   edited locally            the app changed it: adding again would lose that work
// It exits 1 when the third list is not empty, else 0.
//
// The rule: an app never edits an António file. It wraps or composes the
// piece in a file of its own. To update: npx antonio-ui update, which runs
// the same comparison, says what changed and updates what is safe.
//
// How it tells an edit from an upstream change: the installer records the
// hash of every file it writes in antonio-installed.json, on its own, after
// every add. Later, a file that differs from the registry but still matches
// its record was changed upstream only; one that no longer matches its
// record was edited in the app. Without a record a difference cannot be
// told apart, so the file is listed as edited locally, to be safe.
//
// --record writes that record by hand, from the files as they are now. It
// is for an app set up before the installer recorded on its own: run after
// an edit, it would record the edit as António's.
//
// The registry's address comes from the app's components.json
// ("registries": { "@antonio": ".../r/{name}.json" }). No dependencies.
// The check never writes or deletes a file; --record writes only
// antonio-installed.json.

import { createHash } from "node:crypto"
import { existsSync, readFileSync, writeFileSync } from "node:fs"
import { join, relative } from "node:path"

const root = process.cwd()
const recordFile = "antonio-installed.json"
const recording = process.argv.includes("--record")

// Files the app is meant to edit: never compared.
const yours = new Set(["antonio-brand"])

function stop(message) {
  console.error(`António check: ${message}`)
  process.exit(2)
}

function readJson(path) {
  const text = readFileSync(path, "utf8")
  try {
    return JSON.parse(text)
  } catch {
    // tsconfig may carry comments and trailing commas.
    return JSON.parse(text.replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, "").replace(/,(\s*[}\]])/g, "$1"))
  }
}

if (!existsSync(join(root, "components.json"))) stop("no components.json here. Run it in the app's folder.")
const config = readJson(join(root, "components.json"))
const entry = config.registries?.["@antonio"]
const template = typeof entry === "string" ? entry : entry?.url
if (!template || !template.includes("{name}")) stop('components.json has no "@antonio" registry with {name} in its address.')
const itemUrl = (name) => template.replace("{name}", name)

// Where "@/" points: tsconfig's paths, else src/ when there is one.
function baseDir() {
  try {
    const paths = readJson(join(root, "tsconfig.json")).compilerOptions?.paths?.["@/*"]
    if (paths?.[0]) return paths[0].replace(/\*$/, "").replace(/^\.\//, "")
  } catch {}
  return existsSync(join(root, "src")) ? "src/" : ""
}
const base = baseDir()
const aliases = {
  components: "@/components",
  ui: "@/components/ui",
  lib: "@/lib",
  hooks: "@/hooks",
  ...config.aliases,
}
const onDisk = (alias) => (alias.startsWith("@/") ? base + alias.slice(2) : alias)

// The app path a registry file lands at.
function localPath(file) {
  const name = file.path.split("/").pop()
  const target = file.target
  // The theme and brand files sit beside the app's main CSS file.
  if (/^~\/src\/app\/(antonio|brand)\.css$/.test(target ?? "") && config.tailwind?.css) {
    return config.tailwind.css.replace(/[^/]*$/, "") + name
  }
  if (target?.startsWith("~/")) return target.slice(2)
  for (const key of ["ui", "components", "lib", "hooks"]) {
    if (target?.startsWith(`@${key}/`)) return `${onDisk(aliases[key])}/${target.slice(key.length + 2)}`
  }
  if (target) return target
  const folder = { "registry:ui": "ui", "registry:lib": "lib", "registry:hook": "hooks" }[file.type] ?? "components"
  return `${onDisk(aliases[folder])}/${name}`
}

// The registry's content as the add writes it: its imports on the app's aliases.
function asWritten(content) {
  return content
    .replaceAll("@/components/ui/", `${aliases.ui}/`)
    .replaceAll("@/components/", `${aliases.components}/`)
    .replaceAll("@/lib/", `${aliases.lib}/`)
    .replaceAll("@/hooks/", `${aliases.hooks}/`)
}

const normal = (text) => text.replace(/\r\n/g, "\n")
const hash = (text) => createHash("sha256").update(normal(text)).digest("hex")

async function getJson(url) {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`${url} answered ${response.status}`)
  return response.json()
}

let index
try {
  index = await getJson(itemUrl("registry"))
} catch (error) {
  stop(`could not read the registry: ${error.message}`)
}

// The items with a file in the app.
const present = index.items.filter(
  (item) => !yours.has(item.name) && item.files?.some((file) => existsSync(join(root, localPath(file))))
)

const files = []
for (let i = 0; i < present.length; i += 8) {
  const batch = await Promise.all(present.slice(i, i + 8).map((item) => getJson(itemUrl(item.name))))
  for (const item of batch) {
    for (const file of item.files ?? []) {
      const path = localPath(file)
      if (existsSync(join(root, path))) files.push({ path, upstream: normal(asWritten(file.content)), local: normal(readFileSync(join(root, path), "utf8")) })
    }
  }
}
files.sort((a, b) => a.path.localeCompare(b.path))

if (recording) {
  // The installer's own notes (upstream, items) are kept; a file that is the
  // same as the registry's copy is noted as António's latest.
  const kept = existsSync(join(root, recordFile)) ? readJson(join(root, recordFile)) : {}
  const upstream = { ...kept.upstream, ...Object.fromEntries(files.filter((file) => file.local === file.upstream).map((file) => [file.path, hash(file.upstream)])) }
  const record = {
    registry: template,
    recorded: new Date().toISOString(),
    files: Object.fromEntries(files.map((file) => [file.path, hash(file.local)])),
    upstream: Object.fromEntries(Object.entries(upstream).sort(([a], [b]) => a.localeCompare(b))),
    ...(kept.items ? { items: kept.items } : {}),
  }
  writeFileSync(join(root, recordFile), `${JSON.stringify(record, null, 2)}\n`)
  const differ = files.filter((file) => file.local !== file.upstream)
  console.log(`António check: recorded ${files.length} file${files.length === 1 ? "" : "s"} in ${recordFile}.`)
  if (differ.length) {
    console.log(`Already different from the registry, recorded as they are:\n${differ.map((file) => `  ${file.path}`).join("\n")}`)
  }
  process.exit(0)
}

const record = existsSync(join(root, recordFile)) ? readJson(join(root, recordFile)).files ?? {} : null

const unchanged = []
const upstream = []
const edited = []
for (const file of files) {
  if (file.local === file.upstream) unchanged.push(file.path)
  else if (record?.[file.path] === hash(file.local)) upstream.push(file.path)
  else edited.push(record?.[file.path] ? file.path : `${file.path}  (no record: cannot tell an edit from an upstream change)`)
}

const list = (title, paths) => `${title}: ${paths.length}\n${paths.map((path) => `  ${path}`).join("\n")}${paths.length ? "\n" : ""}`
console.log(`António check: ${files.length} António file${files.length === 1 ? "" : "s"} in ${relative(process.cwd(), root) || "this app"}, against ${template}`)
if (!record) console.log(`No ${recordFile}: the installer writes it on the next add, so edits and upstream changes can be told apart.`)
console.log("")
console.log(list("Unchanged (safe to add again)", unchanged))
console.log(list("Changed upstream only (safe, will update)", upstream))
console.log(list("Edited locally (adding again would lose work)", edited))
if (edited.length) {
  console.log("Move each edit into a file of the app's own that wraps or composes the piece, then add it again with --replace, which puts António's file back.")
  process.exit(1)
}
console.log("Safe to add again.")
