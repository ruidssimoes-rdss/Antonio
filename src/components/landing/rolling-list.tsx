"use client"

import * as React from "react"
import { cn } from "cn"

const words = [
  "Command menu",
  "Buttons",
  "Day & Night",
  "Forms",
  "Data display",
  "Any space",
  "Selection",
  "Any interface",
]

// Fade by distance from the active word. Distance 5 is the hidden row that
// slides in or out at the edge.
const fade = [
  "text-foreground",
  "text-muted-foreground opacity-90",
  "text-muted-foreground opacity-75",
  "text-muted-foreground opacity-50",
  "text-muted-foreground opacity-25",
  "text-muted-foreground opacity-0",
]

const autoplayEvery = 2400
const resumeAfter = 1200
const wheelStep = 60
const wheelQuiet = 200

function wrap(n: number) {
  return ((n % words.length) + words.length) % words.length
}

// "A system built for cohesion with" and a wrapping list of words. The row
// pitch comes from --pitch, set by the parent. The list position is an
// unbounded counter so every row keeps its key while it slides.
// The list steps on its own every 2.4s, and pauses while the pointer is over
// the left column (the nearest [data-landing-column]), while the list has
// focus, and while a dialog (the command palette) is open.
function RollingList() {
  const id = React.useId()
  const [position, setPosition] = React.useState(0)
  const [wrapped, setWrapped] = React.useState(false)
  const ref = React.useRef<HTMLDivElement>(null)
  const sentence = React.useRef<HTMLParagraphElement>(null)

  // When the sentence does not fit beside the list, the list wraps below it
  // and its faded rows move into margins of their own, as on a phone.
  React.useEffect(() => {
    const list = ref.current
    const text = sentence.current
    const root = list?.parentElement
    if (!list || !text || !root) return
    const check = () => setWrapped(list.offsetTop > text.offsetTop + 1)
    const resize = new ResizeObserver(check)
    resize.observe(root)
    return () => resize.disconnect()
  }, [])

  React.useEffect(() => {
    const list = ref.current
    if (!list) return
    const column = list.closest<HTMLElement>("[data-landing-column]") ?? list
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")

    // Scroll: one word per 60px of accumulated delta. The remainder resets
    // after 200ms without a wheel event. While the page fits the window the
    // whole column listens; once it scrolls only the list does, so the page
    // can still scroll.
    let delta = 0
    let quiet = 0
    function onWheel(event: WheelEvent) {
      const fits = document.documentElement.scrollHeight <= window.innerHeight
      if (!fits && !list?.contains(event.target as Node)) return
      event.preventDefault()
      const lines = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 400 : 1
      delta += event.deltaY * lines
      const steps = Math.trunc(delta / wheelStep)
      if (steps) {
        delta -= steps * wheelStep
        setPosition((p) => p + steps)
      }
      window.clearTimeout(quiet)
      quiet = window.setTimeout(() => (delta = 0), wheelQuiet)
    }

    // Autoplay. timer is 0 whenever nothing is scheduled.
    let hovering = false
    let timer = 0
    const paused = () =>
      hovering || document.activeElement === list || document.querySelector('[data-slot="dialog-content"]') !== null

    function stop() {
      window.clearTimeout(timer)
      timer = 0
    }
    function schedule(delay: number) {
      stop()
      if (reduce.matches) return
      timer = window.setTimeout(() => {
        timer = 0
        if (paused()) return
        setPosition((p) => p + 1)
        schedule(autoplayEvery)
      }, delay)
    }

    function onEnter() {
      hovering = true
      stop()
    }
    function onLeave() {
      hovering = false
      schedule(resumeAfter)
    }
    function onBlur() {
      if (!hovering) schedule(autoplayEvery)
    }

    // The palette can open and close without the pointer moving (Cmd+K), so
    // a slow check restarts autoplay once nothing holds it.
    const watch = window.setInterval(() => {
      if (!timer && !paused()) schedule(autoplayEvery)
    }, 600)

    column.addEventListener("wheel", onWheel, { passive: false })
    column.addEventListener("pointerenter", onEnter)
    column.addEventListener("pointerleave", onLeave)
    list.addEventListener("focus", stop)
    list.addEventListener("blur", onBlur)
    schedule(autoplayEvery)

    return () => {
      stop()
      window.clearTimeout(quiet)
      window.clearInterval(watch)
      column.removeEventListener("wheel", onWheel)
      column.removeEventListener("pointerenter", onEnter)
      column.removeEventListener("pointerleave", onLeave)
      list.removeEventListener("focus", stop)
      list.removeEventListener("blur", onBlur)
    }
  }, [])

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowDown") {
      event.preventDefault()
      setPosition((p) => p + 1)
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      setPosition((p) => p - 1)
    }
  }

  const rows = []
  for (let offset = -5; offset <= 5; offset++) {
    const n = position + offset
    const distance = Math.abs(offset)
    const visible = distance <= 4
    rows.push(
      <div
        key={n}
        id={`${id}-${n}`}
        role={visible ? "option" : undefined}
        aria-selected={visible ? offset === 0 : undefined}
        aria-hidden={visible ? undefined : true}
        onClick={visible ? () => setPosition(n) : undefined}
        style={{ transform: `translateY(calc(var(--pitch) * ${offset}))` }}
        className={cn(
          "absolute top-0 left-0 whitespace-nowrap transition-[transform,opacity,color] duration-300 ease-out motion-reduce:transition-none",
          visible ? "cursor-default" : "pointer-events-none",
          fade[distance]
        )}
      >
        {words[wrap(n)]}
      </div>
    )
  }

  return (
    // Side by side, the four faded rows above and below the list overflow
    // the block, so its top is the active line. Once wrapped (or on a
    // phone) the list keeps them as margin, clear of the sentence.
    <div
      data-wrapped={wrapped || undefined}
      className="group/roll flex flex-col text-2xl leading-7 tracking-[-0.02em] sm:flex-row sm:flex-wrap sm:gap-x-[0.25em] sm:text-[32px] sm:leading-9"
    >
      <p ref={sentence} className="text-foreground">
        A system built for cohesion with
      </p>
      <div
        ref={ref}
        tabIndex={0}
        role="listbox"
        aria-label="What António covers"
        aria-activedescendant={`${id}-${position}`}
        className="relative inline-grid self-start rounded-md outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 max-sm:my-[calc(var(--pitch)*4)] group-data-wrapped/roll:my-[calc(var(--pitch)*4)]"
        onKeyDown={onKeyDown}
      >
        {/* Holds the width of the longest word. */}
        {words.map((word) => (
          <span key={word} aria-hidden className="invisible col-start-1 row-start-1 whitespace-nowrap">
            {word}
          </span>
        ))}
        {rows}
      </div>
    </div>
  )
}

export { RollingList }
