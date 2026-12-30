// antonio-ui look: draws a page at five sizes, Day and Night, puts the
// pictures on one sheet and measures what was drawn.
//
// The check command reads code, so it can only say that the right pieces
// were used. Whether they make a good screen together shows in the drawn
// page and nowhere else. This command draws it. It counts what can be
// counted (what leads, what lines up, what is cut, what a finger can hit),
// and it hands over the sheet with the questions only a pair of eyes can
// answer. No dependencies: it drives the Chrome already on the computer.

import { spawn } from "node:child_process"
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs"
import { homedir, platform, tmpdir } from "node:os"
import { join, resolve } from "node:path"

// The sizes a page is drawn at. A phone is a phone: a finger, not a mouse.
export const sizes = [
  { name: "small phone", width: 320, height: 640, touch: true },
  { name: "phone", width: 390, height: 844, touch: true },
  { name: "tablet", width: 820, height: 1180, touch: true },
  { name: "laptop", width: 1440, height: 900, touch: false },
  { name: "big screen", width: 1920, height: 1080, touch: false },
]

// What the sheet has to answer. In the order they matter: a no to an early
// one makes the later ones pointless.
export const questions = [
  { ask: "One second", text: "Look at the squint row, where the words are blurred away. Does one thing stand out, and is it what the person came for?" },
  { ask: "One idea", text: "Say what this screen looks like in one sentence, without naming a component. If the sentence is \"a sidebar with some cards\", it has no idea yet. Then swap the subject for another trade: if the layout still fits, the pictures do all the work." },
  { ask: "What it pushed out", text: "Name everything people come here to do or to choose from. At 1440 by 900, is all of it at least named in the first window? If what leads pushed it down, make what leads smaller. If the page existed before, open the old picture too: what could be reached then and not now?" },
  { ask: "The next step", text: "Can someone who has never seen it say what to do next, at every size, without scrolling to find it? Reading only the title and the buttons, can they say what pressing one will do?" },
  { ask: "Belongs together", text: "Do the parts share edges, gaps and corners, so it reads as one page and not as pieces put side by side? Follow the left edges down the page. In a list, do the rows share their columns, with a line between them and a block or a rule round each group?" },
  { ask: "Uses the screen", text: "Is each size designed? On the big screen the space does something; on the phone it is a phone screen, not a narrow desktop." },
  { ask: "Loud and quiet", text: "Is there a clear order from loud to quiet, or does everything speak at the same volume? A grid of equal boxes is one volume." },
  { ask: "Finish", text: "Zoom in on one corner. Are the type, the lines, the icons and the pictures sharp, aligned and real? Any lone word on a line, any grey placeholder, any photograph washed out? Does anything look like a button that is not one?" },
  { ask: "Cover the name", text: "With the logo covered, could this be any other product? What in it comes from this subject alone? Then look at the product's other pages: no two of them lead with the same picture." },
  { ask: "Made now", text: "Put it next to an app you admire this year. Is there real light, depth and a dark side in it, or flat shapes, thin lines and boxes? If one picture leads, could it run to the edges, with the controls floating on it? Does any photograph lie on another one? Tidy is not enough." },
  { ask: "Take one away", text: "What could go without anyone missing it? Start with the largest line: if it would read the same every day, it is a tagline. Take it out, then look again." },
]

/* ---------- Chrome ---------- */

function findChrome() {
  const named = process.env.CHROME_PATH
  if (named) return existsSync(named) ? named : null
  const os = platform()
  const list =
    os === "darwin"
      ? ["Google Chrome", "Google Chrome Canary", "Chromium", "Microsoft Edge", "Brave Browser"].flatMap((app) => [`/Applications/${app}.app/Contents/MacOS/${app}`, join(homedir(), `Applications/${app}.app/Contents/MacOS/${app}`)])
      : os === "win32"
        ? ["PROGRAMFILES", "PROGRAMFILES(X86)", "LOCALAPPDATA"].flatMap((key) => (process.env[key] ? [join(process.env[key], "Google/Chrome/Application/chrome.exe"), join(process.env[key], "Microsoft/Edge/Application/msedge.exe")] : []))
        : ["/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/snap/bin/chromium"]
  const found = list.find((path) => existsSync(path))
  if (found) return found
  // The browsers Playwright downloads, newest first.
  const caches = [process.env.PLAYWRIGHT_BROWSERS_PATH, join(homedir(), "Library/Caches/ms-playwright"), join(homedir(), ".cache/ms-playwright"), "/opt/pw-browsers"].filter((dir) => dir && existsSync(dir))
  for (const dir of caches) {
    const builds = readdirSync(dir).filter((name) => /^chromium(_headless_shell)?-\d+$/.test(name)).sort((a, b) => Number(b.split("-").pop()) - Number(a.split("-").pop()))
    for (const build of builds) {
      for (const inner of ["chrome-linux64/chrome", "chrome-linux/chrome", "chrome-headless-shell-linux64/chrome-headless-shell", "chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing", "chrome-mac/Chromium.app/Contents/MacOS/Chromium", "chrome-headless-shell-mac-arm64/chrome-headless-shell"]) {
        const path = join(dir, build, inner)
        if (existsSync(path)) return path
      }
    }
  }
  return null
}

async function openChrome(path) {
  const profile = mkdtempSync(join(tmpdir(), "antonio-look-"))
  const child = spawn(path, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check", "--hide-scrollbars", "--mute-audio", "--force-color-profile=srgb", ...(process.getuid?.() === 0 ? ["--no-sandbox"] : []), "about:blank"], { stdio: ["ignore", "ignore", "pipe"] })
  const address = await new Promise((done, fail) => {
    let text = ""
    const timer = setTimeout(() => fail(new Error("the browser did not start in 20 seconds")), 20000)
    child.stderr.on("data", (part) => {
      text += part
      const match = text.match(/DevTools listening on (ws:\S+)/)
      if (match) {
        clearTimeout(timer)
        done(match[1])
      }
    })
    child.on("exit", () => fail(new Error(`the browser closed: ${text.trim().split("\n").pop()}`)))
  })
  const socket = new WebSocket(address)
  await new Promise((done, fail) => {
    socket.onopen = done
    socket.onerror = () => fail(new Error("could not talk to the browser"))
  })
  let id = 0
  const waiting = new Map()
  const heard = new Map()
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data)
    if (message.id) {
      const { done, fail } = waiting.get(message.id) ?? {}
      waiting.delete(message.id)
      if (message.error) fail?.(new Error(message.error.message))
      else done?.(message.result)
    } else heard.get(`${message.sessionId}:${message.method}`)?.(message.params)
  }
  const send = (method, params = {}, sessionId) =>
    new Promise((done, fail) => {
      waiting.set(++id, { done, fail })
      socket.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }))
    })
  const page = async () => {
    // A context of its own: pages of one site share what they store, so a
    // Night page would turn a Day page beside it dark halfway its picture.
    const { browserContextId } = await send("Target.createBrowserContext")
    const { targetId } = await send("Target.createTarget", { url: "about:blank", browserContextId })
    const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true })
    const call = (method, params) => send(method, params, sessionId)
    await call("Page.enable")
    return {
      call,
      run: async (source) => {
        const { result, exceptionDetails } = await call("Runtime.evaluate", { expression: source, awaitPromise: true, returnByValue: true })
        if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text)
        return result.value
      },
      open: (url) =>
        new Promise((done, fail) => {
          const timer = setTimeout(done, 20000)
          heard.set(`${sessionId}:Page.loadEventFired`, () => {
            clearTimeout(timer)
            done()
          })
          call("Page.navigate", { url }).then((result) => result.errorText && fail(new Error(`${url}: ${result.errorText}`)), fail)
        }),
      close: () => send("Target.disposeBrowserContext", { browserContextId }),
    }
  }
  const close = () => {
    socket.close()
    child.kill()
    setTimeout(() => rmSync(profile, { recursive: true, force: true }), 400)
  }
  return { page, close }
}

/* ---------- Measuring: runs inside the page ---------- */

// Reads the drawn page, not its code, so it works on any app. Everything it
// returns is a plain fact with the words it was found on.
function measure({ touch }) {
  const W = innerWidth
  const H = innerHeight
  const short = (text) => text.replace(/\s+/g, " ").trim().slice(0, 48)
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = 1
  const pen = canvas.getContext("2d", { willReadFrequently: true })
  const colour = (value) => {
    pen.clearRect(0, 0, 1, 1)
    pen.fillStyle = "#000"
    pen.fillStyle = value
    pen.fillRect(0, 0, 1, 1)
    const [r, g, b, a] = pen.getImageData(0, 0, 1, 1).data
    return [r, g, b, a / 255]
  }
  const light = ([r, g, b]) => {
    const part = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
    return 0.2126 * part(r) + 0.7152 * part(g) + 0.0722 * part(b)
  }
  const over = (top, under) => [0, 1, 2].map((i) => top[i] * top[3] + under[i] * (1 - top[3])).concat(1)
  const contrast = (a, b) => {
    const [x, y] = [light(a), light(b)].sort((m, n) => n - m)
    return (x + 0.05) / (y + 0.05)
  }
  // What is behind an element, or null when a picture is, which has no one colour.
  const behind = (node) => {
    const stack = []
    for (let at = node; at; at = at.parentElement) {
      const style = getComputedStyle(at)
      if (style.backgroundImage !== "none") return null
      const fill = colour(style.backgroundColor)
      if (fill[3] > 0) stack.push(fill)
      if (fill[3] === 1) break
      if (at !== document.documentElement && ["absolute", "fixed"].includes(style.position) && fill[3] < 1) return null
    }
    let base = document.documentElement.classList.contains("dark") ? [20, 20, 20, 1] : [255, 255, 255, 1]
    for (const fill of stack.reverse()) base = over(fill, base)
    return base
  }
  const seen = (node) => node.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) ?? true
  // Every run of text on the page, with its box.
  const words = []
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const text = walker.currentNode.nodeValue
    const node = walker.currentNode.parentElement
    if (!text.trim() || !node || /^(SCRIPT|STYLE|NOSCRIPT|TITLE)$/.test(node.tagName) || node.closest("[aria-hidden=true], svg") || !seen(node)) continue
    const range = document.createRange()
    range.selectNodeContents(walker.currentNode)
    const box = range.getBoundingClientRect()
    if (box.width < 2 || box.height < 6 || box.right < 0 || box.left > W) continue
    const style = getComputedStyle(node)
    if (style.clipPath === "inset(50%)" || (style.clip !== "auto" && style.position === "absolute")) continue
    words.push({ node, text: short(text), long: text.trim().length, box, size: Math.round(parseFloat(style.fontSize)), weight: Number(style.fontWeight), style, lines: [...range.getClientRects()] })
  }
  const first = words.filter(({ box }) => box.top < H && box.bottom > 0)
  const found = []
  const say = (rule, level, message, on = []) => found.push({ rule, level, message, on: [...new Set(on)].slice(0, 4) })

  // Something is there at all: an error page and an empty one measure as calm.
  const status = performance.getEntriesByType("navigation")[0]?.responseStatus ?? 200
  if (status >= 400) say("there", "break", `The server answered ${status}, so this is an error page and not the screen.`)
  else if (!first.length && !document.querySelector("img, video, canvas")) say("there", "break", "The first view is blank: no words and no picture. An App Shell needs a parent with a height, such as h-svh.")

  // Fits: nothing runs off the side.
  const wide = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)
  if (wide > W + 1) {
    const who = [...document.querySelectorAll("body *")].filter((node) => node.getBoundingClientRect().right > W + 1 && seen(node)).slice(0, 3).map((node) => short(node.textContent) || node.tagName.toLowerCase())
    say("fits", "break", `The page is ${wide}px wide on a ${W}px screen, so it scrolls sideways.`, who)
  }

  // One thing leads: the largest words, how much larger, and how many.
  const counts = {}
  for (const { size, long } of words) counts[size] = (counts[size] ?? 0) + long
  const body = Number(Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 0)
  const top = Math.max(0, ...first.map(({ size }) => size))
  const leaders = first.filter(({ size }) => size === top)
  const step = body ? top / body : 0
  if (words.length > 6 && step < 1.35) say("leads", "look", `Nothing leads: the largest words in view are ${top}px and most of the text is ${body}px.`, leaders.map((w) => w.text))
  else if (new Set(leaders.map((w) => Math.round(w.box.top / 40))).size > 2) say("leads", "look", `${leaders.length} things share the largest size (${top}px), so none of them leads.`, leaders.map((w) => w.text))
  const loud = Object.keys(counts).length
  if (loud > 7) say("sizes", "look", `${loud} text sizes on one page (${Object.keys(counts).join(", ")}). Five say everything a page needs to.`)

  // Clear text: contrast against what is behind it.
  const faint = []
  for (const word of words) {
    const under = behind(word.node)
    if (!under || word.node.closest("[disabled], [aria-disabled=true], [data-disabled]")) continue
    const ink = over(colour(word.style.color), under)
    const need = word.size >= 24 || (word.size >= 19 && word.weight >= 700) ? 3 : 4.5
    const got = contrast(ink, under)
    if (got < need - 0.05) faint.push(`${word.text} (${got.toFixed(1)})`)
  }
  if (faint.length) say("clear", "break", `${faint.length} ${faint.length === 1 ? "line is" : "lines are"} too faint to read easily (under 4.5 to 1).`, faint)

  // Read whole: titles that end in dots, and words cut by their box.
  const cut = [...document.querySelectorAll("h1, h2, h3, [role=heading], button, [role=tab], label")].filter((node) => seen(node) && node.scrollWidth > node.clientWidth + 1 && node.clientWidth > 1 && getComputedStyle(node).overflowX !== "visible")
  if (cut.length) say("whole", "break", `${cut.length} ${cut.length === 1 ? "title or label is" : "titles or labels are"} cut short.`, cut.map((node) => short(node.textContent)))

  // Words on top of words.
  const boxes = first.filter((w) => w.box.width > 8).flatMap((w) => w.lines.map((line) => ({ w, line })))
  const crash = []
  for (let i = 0; i < boxes.length && crash.length < 4; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i]
      const b = boxes[j]
      if (a.w === b.w || a.w.node.contains(b.w.node) || b.w.node.contains(a.w.node)) continue
      const x = Math.min(a.line.right, b.line.right) - Math.max(a.line.left, b.line.left)
      const y = Math.min(a.line.bottom, b.line.bottom) - Math.max(a.line.top, b.line.top)
      if (x < 6 || y < 8) continue
      // Only when both are really in view: a layer that covers the other is fine.
      const mid = [(Math.max(a.line.left, b.line.left) + Math.min(a.line.right, b.line.right)) / 2, (Math.max(a.line.top, b.line.top) + Math.min(a.line.bottom, b.line.bottom)) / 2]
      const hit = document.elementsFromPoint(...mid)
      const topmost = hit[0]
      if (!topmost || !(hit.includes(a.w.node) && hit.includes(b.w.node))) continue
      const solid = hit.slice(0, Math.max(hit.indexOf(a.w.node), hit.indexOf(b.w.node))).some((node) => colour(getComputedStyle(node).backgroundColor)[3] > 0.7)
      if (!solid) {
        crash.push(`${a.w.text} / ${b.w.text}`)
        break
      }
    }
  }
  if (crash.length) say("overlap", "break", "Words sit on top of other words.", crash)

  // Under a finger: 44px, counting the hit area around a small control.
  const press = [...document.querySelectorAll("a[href], button, input, select, textarea, [role=button], [role=tab], [role=switch], [role=checkbox], [role=radio]")].filter((node) => seen(node) && !node.closest("[aria-hidden=true]"))
  if (touch) {
    const small = press.filter((node) => {
      const box = node.getBoundingClientRect()
      if (box.width < 2 || box.height < 2 || box.bottom < 0 || box.right < 0 || box.left > W) return false
      if (node.tagName === "A" && getComputedStyle(node).display === "inline") return false
      // The unseen area that answers around it, on either side of its content.
      const around = ["::before", "::after"].map((part) => getComputedStyle(node, part)).filter((part) => part.content !== "none" && part.position === "absolute")
      const grow = (side) => Math.max(0, ...around.map((part) => -(parseFloat(part[side]) || 0)))
      const label = node.closest("label")?.getBoundingClientRect()
      const tall = Math.max(box.height + grow("top") + grow("bottom"), label?.height ?? 0)
      const across = Math.max(box.width + grow("left") + grow("right"), label?.width ?? 0)
      // A field answers wherever it is tapped, and its label with it.
      return tall < (/^(INPUT|TEXTAREA|SELECT)$/.test(node.tagName) ? 32 : 40) || across < 32
    })
    if (small.length) say("finger", small.length > 2 ? "break" : "look", `${small.length} ${small.length === 1 ? "control is" : "controls are"} smaller than a finger (44px).`, small.map((node) => `${short(node.getAttribute("aria-label") || node.textContent) || node.tagName.toLowerCase()} (${Math.round(node.getBoundingClientRect().height)}px)`))
  }

  // Drawn slim, answered wide: a button with a fill or an edge is 36 tall at most.
  const heavy = press.filter((node) => {
    const box = node.getBoundingClientRect(), css = getComputedStyle(node), words = short(node.textContent)
    if (!words || box.height <= 40 || box.height > 64 || node.closest("nav, [data-slot=clear-group], [data-slot=glass-top], [data-slot=app-shell-phone-footer]") || !/^(A|BUTTON)$/.test(node.tagName)) return false
    if (node.querySelector("img, p, h2, h3, h4") || /row|item|choice|clear|glass/.test(node.dataset.slot ?? "")) return false
    return (css.backgroundColor !== "rgba(0, 0, 0, 0)" && css.backgroundColor !== "transparent") || parseFloat(css.borderTopWidth) > 0
  })
  if (heavy.length) say("heavy", "look", `${heavy.length} ${heavy.length === 1 ? "button is" : "buttons are"} drawn taller than 36px. Draw it 32 to 36 and let the area around it answer to the finger.`, heavy.map((node) => `${short(node.textContent)} (${Math.round(node.getBoundingClientRect().height)}px)`))

  // The next step is in view: a filled button, or the first one in the page's own part.
  const filled = press.filter((node) => {
    const box = node.getBoundingClientRect()
    if (box.width < 40 || !/^(A|BUTTON)$/.test(node.tagName)) return false
    const under = behind(node.parentElement)
    const fill = colour(getComputedStyle(node).backgroundColor)
    return under && fill[3] > 0.8 && contrast(fill, under) > 3
  })
  // Out of view also means under a bar that stays at the foot of the screen.
  const shown = (node) => {
    const box = node.getBoundingClientRect()
    if (box.top < 0 || box.bottom > H) return false
    return [box.top + 3, box.bottom - 3].every((y) => {
      const hit = document.elementFromPoint(box.left + box.width / 2, y)
      return hit && (node.contains(hit) || hit.contains(node))
    })
  }
  if (filled.length && !filled.some(shown)) say("next", "look", "The main action is out of view, or under a bar, until someone scrolls.", filled.map((node) => short(node.textContent)))
  const together = filled.filter((node) => node.getBoundingClientRect().top < H && node.getBoundingClientRect().bottom > 0)
  if (together.length > 2) say("next", "look", `${together.length} filled buttons in one view, so none is the main one.`, together.map((node) => short(node.textContent)))

  // What the lead pushed out: of what can be pressed in the page's own part, how much starts in the first view.
  const own = document.querySelector("main, [role=main]") ?? document.body
  const all = press.filter((node) => own.contains(node) && !node.closest("nav, header, footer, dialog, [role=dialog], [aria-hidden=true]") && node.getBoundingClientRect().width > 1)
  const near = all.filter((node) => node.getBoundingClientRect().top + 24 < H)
  if (!touch && all.length > 3 && all.length <= 24 && near.length < all.length * 0.75) say("reach", "look", `${near.length} of the ${all.length} things to press start in the first view. What leads may be pushing the rest down.`, all.filter((node) => !near.includes(node)).map((node) => short(node.getAttribute("aria-label") || node.textContent)))

  // One page, not pieces: how many different left edges the text starts on.
  const main = document.querySelector("main, [role=main]") ?? document.body
  const edges = {}
  for (const { node, box, style } of first) if (main.contains(node) && !node.closest("table, [role=grid], svg, nav, button, [role=tablist]") && style.textAlign !== "center") (edges[Math.round(box.left / 3) * 3] ??= []).push(node)
  const starts = Object.keys(edges).length
  const limit = W < 700 ? 5 : 9
  if (starts > limit) say("edges", "look", `The text in view starts on ${starts} different left edges. Line things up until it is ${limit} or fewer.`)

  // Boxes: how many are drawn, and any inside another.
  const drawn = [...main.querySelectorAll("*")].filter((node) => {
    const box = node.getBoundingClientRect()
    if (box.width < 120 || box.height < 48 || box.top > H || box.bottom < 0 || /^(BUTTON|INPUT|TEXTAREA|SELECT|IMG|VIDEO|SVG|TR|TD|TH)$/i.test(node.tagName) || !seen(node)) return false
    const style = getComputedStyle(node)
    const sides = ["Top", "Right", "Bottom", "Left"].filter((side) => parseFloat(style[`border${side}Width`]) > 0 && colour(style[`border${side}Color`])[3] > 0.02).length
    const fill = colour(style.backgroundColor)
    const under = node.parentElement ? behind(node.parentElement) : null
    const filledBox = fill[3] > 0.02 && under && contrast(over(fill, under), under) > 1.015 && parseFloat(style.borderTopLeftRadius) > 0
    return sides === 4 || filledBox || (style.boxShadow !== "none" && parseFloat(style.borderTopLeftRadius) > 0)
  })
  // A group of rows parted by lines is part of its list, not a box in a box.
  const ofRows = (node) => [...node.querySelectorAll(":scope > *, :scope > * > *")].filter((row) => row.getBoundingClientRect().width > node.getBoundingClientRect().width * 0.8 && parseFloat(getComputedStyle(row).borderTopWidth) + parseFloat(getComputedStyle(row).borderBottomWidth) > 0).length > 1
  const nested = drawn.filter((node) => !ofRows(node)).filter((node) => drawn.some((other) => other !== node && other.contains(node) && other.getBoundingClientRect().width < W * 0.9))
  if (nested.length) say("boxes", "look", `${nested.length} ${nested.length === 1 ? "box sits" : "boxes sit"} inside another box.`, nested.map((node) => short(node.textContent)))

  // Loose rows: a name with a quieter line under it, again and again down one
  // edge, and nothing between them that holds them.
  const pairs = {}
  for (const word of words) {
    const { node, box, style, size } = word
    if (!main.contains(node) || node.closest("table, [role=grid], nav, header, footer") || word.long > 60) continue
    const under = words.find((other) => other.node !== node && Math.abs(other.box.left - box.left) < 3 && other.box.top >= box.bottom - 6 && other.box.top - box.bottom < 14 && other.size <= size && other.style.color !== style.color)
    if (under) (pairs[`${Math.round(box.left / 4)}:${size}:${style.color}:${under.style.color}`] ??= []).push({ name: word.text, top: box.top, bottom: under.box.bottom, left: box.left, node })
  }
  const every = [...main.querySelectorAll("*")].map((node) => ({ node, box: node.getBoundingClientRect() })).filter(({ box }) => box.width > 100)
  const line = (node, side) => parseFloat(getComputedStyle(node)[`border${side}Width`]) > 0 && colour(getComputedStyle(node)[`border${side}Color`])[3] > 0.03
  const held = (a, b) =>
    every.some(({ node, box }) => {
      if (box.left > a.left + 4 || box.right < a.left + 40) return false
      const between = (y) => y > a.bottom - 2 && y < b.top + 2
      if ((between(box.top) && line(node, "Top")) || (between(box.bottom) && line(node, "Bottom"))) return true
      if (box.height > 0 && box.height < 3 && between(box.top) && colour(getComputedStyle(node).backgroundColor)[3] > 0.03) return true
      // A fill or a frame round the one row and not the other.
      return node.contains(a.node) !== node.contains(b.node) && drawn.includes(node)
    })
  const loose = Object.values(pairs)
    .map((rows) => rows.sort((a, b) => a.top - b.top).filter((row, at, all) => all[at + 1] && all[at + 1].top - row.bottom < 80 && all[at + 1].top > row.bottom && !held(row, all[at + 1])))
    .sort((a, b) => b.length - a.length)[0] ?? []
  if (loose.length > 2) say("rows", "look", `${loose.length + 1} rows of text with nothing holding them together: no line between them, no block round them.`, loose.map((row) => row.name))

  const alike = {}
  for (const node of drawn) {
    const box = node.getBoundingClientRect()
    ;(alike[`${Math.round(box.width / 6)}x${Math.round(box.height / 6)}`] ??= []).push(node)
  }
  const same = Math.max(0, ...Object.values(alike).map((list) => list.length))
  if (same >= 6) say("volume", "look", `${same} boxes of the same size in view: everything speaks at one volume.`)
  const corners = new Set(drawn.map((node) => Math.round(parseFloat(getComputedStyle(node).borderTopLeftRadius))).filter((r) => r > 0 && r < 60))
  if (corners.size > 3) say("corners", "look", `${corners.size} different corner sizes on boxes (${[...corners].sort((a, b) => a - b).join(", ")}px).`)

  // Comfortable reading: no line of prose past 80 characters.
  const stretched = words.filter((w) => w.long > 120 && w.lines.length > 1 && w.long / w.lines.length > 88)
  if (stretched.length) say("measure", "look", `Text runs to ${Math.round(Math.max(...stretched.map((w) => w.long / w.lines.length)))} letters a line. 45 to 80 reads well.`, stretched.map((w) => w.text))

  // A title's last line holding one short word.
  const lone = [...document.querySelectorAll("h1, h2")].filter((node) => {
    if (!seen(node) || !node.textContent.trim().includes(" ")) return false
    const range = document.createRange()
    range.selectNodeContents(node)
    const rows = {}
    for (const line of range.getClientRects()) {
      const key = Math.round(line.bottom / 8)
      rows[key] = (rows[key] ?? 0) + line.width
    }
    const list = Object.values(rows)
    return list.length > 1 && list[list.length - 1] < Math.max(...list) * 0.22
  })
  if (lone.length) say("lone", "look", "A title leaves one short word alone on its last line.", lone.map((node) => short(node.textContent)))

  // Uses the screen: how much of the first view holds something. The view
  // is cut in squares, and a square counts when words, a picture, a control
  // or a drawn box's edge is in it. The largest empty rectangle is found.
  const cols = 24
  const rows = Math.max(8, Math.round((cols * H) / W))
  const grid = Array.from({ length: rows }, () => Array(cols).fill(0))
  const mark = (box) => {
    for (let y = Math.max(0, Math.floor((box.top / H) * rows)); y <= Math.min(rows - 1, Math.floor(((box.bottom - 1) / H) * rows)); y++) for (let x = Math.max(0, Math.floor((box.left / W) * cols)); x <= Math.min(cols - 1, Math.floor(((box.right - 1) / W) * cols)); x++) grid[y][x] = 1
  }
  for (const { lines } of first) lines.forEach(mark)
  for (const node of document.querySelectorAll("img, video, canvas, svg, input, textarea, [data-slot=media-slot]")) if (seen(node)) mark(node.getBoundingClientRect())
  for (const node of document.querySelectorAll("body *")) if (getComputedStyle(node).backgroundImage.includes("url(") && seen(node)) mark(node.getBoundingClientRect())
  let hole = 0
  const heights = Array(cols).fill(0)
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) heights[x] = grid[y][x] ? 0 : heights[x] + 1
    for (let x = 0; x < cols; x++) {
      let low = Infinity
      for (let to = x; to < cols; to++) {
        low = Math.min(low, heights[to])
        hole = Math.max(hole, low * (to - x + 1))
      }
    }
  }
  const empty = Math.round((hole / (rows * cols)) * 100)
  if (empty > 45) say("space", "look", `One empty area covers ${empty}% of the first view. Space around the thing that leads is good; space left over is not.`)

  // Night: never pure black, never glaring.
  const ground = behind(document.body)
  if (document.documentElement.classList.contains("dark") && ground && ground.slice(0, 3).every((v) => v < 4)) say("night", "break", "The page is pure black at Night.")

  // A photograph laid on another photograph. Glass or a solid panel between
  // the two holds the small one, and a round face is a person, not a picture.
  const photo = (node) => {
    if (node.tagName === "IMG") return !/\.svg(\?|$)|^data:image\/svg/i.test(node.currentSrc || node.src)
    if (node.tagName === "VIDEO") return true
    const { backgroundImage, backgroundRepeat, backgroundSize } = getComputedStyle(node)
    return backgroundImage.includes("url(") && !/\.svg|data:image\/svg/i.test(backgroundImage) && (backgroundRepeat === "no-repeat" || backgroundSize === "cover")
  }
  const photos = [...document.querySelectorAll("body, body *")].filter((node) => photo(node) && seen(node)).map((node) => ({ node, box: node.getBoundingClientRect() })).filter(({ box }) => box.width >= 48 && box.height >= 48 && box.top < H * 2 && box.bottom > 0)
  const screens = (node, until) => {
    for (let at = node.parentElement; at && !at.contains(until); at = at.parentElement) {
      const style = getComputedStyle(at)
      if (colour(style.backgroundColor)[3] > 0.5 || (style.backdropFilter && style.backdropFilter !== "none")) return true
    }
    return false
  }
  const laid = photos.filter(({ node, box }) => {
    const round = [node, node.parentElement].some((one) => one && (parseFloat(getComputedStyle(one).borderTopLeftRadius) >= box.width / 2 || getComputedStyle(one).borderTopLeftRadius === "50%"))
    if (round) return false
    const [x, y] = [box.left + box.width / 2, box.top + box.height / 2]
    return photos.some((under) => under.node !== node && !node.contains(under.node) && under.box.width * under.box.height > box.width * box.height * 1.5 && under.box.left < x && under.box.right > x && under.box.top < y && under.box.bottom > y && !screens(node, under.node))
  })
  if (laid.length) say("pasted", "look", `${laid.length} ${laid.length === 1 ? "photograph lies" : "photographs lie"} on top of another photograph. Let one be the page, or stand them all on a plain one.`, laid.map(({ node }) => short(node.alt || node.closest("button, a, figure, li")?.textContent || "") || (node.currentSrc || "").split("/").pop() || "picture"))

  // A photograph greyed or faded to say a state reads as a broken picture.
  const strength = (node) => {
    let left = 1
    for (let at = node; at; at = at.parentElement) left *= parseFloat(getComputedStyle(at).opacity)
    return left
  }
  const pale = photos.filter(({ node, box }) => box.width >= 72 && (strength(node) < 0.7 || /grayscale\((1|0?\.[5-9]\d*|100%)\)/.test(getComputedStyle(node).filter)))
  if (pale.length) say("pale", "look", `${pale.length} ${pale.length === 1 ? "photograph is" : "photographs are"} faded or grey. Say the state in words and keep the picture whole.`, pale.map(({ node }) => short(node.alt || node.closest("button, a, figure, li")?.textContent || "") || (node.currentSrc || "").split("/").pop() || "picture"))

  // Pictures that did not load, and text left over from a template.
  const broken = [...document.images].filter((image) => image.complete && !image.naturalWidth && seen(image))
  if (broken.length) say("finish", "break", `${broken.length} ${broken.length === 1 ? "picture" : "pictures"} did not load.`, broken.map((image) => image.alt || image.src.split("/").pop()))
  const filler = words.filter((w) => /lorem ipsum|undefined|\bNaN\b|\[object |\{\{?\w+\}?\}/i.test(w.text))
  if (filler.length) say("finish", "break", "Words that were never meant to be read are on the page.", filler.map((w) => w.text))

  return { found, facts: { body, top, step: Math.round(step * 10) / 10, sizes: loud, edges: starts, boxes: drawn.length, empty, tall: Math.round(document.documentElement.scrollHeight / H * 10) / 10, leads: leaders[0]?.text ?? "" } }
}

/* ---------- Drawing ---------- */

const settle = `(async () => {
  await document.fonts?.ready
  const near = [...document.images].filter((image) => { const box = image.getBoundingClientRect(); return box.width && box.top < innerHeight * 1.5 })
  for (let left = 120; left && near.some((image) => !image.complete || (!image.naturalWidth && image.currentSrc === "")); left--) await new Promise((done) => setTimeout(done, 100))
  await Promise.race([Promise.all(near.map((image) => image.decode().catch(() => {}))), new Promise((done) => setTimeout(done, 3000))])
  await new Promise((done) => setTimeout(done, 700))
})()`

async function draw(chrome, url, size, night) {
  const page = await chrome.page()
  await page.call("Emulation.setDeviceMetricsOverride", { width: size.width, height: size.height, deviceScaleFactor: 2, mobile: size.touch })
  await page.call("Emulation.setTouchEmulationEnabled", { enabled: size.touch })
  await page.call("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: night ? "dark" : "light" }, { name: "prefers-reduced-motion", value: "reduce" }] })
  // next-themes keeps the choice in localStorage; the class is what counts.
  await page.call("Page.addScriptToEvaluateOnNewDocument", { source: `try { localStorage.setItem("theme", ${JSON.stringify(night ? "dark" : "light")}) } catch {}` })
  await page.open(url)
  // Once now and once when the page has settled, since a theme script may put
  // its own choice back in between.
  const dress = `document.documentElement.classList.toggle("dark", ${night}); if (${night}) document.documentElement.classList.remove("light"); document.documentElement.style.colorScheme = ${JSON.stringify(night ? "dark" : "light")}; document.querySelector("nextjs-portal")?.remove()`
  await page.run(dress)
  await page.run(settle)
  await page.run(dress)
  await page.run("new Promise((done) => setTimeout(done, 350))")
  const read = await page.run(`(${measure})(${JSON.stringify({ touch: size.touch })})`)
  const { data } = await page.call("Page.captureScreenshot", { format: "png" })
  // The whole page, up to four screens, for what sits under the first view.
  const tall = await page.run("document.documentElement.scrollHeight")
  const long = tall > size.height * 1.15 ? (await page.call("Page.captureScreenshot", { format: "jpeg", quality: 80, captureBeyondViewport: true, clip: { x: 0, y: 0, width: size.width, height: Math.min(tall, size.height * 5), scale: 0.5 } })).data : null
  await page.close()
  return { size, night, data, long, ...read }
}

// The sheet: every size in one row, first the page as it is, then the same
// row blurred, which shows what leads once the words are gone.
async function sheet(chrome, shots, title) {
  const high = 520
  const row = (list, squint) =>
    `<div class="row">${list
      .map(({ size, data }) => {
        const width = Math.round((size.width / size.height) * high)
        return `<figure><div class="shot" style="width:${width}px;height:${high}px"><img src="data:image/png;base64,${data}"${squint ? ' style="filter:blur(9px)"' : ""}></div>${squint ? "" : `<figcaption>${size.name}, ${size.width}</figcaption>`}</figure>`
      })
      .join("")}</div>`
  const day = shots.filter((shot) => !shot.night)
  const night = shots.filter((shot) => shot.night)
  const html = `<!doctype html><style>*{box-sizing:border-box;margin:0}body{font:500 15px/20px ui-sans-serif,system-ui,sans-serif;background:#e9e9e7;color:#222;padding:32px;width:max-content}.row{display:flex;gap:24px;margin-top:20px}.shot{overflow:hidden;border-radius:10px;box-shadow:0 0 0 1px #0002}img{width:100%;height:100%;display:block}figcaption{margin-top:8px;color:#555}</style><h1 style="font-size:20px">${title.replace(/[<&]/g, "")}</h1>${row(day)}${row(day, true)}${night.length ? row(night) : ""}`
  const page = await chrome.page()
  await page.call("Emulation.setDeviceMetricsOverride", { width: 2800, height: 1800, deviceScaleFactor: 1, mobile: false })
  await page.open("about:blank")
  const { frameTree } = await page.call("Page.getFrameTree")
  await page.call("Page.setDocumentContent", { frameId: frameTree.frame.id, html })
  await page.run("Promise.all([...document.images].map((image) => image.decode()))")
  const [width, height] = await page.run("[document.body.scrollWidth, document.body.scrollHeight]")
  const { data } = await page.call("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: 0, y: 0, width, height, scale: 1 } })
  await page.close()
  return Buffer.from(data, "base64")
}

/* ---------- The command ---------- */

const slug = (url) => {
  const { pathname, search } = new URL(url)
  return (pathname + search).replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase() || "home"
}

// Looks at each address and returns what it found. `out` is where the
// pictures go. The same finding at several sizes is said once.
export async function look(urls, { out = ".antonio/look", quick = false } = {}) {
  if (typeof WebSocket === "undefined") throw new Error("this command needs Node 22 or newer")
  const path = findChrome()
  if (!path) throw new Error("no Chrome found. Install Google Chrome, or set CHROME_PATH to a Chromium browser")
  const chrome = await openChrome(path)
  const pages = []
  try {
    for (const url of urls) {
      const at = quick ? sizes.filter((size) => [390, 1440].includes(size.width)) : sizes
      const shots = []
      const jobs = [...at.map((size) => [size, false]), ...at.map((size) => [size, true])]
      // Three pages at a time: quick, and light on the computer.
      await Promise.all(
        [0, 1, 2].map(async () => {
          while (jobs.length) {
            const [size, night] = jobs.shift()
            shots.push(await draw(chrome, url, size, night))
          }
        })
      )
      shots.sort((a, b) => a.night - b.night || a.size.width - b.size.width)
      const dir = resolve(out, slug(url))
      mkdirSync(dir, { recursive: true })
      // The pictures are for looking at now: git leaves them alone.
      if (dir.includes(join(".antonio", "look"))) writeFileSync(join(dir.slice(0, dir.indexOf(".antonio")), ".antonio/.gitignore"), "*\n")
      for (const { size, night, data, long } of shots) {
        const name = `${size.width}-${night ? "night" : "day"}`
        writeFileSync(join(dir, `${name}.png`), Buffer.from(data, "base64"))
        if (long) writeFileSync(join(dir, `${name}-whole.jpg`), Buffer.from(long, "base64"))
      }
      writeFileSync(join(dir, "sheet.png"), await sheet(chrome, shots, url))
      const findings = new Map()
      for (const { size, night, found } of shots) {
        for (const item of found) {
          const key = `${item.rule}:${item.message.replace(/\d+/g, "#")}`
          const entry = findings.get(key) ?? { ...item, where: new Set() }
          entry.where.add(night ? `${size.width} Night` : `${size.width}`)
          findings.set(key, entry)
        }
      }
      pages.push({ url, dir, sheet: join(dir, "sheet.png"), facts: shots.filter((shot) => !shot.night).map(({ size, facts }) => ({ width: size.width, ...facts })), findings: [...findings.values()].map((item) => ({ ...item, where: [...item.where].filter((place, _, all) => !(place.endsWith(" Night") && all.includes(place.replace(" Night", "")))) })) })
    }
  } finally {
    chrome.close()
  }
  return pages
}

export async function lookCommand(urls, { json, quick, out } = {}) {
  const addresses = (urls.length ? urls : ["http://localhost:3000"]).map((url) => (/^https?:/.test(url) ? url : url.startsWith("/") ? `http://localhost:3000${url}` : `http://${url}`))
  let pages
  try {
    pages = await look(addresses, { quick, out })
  } catch (error) {
    console.error(`Could not look: ${error.message}.`)
    process.exitCode = 2
    return
  }
  if (json) console.log(JSON.stringify({ pages, questions }, null, 2))
  else {
    for (const { url, sheet, facts, findings } of pages) {
      console.log(`\n${url}\n`)
      for (const level of ["break", "look"]) {
        const list = findings.filter((item) => item.level === level)
        if (!list.length) continue
        console.log(level === "break" ? "Fix these:" : "Worth a look:")
        for (const { message, on, where } of list) console.log(`  ${message} [${where.join(", ")}]${on.length ? `\n    ${on.join(" | ")}` : ""}`)
        console.log("")
      }
      if (!findings.length) console.log("Nothing measured is wrong. That says it works, not that it is good.\n")
      for (const row of facts) console.log(`  ${String(row.width).padStart(4)}  largest ${row.top}px, ${row.step} times the body (${row.body}px)  ${row.sizes} sizes  ${row.edges} left edges  ${row.boxes} boxes  empty ${row.empty}%  "${row.leads}"`)
      console.log(`\nOpen this picture and look at it: ${sheet}`)
    }
    console.log("\nThen answer these, in words, from the picture. A no means change the screen and look again:")
    questions.forEach(({ ask, text }, index) => console.log(`  ${index + 1}. ${ask}. ${text}`))
  }
  if (pages.some(({ findings }) => findings.some(({ level }) => level === "break"))) process.exitCode = 1
}
