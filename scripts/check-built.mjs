// Runs after every build. The built stylesheet must hold what the source
// declares today: each value of the theme and the site's own, and each of the
// site's utilities. One compiled from an older theme stops the build here.
import { readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"

const root = join(import.meta.dirname, "..")
const chunks = join(root, ".next/static")
const built = readdirSync(chunks, { recursive: true })
  .filter((file) => file.endsWith(".css"))
  .map((file) => readFileSync(join(chunks, file), "utf8"))
  .join("\n")
const source = (file) => readFileSync(join(root, "src/app", file), "utf8").replace(/\/\*[\s\S]*?\*\//g, "")
const theme = source("globals.css")
const site = source("system/system.css")

const themeValues = [...theme.matchAll(/(?:^|\n):root[^{]*\{([^}]*)\}/g)].flatMap(([, body]) => [...body.matchAll(/(--[\w-]+)\s*:/g)].map(([, name]) => name))
const siteValues = [...site.matchAll(/(--[\w-]+)\s*:/g)].map(([, name]) => name)
const missing = [...new Set([...themeValues, ...siteValues])].filter((name) => !built.includes(`${name}:`))
missing.push(...[...site.matchAll(/@utility ([\w-]+)/g)].map(([, name]) => `.${name}`).filter((name) => !built.includes(name)))

if (missing.length) {
  console.error(`check-built: the built stylesheet is not this source's. Missing: ${missing.join(", ")}`)
  process.exit(1)
}
console.log(`check-built: the stylesheet holds all ${new Set([...themeValues, ...siteValues]).size} values of the theme and the site`)
