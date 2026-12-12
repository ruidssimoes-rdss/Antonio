"use client"

import * as React from "react"

import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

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

const sentence = "A system built for cohesion with"

// Opacity and soft focus by distance from the active word. Further than
// three is hidden.
const fade = [1, 0.45, 0.25, 0.1]
const blur = [0, 1.2, 2.4, 3.6]
const every = 2200

// Offset of word i from the active word, in -4..3 for eight words.
function offsetOf(i: number, active: number) {
  const n = words.length
  let o = (((i - active) % n) + n) % n
  if (o > n / 2 - 1) o -= n
  return o
}

// Each word is two spans: the outer one takes the fade and the blur, the
// inner one the turn of the drum. A filter runs before its own element's
// transform, so a blur on the turned span was squashed with it, and on the
// outer words its soft edge was cut down to a sliver. On the outer span the
// blur runs on the turned word as it is seen. The perspective is in the
// transform (the box's 600px, seen from the box's middle, as before), since
// a filtered span flattens the 3D of what is inside it.
function place(el: HTMLElement, offset: number, focus = true) {
  const distance = Math.abs(offset)
  const turn = el.firstElementChild as HTMLElement | null
  if (turn) turn.style.transform = `perspective(600px) translateY(calc(var(--lh) * 1.1 * ${offset})) rotateX(${-24 * offset}deg)`
  el.style.opacity = String(distance <= 3 ? fade[distance] : 0)
  el.style.filter = focus ? `blur(${blur[Math.min(distance, 3)]}px)` : ""
  el.toggleAttribute("data-active", offset === 0)
}

function setTransition(el: HTMLElement, value: string) {
  el.style.transition = value
  const turn = el.firstElementChild as HTMLElement | null
  if (turn) turn.style.transition = value
}

// "A system built for cohesion with" and a drum of words that rolls one word
// every 2.2s, paused off screen and in a hidden tab. The timer only touches the drum's own elements through refs,
// so nothing else on the page re-renders. The drum pauses while hovered.
// Words further from the active one sit softer, up to a 3.6px blur.
// With reduced motion only the active word shows, nothing moves, no blur.
// Screen readers get one plain sentence instead.
// From lg the drum sits on the sentence's line; below lg, or when the line
// does not fit, it drops into its own block under the sentence.
// children (the landing's buttons) sit under the drum, level with its words,
// as far below the drum's faded words as the sentence sits above them when
// the drum has its own block: 4.3 lines below the active word. Their row is
// 0 wide, so it never decides whether the drum fits on the sentence's line.
function WordDrum({ children }: { children?: React.ReactNode }) {
  const items = React.useRef<(HTMLSpanElement | null)[]>([])
  const spoken = React.useRef<HTMLParagraphElement>(null)
  const box = React.useRef<HTMLSpanElement>(null)
  const line = React.useRef<HTMLSpanElement>(null)
  const [wrapped, setWrapped] = React.useState(false)

  // Wrapped when the drum box falls below the sentence's first line.
  React.useEffect(() => {
    const drum = box.current
    const text = line.current
    const root = drum?.parentElement
    if (!drum || !text || !root) return
    const check = () => setWrapped(drum.offsetTop > text.offsetTop + 1)
    const resize = new ResizeObserver(check)
    resize.observe(root)
    return () => resize.disconnect()
  }, [])

  React.useEffect(() => {
    const drum = box.current
    if (!drum) return
    const reduced = prefersReducedMotion(drum)
    let active = 0
    let hovering = false

    function render(previous?: number) {
      items.current.forEach((el, i) => {
        if (!el) return
        const offset = offsetOf(i, active)
        // A word that wraps from the top to the bottom jumps there unseen,
        // one step below, then slides in like the rest.
        if (previous !== undefined && offset - offsetOf(i, previous) > 1) {
          setTransition(el, "none")
          place(el, offset + 1)
          void el.offsetHeight
          setTransition(el, "")
        }
        place(el, reduced && offset !== 0 ? 4 : offset, !reduced)
      })
      if (spoken.current) spoken.current.textContent = `${sentence} ${words[active]}.`
    }

    render()
    if (reduced) return

    // Like every loop: it stops off screen and in a hidden tab.
    let inView = true
    const viewWatch = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
    })
    viewWatch.observe(drum)
    const timer = window.setInterval(() => {
      if (hovering || !inView || document.hidden) return
      const previous = active
      active = (active + 1) % words.length
      render(previous)
    }, every)
    const onEnter = () => (hovering = true)
    const onLeave = () => (hovering = false)
    drum.addEventListener("pointerenter", onEnter)
    drum.addEventListener("pointerleave", onLeave)
    return () => {
      window.clearInterval(timer)
      viewWatch.disconnect()
      drum.removeEventListener("pointerenter", onEnter)
      drum.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  return (
    <div
      data-wrapped={wrapped || undefined}
      className="group/drum flex flex-col text-2xl leading-7 tracking-[-0.02em] [--lh:--spacing(7)] sm:text-display sm:[--lh:--spacing(9)] lg:flex-row lg:flex-wrap lg:gap-x-[0.25em]"
    >
      <p ref={spoken} className="sr-only">
        {sentence} {words[0]}.
      </p>
      <span ref={line} aria-hidden className="text-foreground">
        {sentence}
      </span>
      {/* Below lg, or wrapped: one row of space under the sentence, then
          room for the three faded words above the active one. Under it the
          three faded words below, one row of space, then the buttons. */}
      <div className="flex flex-col items-start max-lg:mt-[calc(var(--lh)*4.3)] group-data-wrapped/drum:mt-[calc(var(--lh)*4.3)]">
        <span ref={box} aria-hidden className="relative inline-grid self-start select-none">
          {/* Invisible copies hold the widest word's width and the baseline. */}
          {words.map((word) => (
            <span key={word} className="invisible col-start-1 row-start-1 whitespace-nowrap">
              {word}
            </span>
          ))}
          {/* The mask: three lines above and below the box, 16px either side
              for the blur. The third word out, turned almost flat, left a faint
              line above and below the drum; the mask fades to nothing before
              it, so the drum ends in the page background. */}
          <span className="pointer-events-none absolute -inset-x-4 top-[calc(var(--lh)*-3)] bottom-[calc(var(--lh)*-3)] [mask-image:linear-gradient(to_bottom,transparent_calc(var(--lh)*0.4),black_calc(var(--lh)*0.9),black_calc(100%_-_var(--lh)*0.9),transparent_calc(100%_-_var(--lh)*0.4))]">
            {words.map((word, i) => (
              <span
                key={`${word}-drum`}
                ref={(el) => {
                  items.current[i] = el
                }}
                data-active={i === 0 || undefined}
                style={{ opacity: i === 0 ? 1 : 0 }}
                className="pointer-events-auto absolute inset-x-4 top-[calc(var(--lh)*3)] whitespace-nowrap text-muted-foreground transition-[opacity,filter] duration-700 ease-drum data-active:text-foreground motion-reduce:transition-none"
              >
                {/* Full box width, turning about its middle: the same point the
                    box's perspective used to look from. */}
                <span className="block origin-center transition-transform duration-700 ease-drum motion-reduce:transition-none">
                  {word}
                </span>
              </span>
            ))}
          </span>
        </span>
        {children && (
          <div className="mt-[calc(var(--lh)*4.3)] flex w-0 gap-4 tracking-normal *:shrink-0">{children}</div>
        )}
      </div>
    </div>
  )
}

export { WordDrum }
