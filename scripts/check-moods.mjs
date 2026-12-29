// The moods' own check: every live piece in every mood and on every surface,
// and every state of every ready screen in its own mood, in Day and Night and
// at each size. CI runs it on every push and pull request; npm run
// check:merge runs it before a merge. Run it against a server that is up:
//
//   npm run check:moods -- 3290             everything (port, default 3000)
//   npm run check:moods -- 3290 long-read   one piece or screen
//
// Pieces, at 1440 and 390, as an app, on a reading, a focused and a site
// page, in a panel and in an overlay:
//   scroll  nothing runs off the side
//   box     no box inside a box
//   follow  text of 16px and up changes size with the mood; one that keeps
//           its size on an app, a reading and a site page has a look of its own
// Ready screens, every state, at 1440, 1024, 820 and 390:
//   scroll, box, and
//   mood    the screen says which mood it is in (App Shell: an app)
//   step    text of 16px and up is one of its mood's steps
//   ink     text reads at 4.5:1 on what it stands on (axe, at 1440)
// The exceptions below each say why.
import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { join } from "node:path"
import { chromium } from "playwright"

const root = join(import.meta.dirname, "..")
const args = process.argv.slice(2)
const port = args.find((arg) => /^\d+$/.test(arg)) ?? "3000"
const only = args.filter((arg) => !/^\d+$/.test(arg))
const base = `http://localhost:${port}`
const axe = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8")

// { item, rule, slot, why }: slot is the data-slot the text or box sits in.
const locked = "Not open yet: faded as a control that is off is, and it says so in words."
const allow = [
  { item: "prose", rule: "follow", slot: "prose", why: "The demo's size=\"book\": a size asked for by name." },
  { item: "section-reader", rule: "follow", slot: "prose", why: "The reader's own text size, which the person sets from the bar." },
  { item: "app-shell", rule: "follow", slot: "app-shell-brand", why: "The app's name in its frame: one size on every page, whatever the page is." },
  { item: "app-shell", rule: "follow", slot: "app-shell-figure", why: "The one figure on the sky: App Shell is an app's frame, never a page of a site." },
  { item: "textarea", rule: "follow", slot: "textarea", why: "A field's text is 16 on a phone, so the phone does not zoom in on focus." },
  { item: "invoice-lines", rule: "follow", slot: "invoice-lines", why: "A line's description is a field: 16 on a phone, as Textarea." },
  { item: "invoices", rule: "step", slot: "textarea", why: "A field's text is 16 on a phone, as Textarea." },
  { item: "reader", rule: "follow", slot: "pocket-magazine", why: "The titles of a small magazine are set to its own width, as on a cover." },
  { item: "sticker-foot", rule: "follow", slot: "sticker-foot", why: "A name as wide as the foot of the page it closes." },
  { item: "falling-pictures", rule: "follow", slot: "falling-pictures", why: "The demo's title, a size asked for by name." },
  { item: "today", rule: "ink", slot: "page-strip", why: "The pages around the current one, faded towards the ends of the strip." },
  { item: "chapter", rule: "ink", slot: "course-outline", why: locked },
  { item: "exam", rule: "ink", slot: "exam-part", why: locked },
  { item: "right-panels", rule: "ink", slot: "badge", why: "Open: a tinted badge on the chosen row's tint." },
]

const live = JSON.parse(readFileSync(join(root, "src/catalogue/catalogue.json"), "utf8")).items.filter((item) => item.status === "stable" || item.status === "experimental")
const pieces = live.filter((item) => item.kind === "piece").map((item) => item.slug)
const blocksSource = readFileSync(join(root, "src/app/blocks/blocks.tsx"), "utf8")
const screens = blocksSource.split(/\n {2}\{\n/).slice(1).flatMap((entry) => {
  const slug = entry.match(/slug: "([^"]+)"/)?.[1]
  if (!slug) return []
  const states = [...(entry.match(/states: \[([\s\S]*?)\]/)?.[1] ?? "").matchAll(/value: "([^"]+)"/g)].map((m) => m[1])
  return (states.length ? states : [null]).map((state) => ({ slug, state }))
})
for (const name of only) {
  if (!pieces.includes(name) && !screens.some((screen) => screen.slug === name)) {
    console.error(`check:moods: no live piece or screen named "${name}"`)
    process.exit(1)
  }
}
try {
  await fetch(base, { method: "HEAD" })
} catch {
  console.error(`check:moods: nothing answers at ${base}. Start the site first (npm run build, then npx next start -p ${port}), then run this again.`)
  process.exit(1)
}

// Runs in the page. moods: the settings to try on the body, or none for a
// screen, which has its own.
function look({ moods, screen }) {
  const { body } = document
  const slotOf = (el) => el.closest("[data-slot]")?.getAttribute("data-slot") ?? el.tagName.toLowerCase()
  const own = (el) => [...el.childNodes].some((node) => node.nodeType === 3 && node.textContent.trim())
  const shown = (el) => el.checkVisibility({ visibilityProperty: true }) && el.getBoundingClientRect().width > 1
  // A miniature is scaled down as a picture, so its sizes are not the page's.
  const texts = [...body.querySelectorAll("*")].filter((el) => own(el) && !["SCRIPT", "STYLE", "OPTION"].includes(el.tagName) && shown(el) && !el.closest("[inert], svg, [aria-hidden=true]"))
  // A document (Paper, and an invoice drawn for a phone) keeps its own sizes in every mood.
  const isDocument = (el) => el.closest("[data-slot=paper], [data-slot=invoice-phone]")
  const clear = (colour) => colour === "transparent" || /[,/] ?0\)$/.test(colour)
  const boxed = (el) => {
    const style = getComputedStyle(el)
    if (el.getBoundingClientRect().width < 80) return false
    const edge = parseFloat(style.borderTopWidth) > 0 && parseFloat(style.borderInlineStartWidth) > 0 && style.borderTopStyle !== "none" && !clear(style.borderTopColor)
    const ring = style.boxShadow !== "none" && style.boxShadow.split(/,(?![^(]*\))/).some((part) => !/[,/] ?0\)/.test(part) && /[1-9]/.test(part.replace(/\w+\([^)]*\)/, "")))
    return edge || ring
  }
  const out = []
  const sizes = new Map()
  for (const [key, value] of moods) {
    delete body.dataset.register
    delete body.dataset.surface
    if (key) body.dataset[key] = value
    const name = value ?? "app"
    if (document.documentElement.scrollWidth > innerWidth + 1) out.push({ rule: "scroll", mood: name, slot: "page", say: `${document.documentElement.scrollWidth - innerWidth}px off the side` })
    const cards = [...document.querySelectorAll("[data-slot=card]")].filter((el) => shown(el) && boxed(el))
    const nested = cards.find((el) => cards.some((outer) => outer !== el && outer.contains(el)))
    if (nested) out.push({ rule: "box", mood: name, slot: slotOf(nested), say: nested.textContent.trim().slice(0, 40) })
    if (key !== "surface") sizes.set(name, texts.map((el) => parseFloat(getComputedStyle(el).fontSize)))
  }
  delete body.dataset.register
  delete body.dataset.surface
  if (!screen) {
    texts.forEach((el, i) => {
      const at = sizes.get("app")[i]
      if (at >= 16 && !isDocument(el) && !el.closest("[data-register]") && at === sizes.get("reading")[i] && at === sizes.get("site")[i]) out.push({ rule: "follow", mood: "every", slot: slotOf(el), say: `${at}px "${el.textContent.trim().slice(0, 30)}"` })
    })
    return out
  }
  if (!body.querySelector("[data-register], [data-slot=app-shell]")) out.push({ rule: "mood", mood: "none", slot: "page", say: "no mood named" })
  const names = ["body", "copy", "lead", "section", "heading", "figure", "display", "display-lg", "stage", "hero", "page-title", "subtitle", "reading"]
  const probe = document.createElement("i")
  const stepsOf = new Map()
  texts.forEach((el) => {
    const size = parseFloat(getComputedStyle(el).fontSize)
    if (size < 16 || isDocument(el)) return
    const holder = el.closest("[data-register], [data-surface], [data-shape]") ?? body
    if (!stepsOf.has(holder)) {
      holder.append(probe)
      stepsOf.set(holder, new Set(names.map((name) => ((probe.style.fontSize = `var(--text-${name})`), parseFloat(getComputedStyle(probe).fontSize)))))
      probe.remove()
    }
    if (![...stepsOf.get(holder)].some((step) => Math.abs(step - size) < 0.6)) out.push({ rule: "step", mood: el.closest("[data-register]")?.dataset.register ?? "app", slot: slotOf(el), say: `${size}px "${el.textContent.trim().slice(0, 30)}"` })
  })
  return out
}

const moods = [[null, null], ["register", "reading"], ["register", "focused"], ["register", "site"], ["surface", "panel"], ["surface", "overlay"]]
const jobs = []
// Each page is loaded once per width and turned to Night in place.
for (const { slug, state } of screens) for (const width of [1440, 1024, 820, 390]) jobs.push({ slug, state, width, path: `/blocks/${slug}/preview?theme=light${state ? `&state=${state}` : ""}`, moods: [[null, null]], screen: true })
for (const slug of pieces) for (const width of [1440, 390]) jobs.push({ slug, width, path: `/library/${slug}/preview?theme=light`, moods, screen: false })
const queue = only.length ? jobs.filter((job) => only.includes(job.slug)) : jobs
const total = queue.length

const browser = await chromium.launch()
const found = new Map()
const used = new Set()
const skipped = new Set()
const started = Date.now()
async function worker() {
  const context = await browser.newContext({ reducedMotion: "reduce" })
  const page = await context.newPage()
  for (let job = queue.shift(); job; job = queue.shift()) {
    await page.setViewportSize({ width: job.width, height: job.width < 500 ? 844 : 900 })
    const response = await page.goto(base + job.path)
    // A piece with no preview of its own is only seen inside the screens.
    if (!response?.ok()) {
      if (job.screen) found.set(`${job.slug} answered ${response?.status()}`, new Set([job.path]))
      else skipped.add(job.slug)
      continue
    }
    await page.waitForFunction(() => !document.querySelector(".h-dvh.invisible") && document.fonts.status === "loaded")
    await page.waitForTimeout(60)
    // Words that fade in are read once they are in: halfway they look too faint.
    await page.evaluate(() => Promise.race([Promise.allSettled(document.getAnimations().filter((one) => Number.isFinite(one.effect?.getComputedTiming().endTime)).map((one) => one.finished)), new Promise((done) => setTimeout(done, 2000))]).then(() => null))
    for (const theme of ["light", "dark"]) {
      if (theme === "dark") {
        await page.evaluate(() => document.documentElement.classList.replace("light", "dark") || document.documentElement.classList.add("dark"))
        // Past the longest colour fade.
        await page.waitForTimeout(300)
      }
      const problems = await page.evaluate(look, { moods: job.moods, screen: job.screen })
      if (job.screen && job.width === 1440) {
        await page.evaluate(axe)
        const low = await page.evaluate(async () => {
          const result = await window.axe.run(document, { runOnly: ["color-contrast"], resultTypes: ["violations"] })
          return result.violations.flatMap((v) => v.nodes.map((node) => {
            const el = document.querySelector(node.target[0])
            return { rule: "ink", mood: "own", slot: el?.closest("[data-slot]")?.getAttribute("data-slot") ?? "page", say: `${node.any[0]?.data?.contrastRatio}:1 "${el?.textContent.trim().slice(0, 30)}"` }
          }))
        })
        problems.push(...low)
      }
      for (const { rule, mood, slot, say } of problems) {
        const hits = allow.flatMap((entry, i) => ((entry.item === "*" || entry.item === job.slug) && entry.rule === rule && entry.slot === slot ? [i] : []))
        hits.forEach((i) => used.add(i))
        if (hits.length) continue
        const line = `${job.slug}  ${rule}  ${slot}  ${say}`
        if (!found.has(line)) found.set(line, new Set())
        found.get(line).add(`${job.state ?? mood} ${theme === "light" ? "Day" : "Night"} ${job.width}`)
      }
    }
  }
  await context.close()
}
await Promise.all(Array.from({ length: 8 }, worker))
await browser.close()

const seconds = Math.round((Date.now() - started) / 1000)
if (!only.length) allow.forEach((entry, i) => used.has(i) || console.warn(`check:moods: exception no longer needed: ${entry.item} ${entry.rule} ${entry.slot}`))
if (found.size) {
  console.error(`check:moods: ${found.size} problem${found.size === 1 ? "" : "s"}`)
  for (const [line, where] of found) console.error(`  ${line}  (${[...where].slice(0, 4).join(", ")}${where.size > 4 ? ` and ${where.size - 4} more` : ""})`)
  process.exit(1)
}
console.log(`check:moods: ${pieces.length - skipped.size} pieces in ${moods.length} settings and ${screens.length} screens, ${total * 2} pages, all clean in ${seconds}s${skipped.size ? ` (no preview: ${[...skipped].join(", ")})` : ""}`)
