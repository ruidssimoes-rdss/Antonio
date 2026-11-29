// Habit 4, the visual check: every block and App Shell, shot at 1440 and on
// a phone (390) in Day and Night (each state of a block with states),
// compared with the baselines in tests/blocks. npm run check:merge runs it
// with the build, lint and type check in one command before a merge. Run it against a server that is already up:
//
//   npm run check:blocks -- 3290                    check (port, default 3000)
//   npm run check:blocks -- 3290 --update           refresh every baseline
//   npm run check:blocks -- 3290 --update sign-in   refresh only Sign in
//
// It fails when a shot differs from its baseline by more than a few pixels,
// writes the shot and a diff image to tests/blocks/diff (not committed),
// and prints the command that refreshes the changed ones. A refresh after
// a piece change on purpose goes in the same commit as the piece change.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { join, relative } from "node:path"
import { chromium } from "playwright"
import { PNG } from "pngjs"
import pixelmatch from "pixelmatch"

const root = join(import.meta.dirname, "..")
const dir = join(root, "tests/blocks")
const diffDir = join(dir, "diff")

// Views a block reaches only through its own buttons, shot too: Empty
// states' list is where its Table shows.
const extraStates = { "empty-states": ["list"] }

// What is shot: [name, path, states]. Blocks come from their list, so a new
// block is checked from its first build; App Shell is its Library preview.
function targets() {
  const source = readFileSync(join(root, "src/app/blocks/blocks.tsx"), "utf8")
  const list = []
  for (const entry of source.split(/\n  \{\n/).slice(1)) {
    const slug = entry.match(/slug: "([^"]+)"/)?.[1]
    if (!slug) continue
    const states = [...(entry.match(/states: \[([\s\S]*?)\]/)?.[1] ?? "").matchAll(/value: "([^"]+)"/g)].map((m) => m[1])
    states.push(...(extraStates[slug] ?? []))
    list.push({ block: slug, path: `/blocks/${slug}/preview`, states: states.length ? states : [null] })
  }
  list.push({ block: "app-shell", path: "/library/app-shell/preview", states: [null] })
  return list
}

// Pixels allowed to differ before a shot counts as changed (out of about
// 1.3 million), so a stray antialiased edge never fails the check.
const tolerance = 10

// How far a pixel's colour may move before it counts (pixelmatch, 0 to 1).
// 0.01 sees a token moving one step on the grey scale (the sidebar's Night
// shade, a quiet text step); the library's 0.1 let those through.
const colourThreshold = 0.01

const args = process.argv.slice(2)
const port = args.find((arg) => /^\d+$/.test(arg)) ?? "3000"
const updating = args.includes("--update")
const only = args.filter((arg) => !/^\d+$/.test(arg) && arg !== "--update")
const base = `http://localhost:${port}`

const all = targets()
for (const name of only) {
  if (!all.some((target) => target.block === name)) {
    console.error(`check:blocks: no block named "${name}". Blocks: ${all.map((target) => target.block).join(", ")}`)
    process.exit(1)
  }
}

try {
  await fetch(base, { method: "HEAD" })
} catch {
  console.error(`check:blocks: nothing answers at ${base}. Start the site first (npm run build, then npx next start -p ${port}), then run this again.`)
  process.exit(1)
}

mkdirSync(dir, { recursive: true })
rmSync(diffDir, { recursive: true, force: true })

const browser = await chromium.launch()
const changed = new Map()
const missing = []
let shots = 0

// The desktop shot keeps the plain name; the phone shot ends in -390.
const sizes = [
  { width: 1440, height: 900, suffix: null },
  { width: 390, height: 844, suffix: "390" },
]

for (const theme of ["light", "dark"]) for (const size of sizes) {
  // Reduced motion, so nothing is caught mid move; at rest the blocks look
  // the same either way.
  const context = await browser.newContext({
    viewport: { width: size.width, height: size.height },
    deviceScaleFactor: 1,
    colorScheme: theme,
    reducedMotion: "reduce",
  })
  const page = await context.newPage()
  for (const { block, path, states } of all) {
    if (updating && only.length && !only.includes(block)) continue
    for (const state of states) {
      const name = [block, state, theme === "light" ? "day" : "night", size.suffix].filter(Boolean).join("-")
      const query = new URLSearchParams({ theme, ...(state ? { state } : {}) })
      const response = await page.goto(`${base}${path}?${query}`, { waitUntil: "networkidle" })
      if (!response?.ok()) {
        console.error(`check:blocks: ${path} answered ${response?.status()}`)
        process.exit(1)
      }
      // The block frame stays hidden until it has its theme.
      await page.waitForFunction(() => !document.querySelector(".h-dvh.invisible") && document.fonts.status === "loaded")
      await page.waitForTimeout(300)
      const shot = await page.screenshot({ animations: "disabled", caret: "hide" })
      shots++
      const file = join(dir, `${name}.png`)

      if (updating) {
        writeFileSync(file, shot)
        continue
      }
      if (!existsSync(file)) {
        missing.push({ name, block })
        continue
      }
      const expected = PNG.sync.read(readFileSync(file))
      const actual = PNG.sync.read(shot)
      const { width, height } = expected
      let count = width * height
      let diff = null
      if (actual.width === width && actual.height === height) {
        diff = new PNG({ width, height })
        count = pixelmatch(expected.data, actual.data, diff.data, width, height, { threshold: colourThreshold })
      }
      if (count > tolerance) {
        mkdirSync(diffDir, { recursive: true })
        writeFileSync(join(diffDir, `${name}.actual.png`), shot)
        if (diff) writeFileSync(join(diffDir, `${name}.diff.png`), PNG.sync.write(diff))
        changed.set(block, [...(changed.get(block) ?? []), `${name} (${count} pixels)`])
      }
    }
  }
  await context.close()
}
await browser.close()

if (updating) {
  console.log(`check:blocks: ${shots} baselines written to ${relative(root, dir)}. Commit them with the change that moved them.`)
  process.exit(0)
}

if (changed.size || missing.length) {
  if (changed.size) {
    console.error(`check:blocks: ${changed.size} block${changed.size === 1 ? "" : "s"} changed:`)
    for (const [block, names] of changed) console.error(`  ${block}: ${names.join(", ")}`)
    console.error(`Shots and diff images (changes in red): ${relative(root, diffDir)}/`)
  }
  if (missing.length) console.error(`No baseline yet for: ${missing.map((m) => m.name).join(", ")}`)
  const blocks = [...new Set([...changed.keys(), ...missing.map((m) => m.block)])]
  console.error(`\nIf the change is on purpose, refresh and commit the new baselines with it:\n  npm run check:blocks -- ${port} --update ${blocks.join(" ")}`)
  process.exit(1)
}
console.log(`check:blocks: ${shots} shots match their baselines`)
