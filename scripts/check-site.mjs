// The site's own check: every page of the built site against António's
// layout rules, and a set of its pages against pictures. CI runs it on every
// push and pull request; npm run check:merge runs it before a merge. Run it
// against a server that is already up:
//
//   npm run check:site -- 3290                 check (port, default 3000)
//   npm run check:site -- 3290 --update        refresh every picture
//   npm run check:site -- 3290 --update catalogue   refresh only the Catalogue's
//   npm run check:site -- 3290 --rules         the rules only, no pictures
//
// The rules, on every page in the sitemap, at 1440px in Day and on a phone
// (390px) in Night:
//   1. The page answers.
//   2. No sideways scroll, of the page or of what it holds.
//   3. No text cut off without an ellipsis, outside a piece's own demo.
//   4. Every button and link has a name.
//   5. No broken pictures and no errors or warnings in the console.
//   6. One main landmark, at the top level, and landmarks named apart (axe's
//      landmark rules at 1440), outside a piece's own demo.
//   7. Inside demos too: an icon given fill="currentColor" fills (its .if
//      parts are not transparent); no id is used twice on a page, hidden
//      demos included; no wrapped text whose line height is under its font
//      size (the lines overlap); a label in a disabled Field dims; at 1440 a
//      Split Layout with room for two cards shows them side by side; under the
//      system's reduced motion a Motion stage's toggle reads on.
//   8. Keys, Replay and the reader: Escape on an open menu hands focus to its
//      trigger at once, so a quick Enter runs nothing; Replay on each Motion
//      page moves something on the stage within 1.5s; a Paged Reader page
//      that scrolls fades its foot while more sits below (no half line).
//   9. A demo's stand-in link (href "#") does not move the page.
//  10. The page says its name: a title in sight, or its place lit in the bar,
//      never both, and the title and the list use the same words. Every control
//      of the frame is at least 44px tall under a finger and 24px under a
//      mouse. Nothing but the bar stays over the content, and nothing is
//      open until it is asked for.
// And, at 1440, what the site's frame does:
//   - the list, the bar and the page start in the same place on every kind of
//     page, and every row of the list has its icon;
//   - the list and the bar read at 4.5:1 in Day and Night (axe
//     color-contrast);
//   - the Icons page shows every icon in icons/;
//   - Search opens empty every time, finds pages and foundations by name and
//     by the other words for them (US spelling too), and opens what it finds;
//   - an unknown address, and an unknown part of a foundation, answers 404
//     with Empty and a way back;
//   - the Rules carry their numbers, in order;
//   - the list brings the current page into view, and Back returns to the
//     same place on the Catalogue;
//   - the landing draws its ribbon on one canvas, moves by the arrow keys,
//     opens the tile that is clicked and closes it again, stands still under
//     reduced motion, and shows a picture of the ribbon without WebGL.
//
// The pictures: the first screen of one page of each kind, at 1440px and on
// a phone, in Day and Night, compared with tests/site/<platform>. Rendering
// differs between systems, so each platform keeps its own set: CI's is
// tests/site/linux, made in the same Playwright image CI runs in. With no
// set for the platform it runs on, the pictures are skipped and said so.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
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

// One page of each kind: the landing, the Catalogue, a pack, a piece (one look, several, one
// that fills its box), a ready screen, the Foundations boards, a Motion
// page, a pattern, the Rules, Get started and its guide, and Credits.
const pictures = {
  landing: "/",
  catalogue: "/catalogue",
  "pack-reading": "/packs/reading",
  button: "/library/button",
  "radio-group": "/library/radio-group",
  "data-table": "/library/data-table",
  "app-shell": "/library/app-shell",
  "sign-in": "/blocks/sign-in",
  foundations: "/foundations",
  colour: "/foundations/colour",
  surfaces: "/foundations/colour/surfaces",
  headings: "/foundations/headings",
  spacing: "/foundations/spacing",
  icons: "/foundations/icons/set",
  curves: "/motion/curves-and-timings",
  genie: "/motion/genie",
  "pattern-list": "/patterns/list",
  rules: "/patterns/rules",
  "get-started": "/get-started",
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
  // Canvas is a tool of its own, outside the sitemap.
  return [...new Set([...paths, "/canvas"])]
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
  const site = (el) => !el.closest("[data-example],[data-motion-stage]")
  const name = (el) => {
    const parts = []
    for (let e = el; e && e.nodeType === 1 && parts.length < 3; e = e.parentElement) parts.unshift(e.getAttribute("data-slot") ?? e.tagName.toLowerCase())
    return `${parts.join(" > ")} "${(el.textContent ?? "").trim().slice(0, 30)}"`
  }
  const problems = []
  const sideways = document.scrollingElement.scrollWidth - innerWidth
  if (sideways > 0) problems.push(`scrolls sideways by ${sideways}px`)

  const canvas = document.querySelector("[data-page-content]")
  if (canvas && canvas.scrollWidth > canvas.clientWidth + 1) problems.push(`the page's content scrolls sideways by ${canvas.scrollWidth - canvas.clientWidth}px`)

  // One main landmark (a piece's demo, or its picture on a card, may hold an app's frame with its own).
  const mains = [...document.querySelectorAll("main,[role=main]")].filter((el) => site(el) && !el.closest("[inert]"))
  if (mains.length > 1) problems.push(`${mains.length} main landmarks: ${mains.slice(1).map(name).join(", ")}`)

  for (const el of document.querySelectorAll("body *")) {
    if (!shown(el) || !site(el)) continue
    const style = getComputedStyle(el)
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

  // The page's name, and the size of the frame's own controls.
  const frame = (el) => site(el) && !el.closest("[data-page-content]")
  const heads = [...document.querySelectorAll("h1")].filter((el) => !el.closest("[data-example],[inert]"))
  if (heads.length !== 1) problems.push(`${heads.length} page titles`)
  const here = [...document.querySelectorAll("nav a[aria-current=page]")].filter((el) => shown(el) && frame(el)).pop()
  const title = heads[0] && shown(heads[0]) ? heads[0].textContent.trim() : null
  // On the Catalogue on a phone the brand is its name.
  if (!title && !here && location.pathname !== "/catalogue" && document.querySelector("[data-site-header]")) problems.push("no name in sight")
  if (title && here && here.textContent.trim() !== title) problems.push(`the title says "${title}" and the list "${here.textContent.trim()}"`)
  // The bar says the page's name, so nothing under it says it again.
  const plain = (el) => el?.textContent.replaceAll(" ", "").trim()
  const crumb = plain([...document.querySelectorAll("[data-site-header] [aria-current=page]")].find(shown))
  if (crumb && [...document.querySelectorAll("[data-page-content] :is(h1, h2, h3)")].some((el) => shown(el) && site(el) && plain(el) === crumb)) problems.push(`"${crumb}" is in the bar and again as a title`)
  const least = matchMedia("(pointer: coarse)").matches ? 44 : 24
  for (const el of document.querySelectorAll("a, button")) {
    if (!document.querySelector("[data-site-header]") || !shown(el) || !frame(el)) continue
    const after = getComputedStyle(el, "::after")
    const reach = after.content !== "none" && after.position === "absolute" ? Math.max(0, -parseFloat(after.top) || 0) * 2 : 0
    const height = Math.round(el.getBoundingClientRect().height + reach)
    if (height < least) problems.push(`a control ${height}px tall, not ${least}: ${name(el)}`)
  }
  for (const el of document.querySelectorAll("body *")) {
    // The list down the left stands beside the page, not over it.
    if (!/fixed|sticky/.test(getComputedStyle(el).position) || !shown(el) || !frame(el) || el.tagName === "ASIDE" || !document.querySelector("[data-site-header]")) continue
    if (el.getBoundingClientRect().height > innerHeight / 5) problems.push(`something stays over the content: ${name(el)}`)
  }
  // The Canvas opens on its own question: which page to start from.
  if (location.pathname !== "/canvas" && [...document.querySelectorAll("[role=dialog]")].some((el) => shown(el) && frame(el))) problems.push("something is open before it is asked for")

  // Demos included.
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
      if (layout.clientWidth >= 896 && cards.length === 2 && Math.abs(cards[0].top - cards[1].top) > 1) problems.push("a Split Layout stacks its two cards in room for both")
    }
  }
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const toggle = document.querySelector("button[aria-label^='Reduced motion']")
    if (toggle && toggle.getAttribute("aria-pressed") !== "true") problems.push("the stage's Reduced motion toggle reads off while the system asks for reduced motion")
  }
  return [...new Set(problems)]
}

// Rule 8: a menu's Escape and the Motion pages' Replay, in a real browser.
async function interactions(browser) {
  const found = []
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await context.newPage()
  await page.goto(`${base}/motion/genie`, { waitUntil: "load" })
  await settle(page)
  const trigger = page.locator("[data-motion-stage] [data-slot=dropdown-menu-trigger]:visible").first()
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

  // Four at a time: each one waits for its motion to play.
  const queue = (await routes()).filter((path) => path.startsWith("/motion/"))
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      const page = await context.newPage()
      for (let path = queue.shift(); path; path = queue.shift()) {
        await page.goto(base + path, { waitUntil: "load" })
        await settle(page)
        const replay = page.getByRole("button", { name: "Replay", exact: true })
        if (!(await replay.isVisible().catch(() => false))) continue
        await page.evaluate(() => {
          window.__moves = 0
          // Anything on the stage counts, and so does the page's own theme (Day
          // and Night's Replay); the button's own tooltip does not.
          new MutationObserver((list) => (window.__moves += list.filter(({ target }) => target === document.documentElement || (target.parentElement ?? target).closest("[data-motion-stage]")).length)).observe(document.documentElement, { subtree: true, attributes: true, childList: true, characterData: true })
        })
        await replay.click()
        await page.waitForTimeout(1500)
        const moved = await page.evaluate(() => window.__moves > 0 || document.getAnimations().some((animation) => animation.playState === "running" || animation.playState === "finished"))
        if (!moved) found.push(`${path}: Replay moves nothing on the stage`)
        await page.keyboard.press("Escape").catch(() => {})
      }
      await page.close()
    }),
  )
  await context.close()
  return found
}

// Runs in the page: clicks each stand-in link (href "#") in the demo showing
// and reports the ones that let the page jump.
function standIns() {
  const moved = []
  for (const link of document.querySelectorAll("[data-example] a[href='#']")) {
    const box = link.getBoundingClientRect()
    if (box.width < 1 || box.height < 1) continue
    if (link.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }))) moved.push(`a demo link to "#" moves the page: "${link.textContent.trim().slice(0, 30)}"`)
  }
  if (location.href.endsWith("#")) moved.push(`a demo link left "#" in the address`)
  return [...new Set(moved)]
}

// Settled: fonts in, the cards' previews loaded (they load as they come into
// view), and a moment for their fade. Pages that play a film never go quiet,
// so the wait for the network gives up after 5 seconds.
async function settle(page, still = false) {
  await page.evaluate(() => document.fonts.ready)
  // What the server sends is not the page yet: a button that follows the
  // system's settings and a field that shares its button's id both come right
  // once React has woken it, later on a slow machine. React marks each element
  // it has woken a moment before the ids settle, so both are waited for; an id
  // that stays doubled still fails below.
  const awake = () => [...document.querySelectorAll("header button, main :is(button, input)")].every((el) => Object.keys(el).some((key) => key.startsWith("__reactProps"))) && new Set([...document.querySelectorAll("[id]")].map(({ id }) => id)).size === document.querySelectorAll("[id]").length
  await page.waitForFunction(awake, undefined, { timeout: 10000 }).catch(() => console.warn(`check:site: ${page.url()} was not awake after 10s`))
  // A page the server is still sending keeps its content hidden at the foot.
  await page.waitForFunction(() => !document.querySelector('div[hidden][id^="S:"]'), undefined, { timeout: 10000 }).catch(() => {})
  await page.waitForFunction(() => !matchMedia("(prefers-reduced-motion: reduce)").matches || document.querySelector("button[aria-label^='Reduced motion']")?.getAttribute("aria-pressed") !== "false", undefined, { timeout: 5000 }).catch(() => {})
  if (still) {
    // The landing's ribbon is whole once its pictures are in.
    await page.waitForFunction(() => !document.querySelector(".landing canvas") || document.querySelector(".landing canvas[data-ready]"), undefined, { timeout: 20000 }).catch(() => {})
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
    { runOnly, include, demos: ["[data-example]", "[data-motion-stage]"] }
  )
  return violations
}

// What the site's frame does, at 1440: the checks a page load alone cannot make.
async function frameChecks() {
  const problems = []
  for (const colorScheme of ["light", "dark"]) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme, reducedMotion: "reduce" })
    const page = await context.newPage()
    const look = colorScheme === "light" ? "Day" : "Night"
    for (const path of ["/catalogue", "/library/button", "/foundations/colour", "/get-started"]) {
      await page.goto(base + path, { waitUntil: "load" })
      await settle(page)
      for (const include of ["[data-site-header]", "aside"]) for (const problem of await axe(page, { runOnly: ["color-contrast"], include })) problems.push(`${path} (${look}): ${problem}`)
    }
    await context.close()
  }

  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: "light", reducedMotion: "reduce" })
  const page = await context.newPage()
  const modifier = process.platform === "darwin" ? "Meta" : "Control"
  const input = page.getByRole("combobox", { name: "Search António" })
  async function open(path) {
    const response = await page.goto(base + path, { waitUntil: "load" })
    await settle(page)
    return response?.status()
  }

  // The list, the bar and the page start in one place on every page, and
  // every row of the list has its icon.
  const place = () =>
    page.evaluate(() =>
      ["aside", "[data-site-header]", "[data-page-content]"]
        .map((part) => document.querySelector(part).getBoundingClientRect())
        .map(({ left, top, width }) => [left, top, width].map((n) => Math.round(n)).join(" "))
        .join(", ")
    )
  let first
  for (const path of ["/catalogue", "/library/button", "/foundations/headings", "/motion/genie", "/patterns/rules", "/blocks/sign-in", "/packs/reading", "/get-started"]) {
    await open(path)
    const found = await place()
    first ??= found
    if (found !== first) problems.push(`${path}: the frame sits at ${found}, not ${first}`)
    const bare = await page.evaluate(() => [...document.querySelectorAll("aside nav li a")].filter((el) => !el.firstElementChild?.matches("svg")).map((el) => el.textContent.trim()))
    if (bare.length) problems.push(`${path}: rows of the list with no icon: ${bare.join(", ")}`)
  }

  // Every heading of the list has its own page, a card for each thing in it.
  await open("/catalogue")
  // The groups are closed until asked for, and one is open at a time.
  const headed = () => page.evaluate(() => [...document.querySelectorAll("aside nav a")].filter((el) => el.parentElement.querySelector("button")).map((el) => el.getAttribute("href")))
  const openFolds = () => page.locator("aside nav button[aria-expanded=true]").count()
  if (await openFolds()) problems.push("/catalogue: a group of the list is open before it is asked for")
  const headings = await headed()
  for (const href of [...headings]) {
    await page.locator(`aside nav div:has(> a[href="${href}"]) > button`).click()
    if ((await openFolds()) !== 1) problems.push(`${href}: opening it in the list leaves another open`)
    for (const inner of await headed()) if (!headings.includes(inner)) headings.push(inner)
    const { pathname } = new URL((await fetch(`${base}${href}`)).url)
    if (pathname !== href) problems.push(`${href}: its heading opens ${pathname} instead`)
  }
  if (headings.length < 20) problems.push(`the list has ${headings.length} headings with a page of their own`)
  for (const path of headings) {
    await open(path)
    const cards = await page.locator("[data-page-content] ul > li a").count()
    if (!cards) problems.push(`${path} is a heading of the list with no cards on its page`)
  }
  // The name opens it, and on its own page folds the list.
  await open("/catalogue")
  await page.locator('aside nav button[aria-label="Foundations, contents"]').click()
  await page.locator('aside nav a[href="/foundations/colour"]').click()
  await page.waitForURL(/\/foundations\/colour$/)
  await page.locator('aside nav a[href="/foundations/colour/surfaces"]').waitFor({ timeout: 3000 }).catch(() => problems.push("Colour opens its page but not its list"))

  // The Icons page shows every icon António draws, and nothing else.
  await open("/foundations/icons/set")
  const drawn = ["kit", "site"].reduce((sum, folder) => sum + readdirSync(join(root, "icons", folder)).filter((file) => file.endsWith(".svg")).length, 0)
  const listed = await page.locator("[data-page-content] ul > li").count()
  if (listed !== drawn) problems.push(`/foundations/icons/set shows ${listed} icons of ${drawn}`)

  // Search opens empty, and opens what it finds.
  async function ask(text) {
    await page.keyboard.press(`${modifier}+k`)
    await input.waitFor()
    await input.fill(text)
    await page.waitForTimeout(100)
    // The name, not what is written in the picture above it.
    const name = (await page.getByRole("option").first().locator("> span:not([aria-hidden])").first().innerText({ timeout: 500 }).catch(() => "")).trim().split("\n")[0]
    await page.keyboard.press("Escape")
    await page.keyboard.press("Escape")
    await input.waitFor({ state: "detached" })
    return name
  }
  await open("/library/button")
  await ask("modal")
  await page.keyboard.press(`${modifier}+k`)
  await input.waitFor()
  if ((await input.inputValue()) !== "") problems.push("Search: reopened with the last words still typed")
  await input.fill("Toast")
  await page.waitForTimeout(100)
  await page.keyboard.press("Enter")
  await page.waitForURL(/\/library\/toast$/, { timeout: 5000 }).catch(() => problems.push("Search: Enter on Toast does not open it"))
  await settle(page)

  // Names, the other words for them and US spelling.
  const answers = { colour: "Colour", color: "Colour", foundations: "Foundations", border: "Lines", radius: "Corners", credits: "Get started", licence: "Get started", rules: "Rules", day: "Day and Night", "pick a date": "Date Picker" }
  for (const [words, name] of Object.entries(answers)) {
    const found = await ask(words)
    if (found !== name) problems.push(`Search: "${words}" gives ${found || "nothing"} first, not ${name}`)
  }

  // An unknown address: Empty and a way back, not the framework's page.
  for (const path of ["/this-page-does-not-exist", "/library/nope", "/foundations/colour/nope", "/catalogue/nope"]) {
    const status = await open(path)
    if (status !== 404) problems.push(`${path} answers ${status}, not 404`)
    if (!(await page.locator("[data-slot=empty]").count())) problems.push(`${path} shows no Empty`)
    if (!(await page.locator('main a[href="/catalogue"]').count())) problems.push(`${path} has no link to the Catalogue`)
    if (await page.getByText("This page could not be found").count()) problems.push(`${path} shows the framework's own page`)
  }

  // The Rules carry their numbers, in order.
  await open("/patterns/rules")
  const numbers = await page.evaluate(() => [...document.querySelectorAll("[data-page-content] .tabular-nums")].map((el) => el.textContent.trim()))
  if (!numbers.length || numbers.some((text, index) => text !== String(index + 1))) problems.push(`the Rules are numbered ${numbers.join(" ") || "not at all"}`)

  // From a card far down the Catalogue: the list shows the piece, and Back
  // returns to the same place.
  await open("/catalogue")
  const card = page.locator('main a[href="/library/tooltip"]').first()
  await card.scrollIntoViewIfNeeded()
  const before = await page.evaluate(() => scrollY)
  await card.click()
  await page.waitForURL(/\/library\/tooltip$/)
  await settle(page)
  const inView = await page.evaluate(() => {
    const row = document.querySelector('aside nav [aria-current="page"]')
    if (!row) return false
    const r = row.getBoundingClientRect()
    const b = row.closest("nav").getBoundingClientRect()
    return r.top >= b.top - 1 && r.bottom <= b.bottom + 1
  })
  if (!inView) problems.push("the list leaves the current page out of view")
  await page.goBack()
  await page.waitForURL(/\/catalogue$/)
  await settle(page)
  const after = await page.evaluate(() => scrollY)
  if (Math.abs(after - before) > 2) problems.push(`Back returns to ${after}px down the Catalogue, not ${before}px`)

  // Canvas, on a phone: every button of its dock can be reached, and there is
  // a way back.
  const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: "reduce" })
  const canvas = await phone.newPage()
  await canvas.goto(`${base}/canvas`, { waitUntil: "load" })
  await canvas.getByRole("button", { name: "List starter" }).click()
  await settle(canvas)
  for (const name of ["Add", "Zoom in"]) {
    await canvas.getByRole("button", { name, exact: true }).click({ trial: true, timeout: 3000 }).catch(() => problems.push(`/canvas (phone): ${name} is out of reach`))
  }
  if (!(await canvas.locator('a[href="/catalogue"]:visible').count())) problems.push("/canvas has no way back to the site")
  await phone.close()

  await context.close()
  return problems
}

// The landing: the ribbon is drawn on one WebGL context, the arrow keys move it
// a tile at a time, a click opens a tile into its layers and Escape closes it.
// With reduced motion it stands still until then, and without WebGL a picture
// of it stands in its place. The name and the way in are there each time.
async function landing() {
  const problems = []
  // A small window: software drawing takes its time over every pixel.
  for (const kind of ["moving", "reduced", "plain"]) {
    const context = await browser.newContext({ viewport: { width: 400, height: 300 }, reducedMotion: kind === "reduced" ? "reduce" : "no-preference" })
    const page = await context.newPage()
    await page.addInitScript((none) => {
      window.__contexts = new Set()
      const get = HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext = function (...args) {
        if (none && args[0] === "webgl2") return null
        const made = get.apply(this, args)
        if (made && args[0] === "webgl2") window.__contexts.add(made)
        return made
      }
    }, kind === "plain")
    await page.goto(base, { waitUntil: "load" })
    const say = (problem) => problems.push(`/ (${kind}): ${problem}`)
    if ((await page.locator("h1").innerText()).trim() !== "António") say("the name is not there")
    if (!(await page.locator('main a[href="/catalogue"]:visible').count())) say("no way in to the Catalogue")
    const ribbon = page.locator("main canvas")
    const picture = page.locator(".landing-still")
    if (kind === "plain") {
      await page.locator("main[data-plain]").waitFor({ timeout: 10000 }).catch(() => say("nothing stands in for the ribbon"))
      if (!(await picture.isVisible())) say("the picture of the ribbon is not shown")
      await context.close()
      continue
    }
    const has = (test, value, problem) => page.waitForFunction(test, value, { timeout: 30000 }).catch(() => say(problem))
    await has(() => "ready" in (document.querySelector("main canvas")?.dataset ?? {}), undefined, "the ribbon's pictures do not come")
    if (await picture.isVisible()) say("the picture shows behind the ribbon")
    const front = () => ribbon.getAttribute("data-front")
    const first = await front()
    if (kind === "reduced") {
      await page.waitForTimeout(500)
      if ((await front()) !== first) say("the ribbon moves by itself")
    }
    await ribbon.press("ArrowRight")
    await has((was) => document.querySelector("main canvas").dataset.front !== was, first, "the arrow key does not move the ribbon")
    await page.mouse.click(200, 150)
    await has(() => "open" in document.querySelector("main canvas").dataset, undefined, "a click does not open the tile")
    await ribbon.press("Escape")
    await has(() => !("open" in document.querySelector("main canvas").dataset), undefined, "Escape does not close the tile")
    const contexts = await page.evaluate(() => window.__contexts.size)
    if (contexts !== 1) say(`the ribbon uses ${contexts} WebGL contexts, not 1`)
    await context.close()
  }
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
  for (const problem of await landing()) failures.push(problem)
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
    // One fixed moment, so a date on a page reads the same every run.
    await page.clock.setFixedTime(new Date("2026-12-01T09:00:00Z"))
    for (const [name, address] of Object.entries(pictures)) {
      if (only.length && !only.includes(name)) continue
      await page.goto(base + address, { waitUntil: "load" })
      await settle(page, true)
      // Where the release number shows, it reads
      // 0.0.0 in the pictures, so a release does not move every one.
      await page.evaluate((current) => {
        const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
        for (let node = walk.nextNode(); node; node = walk.nextNode()) {
          if (node.nodeValue?.trim() === current) node.nodeValue = node.nodeValue.replace(current, "0.0.0")
        }
      }, version)
      const shot = await page.screenshot({ animations: "disabled", caret: "hide" })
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
