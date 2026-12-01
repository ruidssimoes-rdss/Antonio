#!/usr/bin/env node
// The António installer. Two commands, run in an app's folder:
//   antonio-ui init            sets the app up and adds the António theme
//   antonio-ui add <piece...>  adds pieces, blocks or the brand; `add all` adds every piece
// Each step runs the registry installer underneath (pinned below) with the
// António registry address. Its own output goes to a log file, so what the
// person reads is António's: one line per step, and the log's path if a
// step fails.
import { spawn } from "node:child_process"
import { createWriteStream, existsSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

const installer = "shadcn@4.23.1"
// ANTONIO_REGISTRY_URL points the installer at another copy of the site,
// for testing a build before it is live.
const site = (process.env.ANTONIO_REGISTRY_URL ?? "https://antonio-ui.vercel.app").replace(/\/$/, "")
const registry = `@antonio=${site}/r/{name}.json`

// Short names for the items that carry an antonio- prefix in the registry.
const aliases = { all: "antonio-all", theme: "antonio-theme", brand: "antonio-brand", icons: "antonio-icons", check: "antonio-check" }
const item = (name) => `@antonio/${aliases[name] ?? name}`

const log = join(tmpdir(), `antonio-ui-${Date.now()}.log`)
let logStream

function run(args) {
  logStream ??= createWriteStream(log)
  logStream.write(`\n$ npx ${installer} ${args.join(" ")}\n`)
  return new Promise((done) => {
    const child = spawn("npx", ["--yes", installer, ...args], {
      stdio: ["ignore", "pipe", "pipe"],
      shell: process.platform === "win32",
    })
    child.stdout.pipe(logStream, { end: false })
    child.stderr.pipe(logStream, { end: false })
    child.on("error", (error) => {
      logStream.write(`${error.message}\n`)
      done(1)
    })
    child.on("close", (code) => done(code ?? 1))
  })
}

async function step(label, args) {
  process.stdout.write(`  ${label}\n`)
  const code = await run(args)
  if (code !== 0) {
    console.error(`\nThat step did not finish. What happened is in ${log}`)
    process.exit(1)
  }
}

function needsApp() {
  if (!existsSync("package.json")) {
    console.error("Run this in your app's folder: there is no package.json here.")
    process.exit(1)
  }
}

const help = `António

  npx antonio-ui init             Set up this app for António and add the theme.
  npx antonio-ui add <piece...>   Add pieces by name, like: add button card
  npx antonio-ui add all          Add every piece.
  npx antonio-ui add brand        Add a starter brand.css for the app's own accent.

Pieces are named as on the site: button, dropdown-menu, date-picker.
Adding a piece that is already in the app replaces it with António's copy.`

async function main() {
  const [command, ...rest] = process.argv.slice(2)

  if (command === "init") {
    needsApp()
    console.log("Setting up António\n")
    await step("Preparing the app", ["init", "-b", "base", "-d", "--no-monorepo", "--yes"])
    await step("Connecting the António registry", ["registry", "add", registry])
    await step("Adding the theme: every token, Day and Night, the motion and Inter", ["add", item("theme"), "--yes", "--overwrite"])
    console.log("\nDone. Add a piece next: npx antonio-ui add button")
    return
  }

  if (command === "add") {
    needsApp()
    if (rest.length === 0) {
      console.error("Name the pieces to add, like: npx antonio-ui add button")
      process.exit(1)
    }
    if (!existsSync("components.json")) {
      console.error("This app is not set up for António yet. Run npx antonio-ui init first.")
      process.exit(1)
    }
    const what = rest.length === 1 && rest[0] === "all" ? "every piece" : rest.join(", ")
    console.log(`Adding ${what}\n`)
    await step("Fetching and writing the files", ["add", ...rest.map(item), "--yes", "--overwrite"])
    console.log("\nDone.")
    return
  }

  console.log(help)
  if (command && command !== "help" && command !== "--help" && command !== "-h") process.exit(1)
}

await main()
logStream?.end()
