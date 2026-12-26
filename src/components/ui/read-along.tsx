"use client"

import * as React from "react"
import { cn } from "cn"

// Read Along: shows what is being said on a page that already exists. Wrap
// the page and give each thing that is read aloud an id: a sentence in a
// span, a paragraph, a Word List or Sentence List row, a Note. The fill
// follows the words themselves, line by line, and the word being said is a
// step darker. In a row only the words in the other language are marked. An
// id that is not on the page marks nothing.
// It draws over the page and changes nothing in it, so the pieces inside
// keep their own look.
// With clips and onPlayFrom, each clip can be pressed, or focused and
// Enter, to hear it from its start. Leave clips out until the voice has been
// started, and a silent page has nothing extra to press or tab through.
// While following, the clip being said is kept in the upper third. The
// reader's own scroll ends that (onFollowingChange), and onAwayChange says
// when the voice is off screen, and which way. Reduced motion jumps.
// Read Along Transcript is the same voice as a list of lines.

type ReadAlongAway = "up" | "down"
type Box = { top: number; left: number; width: number; height: number }
type Marks = { said: Box[]; word: Box[]; at: Box[]; target: HTMLElement | null }

const nothing: Marks = { said: [], word: [], at: [], target: null }
const controls = "button, a, input, textarea, select, label, summary, [role=button], [data-slot=your-turn]"
const scrollKeys = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"]
// Where the clip being said may sit, as a share of the view, and where it goes.
const third = { from: 0.06, to: 0.34, aim: 0.18, end: 0.78 }

const find = (root: HTMLElement | null, id?: string) => (root && id ? root.querySelector<HTMLElement>(`#${CSS.escape(id)}`) : null)

// The text of a clip that is said: in a row, the words in the other language.
function textOf(el: HTMLElement) {
  if (el.dataset.slot === "your-turn") return []
  const from = (el.tagName === "LI" && el.querySelector<HTMLElement>("[lang]")) || el
  const walker = document.createTreeWalker(from, NodeFilter.SHOW_TEXT, {
    acceptNode: (node) => {
      // Only what is hidden inside the clip: an open dialog hides the whole page.
      const hidden = node.parentElement?.closest("button, [aria-hidden=true], .sr-only")
      return hidden && from.contains(hidden) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    },
  })
  const nodes: Text[] = []
  while (walker.nextNode()) nodes.push(walker.currentNode as Text)
  return nodes
}

// One box for each line of text, however many elements the line is made of.
function boxesOf(nodes: Text[], origin: DOMRect, pad: number, from = 0, to = Infinity): Box[] {
  const lines: { top: number; bottom: number; left: number; right: number }[] = []
  let at = 0
  for (const node of nodes) {
    const start = Math.max(from - at, 0)
    const end = Math.min(to - at, node.length)
    at += node.length
    if (start >= end) continue
    const range = document.createRange()
    range.setStart(node, start)
    range.setEnd(node, end)
    for (const r of range.getClientRects()) {
      if (r.width < 1) continue
      const line = lines.find((l) => Math.min(l.bottom, r.bottom) - Math.max(l.top, r.top) > r.height / 2)
      if (!line) lines.push({ top: r.top, bottom: r.bottom, left: r.left, right: r.right })
      else Object.assign(line, { top: Math.min(line.top, r.top), bottom: Math.max(line.bottom, r.bottom), left: Math.min(line.left, r.left), right: Math.max(line.right, r.right) })
    }
  }
  return lines.map((l) => ({ top: l.top - origin.top - 3, left: l.left - origin.left - pad, width: l.right - l.left + pad * 2, height: l.bottom - l.top + 6 }))
}

function wordOf(nodes: Text[], word: number) {
  const match = [...nodes.map((node) => node.data).join("").matchAll(/\S+/g)][word]
  return match && ([match.index, match.index + match[0].length] as const)
}

function scrollerOf(el: HTMLElement) {
  for (let up = el.parentElement; up && up !== document.body; up = up.parentElement) {
    if (/auto|scroll/.test(getComputedStyle(up).overflowY) && up.scrollHeight > up.clientHeight) return up
  }
  return null
}
const viewOf = (scroller: HTMLElement | null) => ({ top: scroller ? scroller.getBoundingClientRect().top : 0, height: scroller ? scroller.clientHeight : window.innerHeight })

function ReadAlong({
  current,
  word,
  clips,
  onPlayFrom,
  following = false,
  onFollowingChange,
  onAwayChange,
  hint = "Press Enter to play from here",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "onPlay"> & {
  // The id of what is being said.
  current?: string
  // Which word of it, from 0, for words that are timed one by one.
  word?: number
  // The ids that can be played from.
  clips?: string[]
  onPlayFrom?: (id: string) => void
  // Keep what is being said in view.
  following?: boolean
  onFollowingChange?: (following: boolean) => void
  onAwayChange?: (away?: ReadAlongAway) => void
  // What a screen reader says on a clip that can be played.
  hint?: string
}) {
  const root = React.useRef<HTMLDivElement>(null)
  const page = React.useRef<HTMLDivElement>(null)
  const hintId = React.useId()
  const [marks, setMarks] = React.useState(nothing)
  const [at, setAt] = React.useState<{ id: string; pressed: boolean }>()
  const pressable = onPlayFrom ? clips : undefined
  const ids = pressable?.join(" ")

  const measure = React.useEffectEvent(() => {
    const origin = root.current?.getBoundingClientRect()
    if (!origin) return
    const target = find(page.current, current)
    const nodes = target ? textOf(target) : []
    const span = word === undefined ? undefined : wordOf(nodes, word)
    const over = at && at.id !== current ? find(page.current, at.id) : null
    setMarks({
      target,
      said: boxesOf(nodes, origin, 4),
      word: span ? boxesOf(nodes, origin, 3, ...span) : [],
      at: over ? boxesOf(textOf(over), origin, 4) : [],
    })
  })
  // Clips are found by id each time the page changes under the voice.
  const tag = React.useEffectEvent(() => {
    const playable = new Set(pressable)
    page.current?.querySelectorAll<HTMLElement>("[data-clip]").forEach((el) => {
      if (playable.has(el.id)) return
      delete el.dataset.clip
      el.removeAttribute("tabindex")
      el.removeAttribute("aria-describedby")
    })
    playable.forEach((id) => {
      const el = find(page.current, id)
      if (!el || el.dataset.slot === "your-turn") return
      el.dataset.clip = ""
      el.tabIndex = 0
      el.setAttribute("aria-describedby", hintId)
    })
  })

  React.useLayoutEffect(() => measure(), [current, word, at])
  React.useEffect(() => tag(), [ids])
  React.useEffect(() => {
    if (!page.current) return
    const sizes = new ResizeObserver(() => measure())
    const changes = new MutationObserver(() => {
      tag()
      measure()
    })
    sizes.observe(page.current)
    changes.observe(page.current, { childList: true, subtree: true })
    document.fonts?.ready.then(() => measure())
    return () => {
      sizes.disconnect()
      changes.disconnect()
    }
  }, [])

  // Follow the voice: nothing moves while it is inside the upper third.
  const target = marks.target
  React.useEffect(() => {
    if (!target || !following) return
    const scroller = scrollerOf(target)
    const view = viewOf(scroller)
    const place = (target.getBoundingClientRect().top - view.top) / view.height
    if (place >= third.from && place <= third.to) return
    ;(scroller ?? window).scrollBy({ top: (place - third.aim) * view.height, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })
  }, [target, following])

  // The reader's own scroll: a wheel, a finger, the scroll keys.
  const leave = React.useEffectEvent((event: Event) => {
    const from = event.target as HTMLElement | null
    if (!following || !target || from?.closest?.("[role=dialog], [data-slot=read-along-player]")) return
    if (event instanceof KeyboardEvent && (!scrollKeys.includes(event.key) || from?.closest?.("input, textarea, select, [role=slider], [role=radio], [role=tab], [contenteditable=true]"))) return
    const scroller = scrollerOf(target)
    if (scroller?.contains(from) === false) return
    // Stops a move of our own that is still under way, so the reader's counts.
    ;(scroller ?? window).scrollBy({ top: 0, behavior: "instant" })
    onFollowingChange?.(false)
  })
  React.useEffect(() => {
    const events = ["wheel", "touchmove", "keydown"] as const
    events.forEach((name) => window.addEventListener(name, leave, { passive: true }))
    return () => events.forEach((name) => window.removeEventListener(name, leave))
  }, [])

  const away = React.useRef<ReadAlongAway>(undefined)
  const look = React.useEffectEvent(() => {
    let next: ReadAlongAway | undefined
    if (target?.isConnected && !following) {
      const view = viewOf(scrollerOf(target))
      const box = target.getBoundingClientRect()
      if (box.bottom < view.top) next = "up"
      else if (box.top > view.top + view.height * third.end) next = "down"
    }
    if (next !== away.current) onAwayChange?.((away.current = next))
  })
  React.useEffect(() => look(), [target, following])
  React.useEffect(() => {
    window.addEventListener("scroll", look, { capture: true, passive: true })
    return () => window.removeEventListener("scroll", look, { capture: true })
  }, [])

  // The clip under a pointer or with the focus, unless a control inside it is meant.
  const clipAt = (from: EventTarget) => {
    const el = (from as HTMLElement).closest<HTMLElement>(`[data-clip], ${controls}`)
    return el?.dataset.clip === undefined ? undefined : el.id
  }
  const point = (id: string | undefined, pressed: boolean) => {
    if (id !== at?.id || pressed !== (at?.pressed ?? false)) setAt(id ? { id, pressed } : undefined)
  }

  return (
    <div ref={root} data-slot="read-along" className={cn("relative", className)} {...props}>
      <div
        ref={page}
        className="**:data-clip:cursor-pointer **:data-clip:outline-offset-4 **:data-clip:outline-ring **:data-clip:not-focus-visible:outline-none **:data-clip:focus-visible:outline-(length:--size-focus)"
        onPointerOver={(event) => event.pointerType === "mouse" && point(clipAt(event.target), false)}
        onPointerLeave={() => setAt(undefined)}
        onPointerDown={(event) => point(clipAt(event.target), true)}
        onPointerUp={(event) => point(event.pointerType === "mouse" ? clipAt(event.target) : undefined, false)}
        onPointerCancel={() => setAt(undefined)}
        onClick={(event) => {
          const id = clipAt(event.target)
          if (id && window.getSelection()?.isCollapsed !== false) onPlayFrom?.(id)
        }}
        onKeyDown={(event) => {
          const el = event.target as HTMLElement
          if (event.key !== "Enter" || el.dataset.clip === undefined) return
          event.preventDefault()
          onPlayFrom?.(el.id)
        }}
      >
        {children}
      </div>
      <div aria-hidden="true" data-slot="read-along-marks" className="pointer-events-none absolute inset-0">
        {marks.said.map((box, i) => (
          <span key={`${current} ${i}`} style={box} className="absolute animate-in rounded-md bg-foreground/10 duration-quick fade-in motion-reduce:animate-none forced-colors:outline" />
        ))}
        {marks.word.map((box, i) => (
          <span key={i} style={box} className="absolute rounded-md bg-foreground/12 forced-colors:outline-2" />
        ))}
        {marks.at.map((box, i) => (
          <span key={i} style={box} className={cn("absolute rounded-md", at?.pressed ? "bg-foreground/10" : "bg-foreground/5")} />
        ))}
      </div>
      {pressable && <span id={hintId} hidden>{hint}</span>}
    </div>
  )
}

type ReadAlongLine = {
  id: string
  // The exact words. The other language in a span with lang: it takes the medium weight.
  content: React.ReactNode
  // Your Turn in its line size, in place of words.
  turn?: boolean
}

// The teacher's exact words, a line for each clip. What has been said steps
// back; what is being said is marked by the Read Along around it.
function ReadAlongTranscript({ lines, current, className, ...props }: Omit<React.ComponentProps<"ol">, "children"> & { lines: ReadAlongLine[]; current?: string }) {
  const at = lines.findIndex((line) => line.id === current)
  return (
    <ol data-slot="read-along-transcript" className={cn("flex flex-col gap-5 text-[length:var(--text-body)] leading-(--text-body--line-height) [&_[lang]]:font-medium", className)} {...props}>
      {lines.map((line, i) => (
        <li key={line.id} data-state={i < at ? "said" : i === at ? "current" : "waiting"} className="text-foreground transition-colors duration-quick data-[state=said]:text-muted-foreground motion-reduce:transition-none">
          {line.turn ? line.content : <span id={line.id}>{line.content}</span>}
        </li>
      ))}
    </ol>
  )
}

export { ReadAlong, ReadAlongTranscript, type ReadAlongAway, type ReadAlongLine }
