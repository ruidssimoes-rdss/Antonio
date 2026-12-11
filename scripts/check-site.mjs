// The site's own check: every page of the built site against António's
// layout rules, and a set of its pages against pictures. CI runs it on every
// push and pull request; npm run check:merge runs it before a merge. Run it
// against a server that is already up:
//
//   npm run check:site -- 3290                 check (port, default 3000)
//   npm run check:site -- 3290 --update        refresh every picture
//   npm run check:site -- 3290 --update home   refresh only the landing's
//   npm run check:site -- 3290 --rules         the rules only, no pictures
//
// The rules, on every page in the sitemap and every Catalogue job, at
// 1440px in Day and on a phone (390px) in Night:
//   1. The page answers.
//   2. No sideways scroll.
//   3. The top row's buttons stay inside the page column (rule 13).
//   4. The breadcrumb stays on one line, and no visible title in the panel: the breadcrumb names the page (rule 13).
//   5. No text cut off without an ellipsis, outside a piece's own demo.
//   6. Every button and link has a name.
//   7. No broken pictures and no errors in the console.
//   8. Previous and next span the content: the next link ends on the right
//      edge of the widest block on the page, not part way across.
//
// The pictures: the first screen of one page of each kind, at 1440px and on
// a phone, in Day and Night, compared with tests/site/<platform>. Rendering
// differs between systems, so each platform keeps its own set: CI's is
// tests/site/linux, made in the same Playwright image CI runs in. With no
// set for the platform it runs on, the pictures are skipped and said so.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { join, relative } from "node:path"
import { chromium } from "playwright"
import { PNG } from "pngjs"
import pixelmatch from "pixelmatch"

const root = join(import.meta.dirname, "..")
const { version } = JSON.parse(readFileSync(join(root, "package.json"), "utf8"))
const args = process.argv.slice(2)
const port = args.find((arg) => /^\d+$/.test(arg)) ?? "3000"
const updating = args.includes("--update")
const rulesOnly = args.includes("--rules")
const only = args.filter((arg) => !/^\d+$/.test(arg) && !arg.startsWith("--"))
const base = `http://localhost:${port}`
const dir = join(root, "tests/site", process.platform)
const diffDir = join(root, "tests/site/diff")

// One page of each kind: the landing, Get started and its guide, the
// Catalogue (grid, list, a job), a pack, an overview and a page of each
// section, a piece with one demo and one with several, a block, a pattern,
// the Rules and Credits.
const pictures = {
  home: "/",
  "get-started": "/get-started",
  install: "/get-started/install",
  catalogue: "/catalogue",
  "catalogue-list": "/catalogue#list",
  "catalogue-forms": "/catalogue?job=forms",
  packs: "/packs",
  "pack-reading": "/packs/reading",
  foundations: "/foundations",
  colour: "/foundations/colour",
  spacing: "/foundations/spacing",
  motion: "/motion",
  genie: "/motion/genie",
  button: "/library/button",
  "data-table": "/library/data-table",
  "app-shell": "/library/app-shell",
  "sign-in": "/blocks/sign-in",
  patterns: "/patterns",
  "pattern-list": "/patterns/list",
  rules: "/patterns/rules",
  credits: "/credits",
}

// Pixels allowed to differ before a picture counts as changed, and how far a
// pixel's colour may move first (as in the blocks' check).
const tolerance = 10
const colourThreshold = 0.01

try {
  await fetch(base, { method: "HEAD" })
} catch {
  console.error(`check:site: nothing answers at ${base}. Start the site first (npm run build, then npx next start -p ${port}), then run this again.`)
  process.exit(1)
}

async function routes() {
  const xml = await (await fetch(`${base}/sitemap.xml`)).text()
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
  const { jobs } = JSON.parse(readFileSync(join(root, "src/catalogue/catalogue.json"), "utf8"))
  return [...new Set(paths), ...jobs.map((job) => `/catalogue?job=${job.toLowerCase()}`)]
}

// Runs in the page: what the rules look at.
function probe() {
  const shown = (el) => {
    const box = el.getBoundingClientRect()
    const style = getComputedStyle(el)
    return box.width > 1 && box.height > 1 && style.visibility !== "hidden" && style.display !== "none" && !el.closest(".sr-only,[aria-hidden=true],[inert]")
  }
  // A piece's own demo may do anything a screen does (a reader's title, a
  // cut line on purpose), so the rules look only at the site around it.
  const site = (el) => !el.closest("[data-demo-stage],[data-slot=screen-stage],[data-preview]")
  const name = (el) => {
    const parts = []
    for (let e = el; e && e.nodeType === 1 && parts.length < 3; e = e.parentElement) parts.unshift(e.getAttribute("data-slot") ?? e.tagName.toLowerCase())
    return `${parts.join(" > ")} "${(el.textContent ?? "").trim().slice(0, 30)}"`
  }
  const problems = []
  const sideways = document.scrollingElement.scrollWidth - innerWidth
  if (sideways > 0) problems.push(`scrolls sideways by ${sideways}px`)

  const column = document.querySelector("[data-slot=page-column]")?.getBoundingClientRect()
  const actions = document.querySelector("[data-slot=page-header-actions]")?.getBoundingClientRect()
  if (column && actions && actions.width > 1 && (actions.right > column.right + 1 || actions.left < column.left - 1)) {
    problems.push(`the top row's buttons run ${Math.round(Math.max(actions.right - column.right, column.left - actions.left))}px outside the page column`)
  }

  const next = document.querySelector("[data-page-content] a[rel=next]")
  if (next && shown(next)) {
    const content = next.closest("[data-page-content]")
    const edge = Math.max(...[...content.children].filter(shown).map((child) => child.getBoundingClientRect().right))
    const gap = Math.round(edge - next.getBoundingClientRect().right)
    if (gap > 2) problems.push(`the next link stops ${gap}px short of the content's right edge`)
  }

  for (const trail of document.querySelectorAll("[data-slot=breadcrumb-list]")) {
    if (shown(trail) && site(trail) && trail.closest("[data-slot=app-shell-strip],[data-slot=app-shell-tab]") && trail.getBoundingClientRect().height > 24) problems.push(`the breadcrumb runs onto ${Math.round(trail.getBoundingClientRect().height / 16)} lines`)
  }

  for (const el of document.querySelectorAll("body *")) {
    if (!shown(el) || !site(el)) continue
    const style = getComputedStyle(el)
    if (el.tagName === "H1" && el.closest("[data-slot=app-shell-content]")) problems.push(`a visible title in the panel: ${name(el)}`)
    const text = [...el.childNodes].some((node) => node.nodeType === 3 && node.textContent.trim())
    if (text && el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 1 && /hidden|clip/.test(style.overflowX) && style.textOverflow !== "ellipsis") problems.push(`text cut off without an ellipsis: ${name(el)}`)
    const control = el.tagName === "BUTTON" || el.tagName === "A" || el.getAttribute("role") === "button"
    if (control && !(el.getAttribute("aria-label") || el.getAttribute("aria-labelledby") || el.textContent.trim() || el.title)) problems.push(`a ${el.tagName.toLowerCase()} with no name: ${name(el)}`)
    if (el.tagName === "IMG" && el.complete && el.naturalWidth === 0) problems.push(`a broken picture: ${el.getAttribute("src")}`)
  }
  return [...new Set(problems)]
}

// Settled: fonts in, the tiles' previews loaded (they load as they come into
// view), and a moment for their fade. Pages that play a film never go quiet,
// so the wait for the network gives up after 5 seconds.
async function settle(page, still = false) {
  await page.evaluate(() => document.fonts.ready)
  if (still) {
    await page.waitForLoadState("networkidle", { timeout: 5000 }).catch(() => {})
    await page.waitForTimeout(1000)
  } else await page.waitForTimeout(300)
}

const browser = await chromium.launch()
const failures = []

// The rules, four pages at a time in each of the two looks.
if (!updating) {
  const all = await routes()
  const looks = [
    { width: 1440, height: 900, colorScheme: "light", label: "1440, Day" },
    { width: 390, height: 844, colorScheme: "dark", label: "phone, Night", isMobile: true, hasTouch: true },
  ]
  for (const look of looks) {
    const context = await browser.newContext({ viewport: { width: look.width, height: look.height }, colorScheme: look.colorScheme, reducedMotion: "reduce", isMobile: look.isMobile, hasTouch: look.hasTouch })
    const queue = [...all]
    await Promise.all(
      Array.from({ length: 4 }, async () => {
        const page = await context.newPage()
        const errors = []
        page.on("pageerror", (error) => errors.push(String(error.message ?? error).slice(0, 120)))
        page.on("console", (message) => message.type() === "error" && errors.push(message.text().slice(0, 120)))
        for (let path = queue.shift(); path; path = queue.shift()) {
          errors.length = 0
          const response = await page.goto(base + path, { waitUntil: "load" })
          if (!response?.ok()) {
            failures.push(`${path} (${look.label}): answered ${response?.status()}`)
            continue
          }
          await settle(page)
          const problems = [...(await page.evaluate(probe)), ...errors.map((error) => `console error: ${error}`)]
          for (const problem of problems) failures.push(`${path} (${look.label}): ${problem}`)
        }
        await page.close()
      }),
    )
    await context.close()
  }
  console.log(`check:site: rules checked on ${all.length} pages at 1440px in Day and on a phone in Night`)
}

// The pictures.
let shots = 0
const changed = []
const missing = []
if (!rulesOnly && (updating || existsSync(dir))) {
  mkdirSync(dir, { recursive: true })
  rmSync(diffDir, { recursive: true, force: true })
  for (const name of only) {
    if (!pictures[name]) {
      console.error(`check:site: no picture named "${name}". Pictures: ${Object.keys(pictures).join(", ")}`)
      process.exit(1)
    }
  }
  const sizes = [
    { width: 1440, height: 900, suffix: null },
    { width: 390, height: 844, suffix: "390", isMobile: true, hasTouch: true },
  ]
  for (const theme of ["light", "dark"]) for (const size of sizes) {
    const context = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      deviceScaleFactor: 1,
      colorScheme: theme,
      reducedMotion: "reduce",
      timezoneId: "Europe/Lisbon",
      isMobile: size.isMobile,
      hasTouch: size.hasTouch,
    })
    const page = await context.newPage()
    // One fixed moment, so the landing's clock reads the same every run.
    await page.clock.setFixedTime(new Date("2026-12-01T09:00:00Z"))
    for (const [name, address] of Object.entries(pictures)) {
      if (only.length && !only.includes(name)) continue
      const [path, view] = address.split("#")
      await page.goto(base + path, { waitUntil: "load" })
      if (view === "list") {
        await page.evaluate(() => localStorage.setItem("antonio:library-view", "list"))
        await page.reload({ waitUntil: "load" })
      }
      await settle(page, true)
      // The release number shows on the landing and in the sidebar: it reads
      // 0.0.0 in the pictures, so a release does not move every one.
      await page.evaluate((current) => {
        const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
        for (let node = walk.nextNode(); node; node = walk.nextNode()) {
          if (node.nodeValue?.trim() === current) node.nodeValue = node.nodeValue.replace(current, "0.0.0")
        }
      }, version)
      const shot = await page.screenshot({ animations: "disabled", caret: "hide" })
      if (view === "list") await page.evaluate(() => localStorage.removeItem("antonio:library-view"))
      shots++
      const file = join(dir, `${[name, theme === "light" ? "day" : "night", size.suffix].filter(Boolean).join("-")}.png`)
      if (updating) {
        writeFileSync(file, shot)
        continue
      }
      if (!existsSync(file)) {
        missing.push(name)
        continue
      }
      const expected = PNG.sync.read(readFileSync(file))
      const actual = PNG.sync.read(shot)
      let count = expected.width * expected.height
      let diff = null
      if (actual.width === expected.width && actual.height === expected.height) {
        diff = new PNG({ width: expected.width, height: expected.height })
        count = pixelmatch(expected.data, actual.data, diff.data, expected.width, expected.height, { threshold: colourThreshold })
      }
      if (count > tolerance) {
        mkdirSync(diffDir, { recursive: true })
        const stem = relative(dir, file).replace(/\.png$/, "")
        writeFileSync(join(diffDir, `${stem}.actual.png`), shot)
        if (diff) writeFileSync(join(diffDir, `${stem}.diff.png`), PNG.sync.write(diff))
        changed.push(`${stem} (${count} pixels)`)
      }
    }
    await context.close()
  }
} else if (!rulesOnly) {
  console.log(`check:site: no pictures for ${process.platform} in ${relative(root, join(root, "tests/site"))}, so only the rules ran. CI checks the pictures.`)
}
await browser.close()

if (updating) {
  console.log(`check:site: ${shots} pictures written to ${relative(root, dir)}. Commit them with the change that moved them.`)
  process.exit(0)
}

if (failures.length) {
  console.error(`\ncheck:site: ${failures.length} rule${failures.length === 1 ? "" : "s"} broken:`)
  for (const failure of failures) console.error(`  ${failure}`)
}
if (changed.length || missing.length) {
  if (changed.length) console.error(`\ncheck:site: ${changed.length} picture${changed.length === 1 ? "" : "s"} changed: ${changed.join(", ")}\nShots and diff images (changes in red): ${relative(root, diffDir)}/`)
  if (missing.length) console.error(`No picture yet for: ${[...new Set(missing)].join(", ")}`)
  console.error(`\nIf the change is on purpose, refresh the pictures in the Playwright image CI uses and commit them with it:\n  npm run check:site -- ${port} --update`)
}
if (failures.length || changed.length || missing.length) process.exit(1)
console.log(`check:site: all clean${shots ? `, ${shots} pictures match` : ""}`)
