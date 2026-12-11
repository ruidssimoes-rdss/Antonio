"use client"

import { useCallback, useEffect, useRef, useState, type ComponentProps, type CSSProperties, type Ref } from "react"
import { cn } from "cn"
import { useMergedRefs } from "@/components/ui/use-genie"

// Scroll Progress: a scroll area whose scrollbar is a column of ticks on the
// right edge. Not a shadcn piece. The ticks show only when the content
// overflows, fade in on scroll or pointer enter, and fade out once the
// pointer has left and the last scroll is 800ms old.

const pitch = 13
const maxTicks = 30
const clear = 20
const tickHeight = 2
const fade = 64
const hideAfter = 800

type Axis = "x" | "y"

type Metrics = { size: number; scrollSize: number; scroll: number }

type TickState = { overflow: boolean; count: number; index: number; atStart: boolean; atEnd: boolean }

const resting: TickState = { overflow: false, count: 0, index: 0, atStart: true, atEnd: true }

// 30 ticks on a 13px pitch; a shorter area gets as many as fit with 20px clear
// at both ends.
function measure({ size, scrollSize, scroll }: Metrics): TickState {
  const range = scrollSize - size
  if (range <= 1) return resting
  const count = Math.max(0, Math.min(maxTicks, Math.floor((size - 2 * clear - tickHeight) / pitch) + 1))
  const progress = Math.min(1, Math.max(0, scroll / range))
  return {
    overflow: true,
    count,
    index: Math.round(progress * (count - 1)),
    atStart: scroll <= 1,
    atEnd: scroll >= range - 1,
  }
}

function metricsOf(el: HTMLElement, axis: Axis): Metrics {
  return axis === "y"
    ? { size: el.clientHeight, scrollSize: el.scrollHeight, scroll: el.scrollTop }
    : { size: el.clientWidth, scrollSize: el.scrollWidth, scroll: Math.abs(el.scrollLeft) }
}

function same(a: TickState, b: TickState) {
  return (
    a.overflow === b.overflow &&
    a.count === b.count &&
    a.index === b.index &&
    a.atStart === b.atStart &&
    a.atEnd === b.atEnd
  )
}

// Starts hidden, so nothing flashes on load.
function useTickVisibility() {
  const [visible, setVisible] = useState(false)
  const hovered = useRef(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const scrolled = useCallback(() => {
    setVisible(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      timer.current = undefined
      if (!hovered.current) setVisible(false)
    }, hideAfter)
  }, [])

  const enter = useCallback(() => {
    hovered.current = true
    setVisible(true)
  }, [])

  const leave = useCallback(() => {
    hovered.current = false
    if (timer.current === undefined) setVisible(false)
  }, [])

  return { visible, scrolled, enter, leave }
}

// Graded peak: the current tick 14px, its neighbours 10px, the rest 7px.
// Across a vertical area the ticks are wide; along a horizontal one, tall.
function tickClass(distance: number, axis: Axis) {
  const tone = distance === 0 ? "bg-foreground" : "bg-muted-foreground/60"
  if (axis === "x") return cn("w-0.5", distance === 0 ? "h-3.5" : distance === 1 ? "h-2.5" : "h-1.75", tone)
  return cn("h-0.5", distance === 0 ? "w-3.5" : distance === 1 ? "w-2.5" : "w-1.75", tone)
}

// Ripple: ticks arrive from where the user is, 20ms per step outward, and
// leave from the far ends inward. The delay rides on the same render as the
// change, so it is in place when the fade starts.
const rippleStep = 20

function rippleDelay(distance: number, farthest: number, visible: boolean) {
  return `${(visible ? distance : farthest - distance) * rippleStep}ms`
}

// Vertical ticks are right aligned, so the current tick grows to the left;
// horizontal ones sit on the bottom edge and grow upward.
function Ticks({
  count,
  index,
  visible,
  axis = "y",
  className,
}: {
  count: number
  index: number
  visible: boolean
  axis?: Axis
  className?: string
}) {
  const farthest = Math.max(index, count - 1 - index)
  return (
    <div
      aria-hidden="true"
      data-slot="scroll-progress-ticks"
      className={cn(
        "pointer-events-none flex gap-2.75",
        axis === "y" ? "flex-col items-end" : "flex-row items-end",
        className
      )}
    >
      {Array.from({ length: count }, (_, i) => {
        const distance = Math.abs(i - index)
        return (
          <span
            key={i}
            style={{ transitionDelay: rippleDelay(distance, farthest, visible) }}
            className={cn(
              "rounded-full transition-opacity motion-reduce:transition-none",
              visible ? "opacity-100 duration-quick" : "opacity-0 duration-move",
              tickClass(distance, axis)
            )}
          />
        )
      })}
    </div>
  )
}

// Where content carries on past an edge, that edge fades over 64px. The mask
// only reads alpha, so any opaque token does for the solid part. A row pinned
// to that edge (a sticky table head, a totals row) stays solid: the fade
// starts just inside it, so only the rows scrolling under it fade.
type Pins = { top: number; bottom: number }

const unpinned: Pins = { top: 0, bottom: 0 }

function edgeFade({ overflow, atStart, atEnd }: TickState, pins: Pins = unpinned): CSSProperties | undefined {
  if (!overflow) return undefined
  const solid = "var(--foreground)"
  const top = atStart
    ? `${solid} 0`
    : pins.top > 0
      ? `${solid} 0, ${solid} ${pins.top}px, transparent ${pins.top}px, ${solid} ${pins.top + fade}px`
      : `transparent 0, ${solid} ${fade}px`
  const bottom = atEnd
    ? `${solid} 100%`
    : pins.bottom > 0
      ? `${solid} calc(100% - ${pins.bottom + fade}px), transparent calc(100% - ${pins.bottom}px), ${solid} calc(100% - ${pins.bottom}px), ${solid} 100%`
      : `${solid} calc(100% - ${fade}px), transparent 100%`
  const image = `linear-gradient(to bottom, ${top}, ${bottom})`
  return { maskImage: image, WebkitMaskImage: image }
}

// What is pinned to the area's top and bottom edges right now: sticky table
// heads and footers, anything with the sticky class and anything marked
// data-pin, measured while it sits in an edge's 64px. A row stuck sideways (a
// pinned first column) has no top or bottom and is left out.
const pinSelector = "thead, tfoot, .sticky, [data-pin]"

function measurePins(el: HTMLElement): Pins {
  const box = el.getBoundingClientRect()
  let top = 0
  let bottom = 0
  for (const node of el.querySelectorAll<HTMLElement>(pinSelector)) {
    const style = getComputedStyle(node)
    if (style.position !== "sticky") continue
    const rect = node.getBoundingClientRect()
    if (rect.height === 0) continue
    if (style.top !== "auto" && rect.top < box.top + fade && rect.bottom > box.top)
      top = Math.max(top, Math.round(rect.bottom - box.top))
    if (style.bottom !== "auto" && rect.bottom > box.bottom - fade && rect.top < box.bottom)
      bottom = Math.max(bottom, Math.round(box.bottom - rect.top))
  }
  return { top, bottom }
}

function usePins(el: HTMLElement | null, state: TickState) {
  const [pins, setPins] = useState<Pins>(unpinned)
  useEffect(() => {
    // While it fits there is no fade, so the pins are not read.
    if (!el || !state.overflow) return
    const update = () => {
      const next = measurePins(el)
      setPins((prev) => (prev.top === next.top && prev.bottom === next.bottom ? prev : next))
    }
    update()
    el.addEventListener("scroll", update, { passive: true })
    return () => el.removeEventListener("scroll", update)
  }, [el, state])
  return pins
}

// Ticks for any element that scrolls: pass the element, get its state and
// whether the ticks show. Listens to its scroll, its size and its children's
// size, and to the pointer entering and leaving it.
function useScrollTicks(el: HTMLElement | null, axis: Axis = "y") {
  const [state, setState] = useState<TickState>(resting)
  const { visible, scrolled, enter, leave } = useTickVisibility()

  useEffect(() => {
    if (!el) return
    // data-overflowing on the element lets it make room for the ticks.
    const update = () => {
      const next = measure(metricsOf(el, axis))
      el.toggleAttribute("data-overflowing", next.overflow)
      setState((prev) => (same(prev, next) ? prev : next))
    }
    const onScroll = () => {
      update()
      scrolled()
    }
    // A size change is measured on the next frame: data-overflowing changes
    // the padding, which would resize what is observed inside the same
    // callback, a loop Safari reports as an error.
    let frame = 0
    const resize = new ResizeObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    })
    const observe = () => {
      resize.disconnect()
      resize.observe(el)
      for (const child of el.children) resize.observe(child)
      update()
    }
    observe()
    const mutation = new MutationObserver(observe)
    mutation.observe(el, { childList: true })
    el.addEventListener("scroll", onScroll, { passive: true })
    el.addEventListener("pointerenter", enter)
    el.addEventListener("pointerleave", leave)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      mutation.disconnect()
      el.removeAttribute("data-overflowing")
      el.removeEventListener("scroll", onScroll)
      el.removeEventListener("pointerenter", enter)
      el.removeEventListener("pointerleave", leave)
    }
  }, [el, axis, scrolled, enter, leave])

  return { state, visible }
}

// The waveform scroll for an element that scrolls, placed by the caller
// inside a positioned box that holds the element (the wave, on
// the inner edge: right for y, bottom for x). Nothing shows while it fits.
function ScrollTicks({
  target,
  axis = "y",
  corner,
  corners,
  userOnly,
  className,
}: {
  target: HTMLElement | null
  axis?: Axis
  corner?: string
  corners?: "both" | "end" | "none"
  userOnly?: boolean
  className?: string
}) {
  return (
    <ScrollEdge
      target={target}
      side="inside"
      axis={axis}
      edge={axis === "y" ? "right" : "bottom"}
      corner={corner}
      corners={corners}
      userOnly={userOnly}
      className={className}
    />
  )
}

// Wraps any scrolling area. className and props go on the outer box, which
// takes the size; the scroll container inside fills it. viewportRef reaches
// that scroll container (added), for a page that scrolls itself. gutter
// (added) keeps 12 clear beside the ticks while it overflows, for a list that
// runs to the edge; off unless set.
function ScrollProgress({
  className,
  children,
  viewportRef,
  gutter = false,
  ticks = true,
  corner,
  ...props
}: ComponentProps<"div"> & { viewportRef?: Ref<HTMLDivElement>; gutter?: boolean; ticks?: boolean; corner?: string }) {
  const [viewport, setViewport] = useState<HTMLDivElement | null>(null)
  const { state } = useScrollTicks(viewport)
  const pins = usePins(viewport, state)
  const setRefs = useMergedRefs(setViewport, viewportRef)

  return (
    <div data-slot="scroll-progress" className={cn("relative flex min-h-0 flex-col", className)} {...props}>
      <div
        ref={setRefs}
        data-slot="scroll-progress-viewport"
        // Reachable by Tab while it overflows, so the keys can scroll it. Its
        // focus outline is drawn on the frame (globals.css): the edge fade
        // would hide one drawn here.
        tabIndex={state.overflow ? 0 : undefined}
        style={edgeFade(state, pins)}
        // gutter: while it overflows, 12 clear on the ticks' side, as Scroll Area.
        className={cn(
          "min-h-0 flex-1 overflow-auto outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          gutter && state.overflow && "pe-3"
        )}
      >
        {children}
      </div>
      {/* The waveform scroll on the area's inner right edge (corner: the
          radius of the frame it sits in, when it fills one). */}
      {ticks && (
        <ScrollEdge target={viewport} side="inside" edge="right" corner={corner} className="absolute inset-y-0 right-0 w-1.5" />
      )}
    </div>
  )
}

// Edge ticks, the scroll's waveform: a column
// of ticks the full height of its own box, 3 tall on a 6 pitch, right
// aligned on an edge (App Shell puts it on the panel's left edge, for the
// sidebar's list). At rest they lie flat in the edge. Scrolling sends energy
// into them: the faster the scroll, the more they swell out, in a bell
// around where the reader is in the list, with a quick ripple running
// through it; when the scroll stops the energy decays and they settle flat
// again. Each tick eases toward its target every frame, so fast scrolls
// never stutter. Reduced motion: the bell shows while scrolling, no ripple,
// no easing.
const edgePitch = 6
const edgeTick = 3
// The bell's peak at full energy, and the most a ripple may add to it.
const edgeWidest = 6
const edgeCap = 9
// Inside a frame the wave swells over the frame's own content, so it stays
// smaller: 4 at full energy, 5 at most. Such a frame keeps 12 clear on the
// wave's side while it overflows (edgeGutter), so the wave never touches a
// check, a shortcut or a figure.
const insideWidest = 4
const insideCap = 5
const edgeGutter = 12
// The bell's spread, in ticks: about 22 ticks show at full energy.
const edgeSpread = 4
// How much one pixel of scroll adds, how fast it fades each frame, how far
// a tick moves toward its target each frame, and the ripple's strength.
const edgeGain = 0.04
const edgeDecay = 0.9
const edgeEase = 0.2
const edgeRipple = 2

// Where the edge it sits on curves into a corner (corner, a CSS length such
// as "var(--radius-lg)"), the end ticks follow the curve: each sits on the
// arc and points out along it, square to the curve.
function cornerTurn(centre: number, radius: number) {
  if (radius <= 0 || centre >= radius) return undefined
  const rise = radius - centre
  const inset = radius - Math.sqrt(radius * radius - rise * rise)
  const angle = (Math.asin(rise / radius) * 180) / Math.PI
  return { inset, angle }
}

function ScrollEdge({
  target,
  corner,
  side = "outside",
  axis = "y",
  edge = axis === "y" ? "left" : "bottom",
  corners = "both",
  userOnly = false,
  className,
}: {
  target: HTMLElement | null
  corner?: string
  // outside: on the outer face of a frame beside the list (the sidebar beside
  // the panel), ticks growing away from the frame. inside: on the inner face
  // of the list's own frame (a menu, a table, a card), growing into it.
  side?: "outside" | "inside"
  // y: a column on a right or left edge for scrolling down; x: a row on the
  // bottom edge for scrolling sideways, ticks growing up.
  axis?: Axis
  // Which edge of the frame it sits on: left or right for y, bottom for x.
  edge?: "left" | "right" | "bottom"
  // Which ends of the edge meet a rounded corner: both, or only the end (a
  // list under a search field meets the frame's corners at the bottom only).
  corners?: "both" | "end" | "none"
  // Only scrolls the reader makes move it (wheel, touch, keys, a drag), not
  // the list's own jumps (a chat landing on a new message).
  userOnly?: boolean
  className?: string
}) {
  const [overflow, setOverflow] = useState(false)
  const [radius, setRadius] = useState(0)
  const [length, setLength] = useState(0)
  const box = useRef<HTMLDivElement>(null)
  const across = axis === "y"

  // Whether the list overflows on this axis, and the box's length.
  useEffect(() => {
    if (!target) return
    // data-overflowing on the list lets its frame keep the gutter (edgeGutter).
    const update = () => {
      const next = across ? target.scrollHeight - target.clientHeight > 1 : target.scrollWidth - target.clientWidth > 1
      if (across) target.toggleAttribute("data-overflowing", next)
      setOverflow(next)
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(target)
    for (const child of target.children) observer.observe(child)
    return () => observer.disconnect()
  }, [target, across])

  useEffect(() => {
    const element = box.current
    if (!element) return
    const measure = () => setLength(across ? element.clientHeight : element.clientWidth)
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    measure()
    return () => observer.disconnect()
  }, [overflow, across])

  const count = overflow && length > edgeTick ? Math.floor((length - edgeTick) / edgePitch) + 1 : 0

  // The corner's radius in pixels, read from the theme.
  useEffect(() => {
    const element = box.current
    if (!element || !corner) return
    // Resolved by the browser (a calc or a var), through a probe's width.
    const probe = document.createElement("span")
    probe.style.cssText = `position:absolute;visibility:hidden;width:${corner}`
    element.appendChild(probe)
    const px = probe.getBoundingClientRect().width
    probe.remove()
    // Inside, the curve is the frame's inner one: its radius less the border.
    setRadius(Number.isFinite(px) ? Math.max(0, px - (side === "inside" ? 1 : 0)) : 0)
  }, [corner, overflow, side])

  // The wave: energy from the scroll's speed, a bell at the reader's place.
  useEffect(() => {
    const element = box.current
    if (!target || !element || count === 0) return
    const ticks = [...element.children] as HTMLElement[]
    const sizes = ticks.map(() => 0)
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const widest = side === "inside" ? insideWidest : edgeWidest
    const cap = side === "inside" ? insideCap : edgeCap
    const position = () => (across ? target.scrollTop : Math.abs(target.scrollLeft))
    // The other axis, so a diagonal swipe only moves the wave of the axis it
    // moves most (one wave at a time in a corner).
    const other = () => (across ? Math.abs(target.scrollLeft) : target.scrollTop)
    const range = () => (across ? target.scrollHeight - target.clientHeight : target.scrollWidth - target.clientWidth)
    let last = position()
    let lastOther = other()
    let touched = 0
    const touch = () => {
      touched = performance.now()
    }
    let energy = 0
    let frame = 0
    let running = false
    let previous = 0

    const draw = (time: number) => {
      // Decay and easing are per 60 Hz frame, scaled by the real frame time,
      // so the wave feels the same at 60, 120 or 144 Hz.
      const frames = previous ? Math.min(4, (time - previous) / 16.67) : 1
      previous = time
      const decay = Math.pow(edgeDecay, frames)
      const ease = 1 - Math.pow(1 - edgeEase, frames)
      const span = range()
      const place = span > 1 ? (position() / span) * (count - 1) : 0
      energy = reduced ? (energy > 0.05 ? energy * decay : 0) : energy * decay
      if (energy < 0.001) energy = 0
      let moving = energy > 0
      for (let i = 0; i < count; i++) {
        const distance = i - place
        const bell = Math.exp(-(distance * distance) / (2 * edgeSpread * edgeSpread))
        const ripple = reduced ? 0 : Math.sin(time * 0.025 + i * 0.8) * edgeRipple * bell * energy
        const goal = Math.min(cap, Math.max(0, bell * widest * Math.min(1, energy) + ripple))
        sizes[i] = reduced ? goal : sizes[i] + (goal - sizes[i]) * ease
        if (sizes[i] < 0.05) sizes[i] = 0
        else moving = true
        ticks[i].style[across ? "width" : "height"] = `${sizes[i].toFixed(2)}px`
      }
      if (moving) frame = requestAnimationFrame(draw)
      else {
        running = false
        previous = 0
      }
    }

    const onScroll = () => {
      const now = position()
      const nowOther = other()
      const moved = Math.abs(now - last)
      const movedOther = Math.abs(nowOther - lastOther)
      last = now
      lastOther = nowOther
      if (moved === 0 || movedOther > moved) return
      if (userOnly && performance.now() - touched > 400) return
      energy = Math.min(1.5, energy + moved * edgeGain)
      if (!running) {
        running = true
        frame = requestAnimationFrame(draw)
      }
    }
    const inputs = ["wheel", "touchmove", "pointerdown", "keydown"] as const
    target.addEventListener("scroll", onScroll, { passive: true })
    for (const name of inputs) target.addEventListener(name, touch, { passive: true })
    return () => {
      target.removeEventListener("scroll", onScroll)
      for (const name of inputs) target.removeEventListener(name, touch)
      cancelAnimationFrame(frame)
    }
  }, [target, count, across, side, userOnly])

  // The way the ticks grow: away from the frame outside, into it inside.
  const grows =
    edge === "bottom" ? (side === "outside" ? "down" : "up") : (edge === "left") === (side === "outside") ? "left" : "right"

  if (!overflow) return null
  return (
    <div
      ref={box}
      aria-hidden="true"
      data-slot="scroll-progress-edge"
      data-side={side}
      className={cn(
        // The ticks' size changes every frame: contained, so the page around
        // (a long table, a list) is never laid out again for it.
        "pointer-events-none flex justify-between contain-layout contain-style",
        across ? "flex-col" : "flex-row",
        grows === "left" || grows === "up" ? "items-end" : "items-start",
        className
      )}
    >
      {Array.from({ length: count }, (_, i) => {
        // The tick's centre, from the start of the edge and from its end.
        const step = count > 1 ? (length - edgeTick) / (count - 1) : 0
        const fromStart = i * step + edgeTick / 2
        const start = corners === "both" ? cornerTurn(fromStart, radius) : undefined
        const end = corners === "none" ? undefined : cornerTurn(length - fromStart, radius)
        const turn = start ?? end
        // Near a corner a tick sits on the arc (the edge moves in toward the
        // frame there) and points square to it, away from the frame outside,
        // into it inside. The turn's direction depends only on the edge.
        let transform: string | undefined
        if (turn) {
          const atStart = start ? 1 : -1
          if (across) {
            const shift = edge === "left" ? turn.inset : -turn.inset
            const turnSign = (edge === "left" ? 1 : -1) * atStart
            transform = `translateX(${shift.toFixed(2)}px) rotate(${(turnSign * turn.angle).toFixed(1)}deg)`
          } else {
            transform = `translateY(${(-turn.inset).toFixed(2)}px) rotate(${(atStart * turn.angle).toFixed(1)}deg)`
          }
        }
        const origin = grows === "left" ? "right center" : grows === "right" ? "left center" : grows === "up" ? "center bottom" : "center top"
        return (
          <span
            key={i}
            style={transform ? { transform, transformOrigin: origin } : undefined}
            className={cn("shrink-0 rounded-full bg-muted-foreground/40", across ? "h-0.75 w-0" : "h-0 w-0.75")}
          />
        )
      })}
    </div>
  )
}

// The same ticks for the page, fixed to the right edge of the window. The
// whole window is the area, so they show on scroll only.
function PageScrollProgress() {
  const [state, setState] = useState<TickState>(resting)
  const { visible, scrolled } = useTickVisibility()

  useEffect(() => {
    const update = () => {
      const root = document.documentElement
      const next = measure({ size: window.innerHeight, scrollSize: root.scrollHeight, scroll: window.scrollY })
      setState((prev) => (same(prev, next) ? prev : next))
    }
    const onScroll = () => {
      update()
      scrolled()
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", update)
    const resize = new ResizeObserver(update)
    resize.observe(document.body)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", update)
      resize.disconnect()
    }
  }, [scrolled])

  if (!state.overflow) return null
  return (
    <Ticks
      count={state.count}
      index={state.index}
      visible={visible}
      className="fixed top-1/2 right-1 z-30 -translate-y-1/2"
    />
  )
}

export { ScrollProgress, ScrollTicks, ScrollEdge, PageScrollProgress, rippleDelay, edgeGutter }
