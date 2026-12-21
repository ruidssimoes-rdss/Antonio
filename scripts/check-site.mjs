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
//   4. The breadcrumb stays on one line and names every page; a visible title only in a detail page's head (a piece, a Motion page, a foundation, a docs page), never on a browse page (rule 13).
//   5. No text cut off without an ellipsis, outside a piece's own demo.
//   6. Every button and link has a name.
//   7. No broken pictures and no errors or warnings in the console.
//   8. Previous and next span the content: the next link ends on the right
//      edge of the widest block on the page, not part way across.
//   9. One main landmark, at the top level, and landmarks named apart (axe's
//      landmark rules at 1440), outside a piece's own demo.
//  10. Inside demos too: an icon given fill="currentColor" fills (its .if
//      parts are not transparent); no id is used twice on a page, hidden
//      demos included; no wrapped text whose line height is under its font
//      size (the lines overlap); a label in a disabled Field dims; at 1440 a
//      Split Layout with two cards shows them side by side; under the
//      system's reduced motion a Motion stage's switch reads on.
//  11. Keys, Replay and the reader: Escape on an open menu hands focus to its
//      trigger at once, so a quick Enter runs nothing; Replay on each Motion
//      page moves something on the stage within 1.5s; a Paged Reader page
//      that scrolls fades its foot while more sits below (no half line).
//  12. A piece page: its Use notes show code as code (no raw backticks), the
//      Show code row's buttons are 24px or more, the top row's controls take
//      focus left to right, and a demo's stand-in link (href "#") does not
//      move the page.
// And, at 1440, what the site's frame does:
//   - the sidebar's text reads at 4.5:1 in Day and Night (axe color-contrast);
//   - Search opens empty every time, shows Recent after a pick, finds pages,
//     rules and foundations by name and by the other words for them (US
//     spelling too), and gives the landing the same answers as the shell;
//   - an unknown address shows Empty with a way back and a named trail;
//   - the Catalogue's empty result is Empty with Clear filters;
//   - the Rules list shows each rule's number;
//   - the sidebar brings the current page into view after a link in the page.
//
// The pictures: the first screen of one page of each kind, at 1440px and on
// a phone, in Day and Night, compared with tests/site/<platform>. Rendering
// differs between systems, so each platform keeps its own set: CI's is
// tests/site/linux, made in the same Playwright image CI runs in. With no
// set for the platform it runs on, the pictures are skipped and said so.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { join, relative } from "node:path"
import { createRequire } from "node:module"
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
const axeSource = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8")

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

  // One main landmark (a piece's demo may hold an app's frame with its own).
  const mains = [...document.querySelectorAll("main,[role=main]")].filter(site)
  if (mains.length > 1) problems.push(`${mains.length} main landmarks: ${mains.slice(1).map(name).join(", ")}`)

  const header = document.querySelector("[data-slot=page-header]")
  if (header && shown(header) && !header.querySelector("[data-slot=breadcrumb-list]")?.textContent.trim()) problems.push("the page's first row is drawn with no trail in it")

  for (const trail of document.querySelectorAll("[data-slot=breadcrumb-list]")) {
    if (shown(trail) && site(trail) && trail.closest("[data-slot=page-header]") && trail.getBoundingClientRect().height > 24) problems.push(`the breadcrumb runs onto ${Math.round(trail.getBoundingClientRect().height / 16)} lines`)
  }

  for (const el of document.querySelectorAll("body *")) {
    if (!shown(el) || !site(el)) continue
    const style = getComputedStyle(el)
    if (el.tagName === "H1" && el.closest("[data-slot=site-main]") && !el.closest("[data-slot=detail-head]")) problems.push(`a visible title outside a detail page's head: ${name(el)}`)
    const text = [...el.childNodes].some((node) => node.nodeType === 3 && node.textContent.trim())
    if (text && el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 1 && /hidden|clip/.test(style.overflowX) && style.textOverflow !== "ellipsis") problems.push(`text cut off without an ellipsis: ${name(el)}`)
    const control = el.tagName === "BUTTON" || el.tagName === "A" || el.getAttribute("role") === "button"
    if (control && !(el.getAttribute("aria-label") || el.getAttribute("aria-labelledby") || el.textContent.trim() || el.title)) problems.push(`a ${el.tagName.toLowerCase()} with no name: ${name(el)}`)
    if (el.tagName === "IMG" && el.complete && el.naturalWidth === 0) problems.push(`a broken picture: ${el.getAttribute("src")}`)
    // Wrapped text whose lines overlap: line height under the font size.
    const lineHeight = parseFloat(style.lineHeight)
    const fontSize = parseFloat(style.fontSize)
    if (text && lineHeight && lineHeight < fontSize - 0.5 && el.getBoundingClientRect().height > lineHeight * 1.5 && style.display !== "inline") problems.push(`text on a ${lineHeight}px line at ${fontSize}px wraps onto lines that overlap: ${name(el)}`)
  }

  // Rule 9, demos included.
  // Drawn on screen, read aloud or not (a Rating's stars are aria-hidden).
  const drawn = (el) => {
    const box = el.getBoundingClientRect()
    return box.width > 1 && box.height > 1 && el.checkVisibility({ visibilityProperty: true }) && !el.closest("[inert]")
  }
  for (const part of document.querySelectorAll('.icon[fill="currentColor"] .if')) {
    if (drawn(part.closest("svg")) && getComputedStyle(part).fill === "rgba(0, 0, 0, 0)") problems.push(`an icon given fill draws as an outline: ${name(part.closest("svg").parentElement)}`)
  }
  const ids = new Map()
  for (const el of document.querySelectorAll("[id]")) if (el.id) ids.set(el.id, (ids.get(el.id) ?? 0) + 1)
  for (const [id, count] of ids) if (count > 1) problems.push(`the id "${id}" is used ${count} times`)
  for (const label of document.querySelectorAll('[data-slot=field][data-disabled=true] [data-slot=label], [data-slot=field][data-disabled=true] [data-slot=field-label]')) {
    if (shown(label) && getComputedStyle(label).opacity === "1") problems.push(`a label in a disabled field does not dim: ${name(label)}`)
  }
  if (innerWidth >= 1280) {
    for (const layout of document.querySelectorAll("[data-slot=split-layout]")) {
      const cards = [...layout.querySelectorAll("[data-slot=split-layout-card]")].filter(shown).map((card) => card.getBoundingClientRect())
      if (cards.length === 2 && Math.abs(cards[0].top - cards[1].top) > 1) problems.push("a Split Layout stacks its two cards at 1440: open its page at a width it splits at")
    }
  }
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (const label of document.querySelectorAll("label")) {
      if (!label.textContent.startsWith("Reduced motion")) continue
      // The label names the switch's hidden input, which sits beside it.
      const input = document.getElementById(label.htmlFor)
      const toggle = input?.parentElement?.querySelector("[role=switch]")
      if (toggle && toggle.getAttribute("aria-checked") !== "true") problems.push("the stage's Reduced motion switch reads off while the system asks for reduced motion")
    }
  }
  for (const note of document.querySelectorAll("[data-slot=piece-use]")) {
    if (note.textContent.includes("`")) problems.push(`a Use note shows a raw backtick: "${note.textContent.trim().slice(0, 40)}"`)
  }
  for (const control of document.querySelectorAll("[data-slot=show-code] :is(button, a)")) {
    const box = control.getBoundingClientRect()
    if (shown(control) && (box.width < 24 || box.height < 24)) problems.push(`a Show code button under 24px (${Math.round(box.width)}x${Math.round(box.height)}): ${name(control)}`)
  }
  const row = [...document.querySelectorAll("[data-slot=piece-actions] :is(button, a[href], [tabindex]:not([tabindex='-1']))")].filter(shown)
  for (let i = 1; i < row.length; i++) {
    const before = row[i - 1].getBoundingClientRect()
    const box = row[i].getBoundingClientRect()
    if (Math.abs(box.top - before.top) < 4 && box.left < before.left) {
      problems.push(`the top row's focus runs right to left: ${name(row[i - 1])} before ${name(row[i])}`)
      break
    }
  }
  return [...new Set(problems)]
}

// Rule 10: a menu's Escape and the Motion pages' Replay, in a real browser.
async function interactions(browser) {
  const found = []
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await context.newPage()
  await page.goto(`${base}/motion/genie`, { waitUntil: "load" })
  await settle(page)
  const trigger = page.locator("[data-slot=dropdown-menu-trigger]:visible").first()
  await trigger.focus()
  await page.keyboard.press("Enter")
  await page.waitForTimeout(700)
  await page.keyboard.press("ArrowDown")
  await page.evaluate(() => {
    window.__menuClicks = 0
    document.addEventListener("click", (event) => event.target.closest?.("[role=menuitem]") && window.__menuClicks++, true)
  })
  await page.keyboard.press("Escape")
  await page.waitForTimeout(50)
  if (!(await trigger.evaluate((el) => el === document.activeElement))) found.push("/motion/genie: 50ms after Escape, focus is not back on the menu's trigger")
  await page.keyboard.press("Enter")
  await page.waitForTimeout(100)
  if (await page.evaluate(() => window.__menuClicks)) found.push("/motion/genie: Enter just after Escape ran a menu item")

  // A Paged Reader page that scrolls fades its foot while more sits below,
  // so a line cut by the edge never shows half (the reader lays out once it
  // knows its width, so this waits for it).
  await page.goto(`${base}/library/paged-reader`, { waitUntil: "load" })
  await page.waitForSelector("[data-slot=paged-reader-page]", { timeout: 5000 }).catch(() => {})
  await page.waitForTimeout(500)
  const cut = await page.evaluate(() =>
    [...document.querySelectorAll("[data-slot=paged-reader-page]")].some((section) => {
      const body = [...section.children].find((child) => /auto|scroll/.test(getComputedStyle(child).overflowY))
      return body && body.clientHeight > 0 && body.scrollHeight - body.scrollTop - body.clientHeight > 1 && !body.hasAttribute("data-more")
    })
  )
  if (cut) found.push("/library/paged-reader: a page that scrolls cuts its last line at the foot (no fade)")

  const motion = (await routes()).filter((path) => path.startsWith("/motion/"))
  for (const path of motion) {
    await page.goto(base + path, { waitUntil: "load" })
    await settle(page)
    const replay = page.getByRole("button", { name: "Replay", exact: true })
    if (!(await replay.isVisible().catch(() => false))) continue
    await page.evaluate(() => {
      window.__moves = 0
      // The switch's hidden input changes on its own; anything else counts,
      // the page's own theme included (Day and Night's Replay).
      new MutationObserver((list) => (window.__moves += list.filter((change) => change.target.nodeName !== "INPUT").length)).observe(document.documentElement, { subtree: true, attributes: true, childList: true, characterData: true })
    })
    await replay.click()
    await page.waitForTimeout(1500)
    const moved = await page.evaluate(() => window.__moves > 0 || document.getAnimations().some((animation) => animation.playState === "running" || animation.playState === "finished"))
    if (!moved) found.push(`${path}: Replay moves nothing on the stage`)
    await page.keyboard.press("Escape").catch(() => {})
  }
  await context.close()
  return found
}

// Runs in the page: clicks each stand-in link (href "#") in the demo showing
// and reports the ones that let the page jump.
function standIns() {
  const moved = []
  for (const link of document.querySelectorAll("[data-demo-stage] a[href='#']")) {
    const box = link.getBoundingClientRect()
    if (box.width < 1 || box.height < 1) continue
    if (link.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }))) moved.push(`a demo link to "#" moves the page: "${link.textContent.trim().slice(0, 30)}"`)
  }
  if (location.href.endsWith("#")) moved.push(`a demo link left "#" in the address`)
  return [...new Set(moved)]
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

// axe's own verdict on a page: the rules named, inside `include` when given.
async function axe(page, { runOnly, include }) {
  if (!(await page.evaluate(() => "axe" in window))) await page.addScriptTag({ content: axeSource })
  const violations = await page.evaluate(
    ({ runOnly, include, demos }) =>
      window.axe.run({ include: [include ?? "html"], exclude: demos }, { runOnly: { type: "rule", values: runOnly }, resultTypes: ["violations"] }).then(({ violations }) =>
        violations.map(({ id, nodes }) => `axe ${id}: ${nodes.slice(0, 3).map((node) => node.target.join(" ")).join(", ")}`)
      ),
    // A piece's own demo may hold an app's whole frame (its main, its nav).
    { runOnly, include, demos: ["[data-demo-stage]", "[data-slot=screen-stage]", "[data-preview]"] }
  )
  return violations
}

// What the site's frame does, at 1440: the checks a page load alone cannot make.
async function frameChecks() {
  const problems = []
  for (const colorScheme of ["light", "dark"]) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme, reducedMotion: "reduce" })
    const page = await context.newPage()
    for (const path of ["/catalogue", "/library/button", "/foundations/colour"]) {
      await page.goto(base + path, { waitUntil: "load" })
      await settle(page)
      for (const problem of await axe(page, { runOnly: ["color-contrast"], include: "[data-slot=site-sidebar]" })) problems.push(`${path} (${colorScheme === "light" ? "Day" : "Night"}): the sidebar: ${problem}`)
    }
    await context.close()
  }

  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: "light", reducedMotion: "reduce" })
  const page = await context.newPage()
  const modifier = process.platform === "darwin" ? "Meta" : "Control"
  const input = page.locator("[role=dialog] [cmdk-input]")
  async function ask(text) {
    await page.keyboard.press(`${modifier}+k`)
    await input.waitFor()
    await input.fill(text)
    await page.waitForTimeout(150)
    const first = (await page.locator("[role=dialog] [cmdk-item]").first().innerText().catch(() => "")).split("\n")[0].trim()
    await page.keyboard.press("Escape")
    await input.waitFor({ state: "detached" })
    return first
  }

  // Search opens empty, and shows Recent after a pick.
  await page.goto(`${base}/catalogue`, { waitUntil: "load" })
  await settle(page)
  await ask("modal")
  await page.keyboard.press(`${modifier}+k`)
  await input.waitFor()
  if ((await input.inputValue()) !== "") problems.push("Search: reopened with the last words still typed")
  await input.fill("Toast")
  await page.waitForTimeout(150)
  await page.keyboard.press("Enter")
  await page.waitForURL(/\/library\/toast$/)
  await settle(page)
  await page.keyboard.press(`${modifier}+k`)
  await input.waitFor()
  if (!(await page.locator("[role=dialog] [cmdk-group-heading]", { hasText: "Recent" }).count())) problems.push("Search: no Recent group after a pick")
  await page.keyboard.press("Escape")

  // Names, the other words for them and US spelling, in the shell and on the landing.
  const answers = { color: "Colour", colour: "Colour", radius: "Corners", shadow: "Surfaces", credits: "Credits", licence: "Credits", "one job per screen": "1. One job per screen", theme: "Day and Night", "pick a date": "Date Picker" }
  for (const path of ["/catalogue", "/"]) {
    await page.goto(base + path, { waitUntil: "load" })
    await settle(page)
    for (const [words, name] of Object.entries(answers)) {
      const first = await ask(words)
      if (first !== name) problems.push(`Search on ${path}: "${words}" gives ${first || "nothing"} first, not ${name}`)
    }
  }

  // An unknown address: Empty, a way back, a named trail, not the framework's page.
  const missing = await page.goto(`${base}/this-page-does-not-exist`, { waitUntil: "load" })
  await settle(page)
  if (missing?.status() !== 404) problems.push(`an unknown address answers ${missing?.status()}, not 404`)
  if (!(await page.locator("[data-slot=empty]").count())) problems.push("an unknown address shows no Empty")
  if (!(await page.locator('[data-slot=site-main] a[href="/catalogue"]').count())) problems.push("an unknown address has no link to the Catalogue")
  if (await page.getByText("This page could not be found").count()) problems.push("an unknown address shows the framework's own page")
  if (!(await page.locator("[data-slot=page-header]").innerText()).includes("Page not found")) problems.push("an unknown address's trail does not say Page not found")

  // The Catalogue's empty result is the No results pattern.
  await page.goto(`${base}/catalogue?job=nothing`, { waitUntil: "load" })
  await settle(page)
  if (!(await page.locator("[data-slot=empty] button", { hasText: "Clear filters" }).count())) problems.push("the Catalogue's empty result has no Empty with Clear filters")

  // The Rules list shows each rule's number.
  await page.goto(`${base}/patterns/rules`, { waitUntil: "load" })
  await settle(page)
  const rows = await page.locator("[aria-label=Rules] button").allInnerTexts()
  rows.forEach((text, index) => {
    if (!text.trim().startsWith(String(index + 1))) problems.push(`the Rules list: row ${index + 1} does not start with its number ("${text.trim().slice(0, 30)}")`)
  })

  // After a link in the page, the sidebar shows the current page.
  await page.goto(`${base}/catalogue`, { waitUntil: "load" })
  await settle(page)
  await page.locator('[data-slot=site-main] a[href="/library/tooltip"]:visible').first().click()
  await page.waitForURL(/\/library\/tooltip$/)
  await settle(page)
  const inView = await page.evaluate(() => {
    const row = document.querySelector('[data-slot=site-sidebar] [aria-current="page"]')
    let box = row?.parentElement
    while (box && !/auto|scroll/.test(getComputedStyle(box).overflowY)) box = box.parentElement
    if (!row || !box) return false
    const r = row.getBoundingClientRect()
    const b = box.getBoundingClientRect()
    return r.top >= b.top && r.bottom <= b.bottom
  })
  if (!inView) problems.push("the sidebar leaves the current page out of view after a link in the page")

  await context.close()
  return problems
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
        page.on("pageerror", (error) => errors.push(`error: ${String(error.message ?? error).slice(0, 120)}`))
        // A graphics driver's own notes (software drawing in CI) are not the site's.
        page.on("console", (message) => ["error", "warning"].includes(message.type()) && !message.text().includes("GL Driver Message") && errors.push(`${message.type()}: ${message.text().slice(0, 120)}`))
        for (let path = queue.shift(); path; path = queue.shift()) {
          errors.length = 0
          const response = await page.goto(base + path, { waitUntil: "load" })
          if (!response?.ok()) {
            failures.push(`${path} (${look.label}): answered ${response?.status()}`)
            continue
          }
          await settle(page)
          const problems = [...(await page.evaluate(probe)), ...errors.map((error) => `console ${error}`)]
          if (path.startsWith("/library/")) problems.push(...(await page.evaluate(standIns)))
          if (!look.isMobile) problems.push(...(await axe(page, { runOnly: ["landmark-main-is-top-level", "landmark-unique"] })))
          for (const problem of problems) failures.push(`${path} (${look.label}): ${problem}`)
        }
        await page.close()
      }),
    )
    await context.close()
  }
  for (const problem of await frameChecks()) failures.push(problem)
  console.log(`check:site: rules checked on ${all.length} pages at 1440px in Day and on a phone in Night, and the frame's behaviour at 1440px`)
  failures.push(...(await interactions(browser)))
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
