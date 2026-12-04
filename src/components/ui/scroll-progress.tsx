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
// only reads alpha, so any opaque token does for the solid part.
function edgeFade({ overflow, atStart, atEnd }: TickState): CSSProperties | undefined {
  if (!overflow) return undefined
  const top = atStart ? "var(--foreground) 0" : `transparent 0, var(--foreground) ${fade}px`
  const bottom = atEnd ? "var(--foreground) 100%" : `var(--foreground) calc(100% - ${fade}px), transparent 100%`
  const image = `linear-gradient(to bottom, ${top}, ${bottom})`
  return { maskImage: image, WebkitMaskImage: image }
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

// The ticks for an element that scrolls, placed by the caller: inside a
// positioned box that holds the element. Nothing shows while it fits.
function ScrollTicks({ target, axis = "y", className }: { target: HTMLElement | null; axis?: Axis; className?: string }) {
  const { state, visible } = useScrollTicks(target, axis)
  if (!state.overflow) return null
  return <Ticks count={state.count} index={state.index} visible={visible} axis={axis} className={className} />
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
  ...props
}: ComponentProps<"div"> & { viewportRef?: Ref<HTMLDivElement>; gutter?: boolean; ticks?: boolean }) {
  const [viewport, setViewport] = useState<HTMLDivElement | null>(null)
  const { state, visible } = useScrollTicks(viewport)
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
        style={edgeFade(state)}
        // gutter: while it overflows, 12 clear on the ticks' side, as Scroll Area.
        className={cn(
          "min-h-0 flex-1 overflow-auto outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          gutter && state.overflow && "pe-3"
        )}
      >
        {children}
      </div>
      {ticks && state.overflow && (
        <Ticks
          count={state.count}
          index={state.index}
          visible={visible}
          className="absolute top-1/2 right-1 -translate-y-1/2"
        />
      )}
    </div>
  )
}

// Edge ticks, the scroll's waveform (Rui's frame and idea, 4 Dec): a column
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

function ScrollEdge({ target, corner, className }: { target: HTMLElement | null; corner?: string; className?: string }) {
  const [overflow, setOverflow] = useState(false)
  const [radius, setRadius] = useState(0)
  const [height, setHeight] = useState(0)
  const box = useRef<HTMLDivElement>(null)

  // Whether the list overflows, and the box's height (the number of ticks).
  useEffect(() => {
    if (!target) return
    const update = () => setOverflow(target.scrollHeight - target.clientHeight > 1)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(target)
    for (const child of target.children) observer.observe(child)
    return () => observer.disconnect()
  }, [target])

  useEffect(() => {
    const element = box.current
    if (!element) return
    const observer = new ResizeObserver(() => setHeight(element.clientHeight))
    observer.observe(element)
    setHeight(element.clientHeight)
    return () => observer.disconnect()
  }, [overflow])

  const count = overflow && height > edgeTick ? Math.floor((height - edgeTick) / edgePitch) + 1 : 0

  // The corner's radius in pixels, read from the theme.
  useEffect(() => {
    const element = box.current
    if (!element || !corner) return
    const value = getComputedStyle(element).getPropertyValue("--edge-corner").trim()
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
    const px = value.endsWith("rem") ? parseFloat(value) * rem : parseFloat(value)
    setRadius(Number.isFinite(px) ? px : 0)
  }, [corner, overflow])

  // The wave: energy from the scroll's speed, a bell at the reader's place.
  useEffect(() => {
    const element = box.current
    if (!target || !element || count === 0) return
    const ticks = [...element.children] as HTMLElement[]
    const widths = ticks.map(() => 0)
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let last = target.scrollTop
    let energy = 0
    let frame = 0
    let running = false

    const draw = (time: number) => {
      const range = target.scrollHeight - target.clientHeight
      const place = range > 1 ? (target.scrollTop / range) * (count - 1) : 0
      energy = reduced ? (energy > 0.05 ? energy * edgeDecay : 0) : energy * edgeDecay
      if (energy < 0.001) energy = 0
      let moving = energy > 0
      for (let i = 0; i < count; i++) {
        const distance = i - place
        const bell = Math.exp(-(distance * distance) / (2 * edgeSpread * edgeSpread))
        const ripple = reduced ? 0 : Math.sin(time * 0.025 + i * 0.8) * edgeRipple * bell * energy
        const goal = Math.min(edgeCap, Math.max(0, bell * edgeWidest * Math.min(1, energy) + ripple))
        widths[i] = reduced ? goal : widths[i] + (goal - widths[i]) * edgeEase
        if (widths[i] < 0.05) widths[i] = 0
        else moving = true
        ticks[i].style.width = `${widths[i].toFixed(2)}px`
      }
      if (moving) frame = requestAnimationFrame(draw)
      else running = false
    }

    const onScroll = () => {
      const now = target.scrollTop
      energy = Math.min(1.5, energy + Math.abs(now - last) * edgeGain)
      last = now
      if (!running) {
        running = true
        frame = requestAnimationFrame(draw)
      }
    }
    target.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      target.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [target, count])

  if (!overflow) return null
  return (
    <div
      ref={box}
      aria-hidden="true"
      data-slot="scroll-progress-edge"
      style={corner ? ({ "--edge-corner": corner } as CSSProperties) : undefined}
      className={cn("pointer-events-none flex flex-col items-end justify-between", className)}
    >
      {Array.from({ length: count }, (_, i) => {
        // The tick's centre, from the top edge and from the bottom one.
        const step = count > 1 ? (height - edgeTick) / (count - 1) : 0
        const fromTop = i * step + edgeTick / 2
        const top = cornerTurn(fromTop, radius)
        const bottom = cornerTurn(height - fromTop, radius)
        const turn = top ?? bottom
        const transform = turn
          ? `translateX(${turn.inset.toFixed(2)}px) rotate(${(top ? turn.angle : -turn.angle).toFixed(1)}deg)`
          : undefined
        return (
          <span
            key={i}
            style={transform ? { transform, transformOrigin: "right center" } : undefined}
            className="h-0.75 w-0 shrink-0 rounded-full bg-muted-foreground/40"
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

export { ScrollProgress, ScrollTicks, ScrollEdge, PageScrollProgress, rippleDelay }
