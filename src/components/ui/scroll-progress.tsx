"use client"

import { useCallback, useEffect, useRef, useState, type ComponentProps, type CSSProperties } from "react"
import { cn } from "cn"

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

type Metrics = { height: number; scrollHeight: number; scrollTop: number }

type TickState = { overflow: boolean; count: number; index: number; atTop: boolean; atBottom: boolean }

const resting: TickState = { overflow: false, count: 0, index: 0, atTop: true, atBottom: true }

// 30 ticks on a 13px pitch; a shorter area gets as many as fit with 20px clear
// top and bottom.
function measure({ height, scrollHeight, scrollTop }: Metrics): TickState {
  const range = scrollHeight - height
  if (range <= 1) return resting
  const count = Math.max(0, Math.min(maxTicks, Math.floor((height - 2 * clear - tickHeight) / pitch) + 1))
  const progress = Math.min(1, Math.max(0, scrollTop / range))
  return {
    overflow: true,
    count,
    index: Math.round(progress * (count - 1)),
    atTop: scrollTop <= 1,
    atBottom: scrollTop >= range - 1,
  }
}

function same(a: TickState, b: TickState) {
  return (
    a.overflow === b.overflow &&
    a.count === b.count &&
    a.index === b.index &&
    a.atTop === b.atTop &&
    a.atBottom === b.atBottom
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
function tickClass(distance: number) {
  if (distance === 0) return "w-3.5 bg-foreground"
  if (distance === 1) return "w-2.5 bg-muted-foreground/60"
  return "w-[7px] bg-muted-foreground/60"
}

// Ripple: ticks arrive from where the user is, 20ms per step outward, and
// leave from the far ends inward. The delay rides on the same render as the
// change, so it is in place when the fade starts.
const rippleStep = 20

function rippleDelay(distance: number, farthest: number, visible: boolean) {
  return `${(visible ? distance : farthest - distance) * rippleStep}ms`
}

// Right aligned, so the current tick grows to the left.
function Ticks({ count, index, visible, className }: { count: number; index: number; visible: boolean; className?: string }) {
  const farthest = Math.max(index, count - 1 - index)
  return (
    <div
      aria-hidden="true"
      data-slot="scroll-progress-ticks"
      className={cn("pointer-events-none flex flex-col items-end gap-[11px]", className)}
    >
      {Array.from({ length: count }, (_, i) => {
        const distance = Math.abs(i - index)
        return (
          <span
            key={i}
            style={{ transitionDelay: rippleDelay(distance, farthest, visible) }}
            className={cn(
              "h-0.5 rounded-full transition-opacity motion-reduce:transition-none",
              visible ? "opacity-100 duration-150" : "opacity-0 duration-300",
              tickClass(distance)
            )}
          />
        )
      })}
    </div>
  )
}

// Where content carries on past an edge, that edge fades over 64px. The mask
// only reads alpha, so any opaque token does for the solid part.
function edgeFade({ overflow, atTop, atBottom }: TickState): CSSProperties | undefined {
  if (!overflow) return undefined
  const top = atTop ? "var(--foreground) 0" : `transparent 0, var(--foreground) ${fade}px`
  const bottom = atBottom ? "var(--foreground) 100%" : `var(--foreground) calc(100% - ${fade}px), transparent 100%`
  const image = `linear-gradient(to bottom, ${top}, ${bottom})`
  return { maskImage: image, WebkitMaskImage: image }
}

// Wraps any scrolling area. className and props go on the outer box, which
// takes the size; the scroll container inside fills it.
function ScrollProgress({ className, children, onPointerEnter, onPointerLeave, ...props }: ComponentProps<"div">) {
  const viewport = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<TickState>(resting)
  const { visible, scrolled, enter, leave } = useTickVisibility()

  const update = useCallback(() => {
    const el = viewport.current
    if (!el) return
    const next = measure({ height: el.clientHeight, scrollHeight: el.scrollHeight, scrollTop: el.scrollTop })
    setState((prev) => (same(prev, next) ? prev : next))
  }, [])

  useEffect(() => {
    const el = viewport.current
    if (!el) return
    const resize = new ResizeObserver(update)
    const observe = () => {
      resize.disconnect()
      resize.observe(el)
      for (const child of el.children) resize.observe(child)
      update()
    }
    observe()
    const mutation = new MutationObserver(observe)
    mutation.observe(el, { childList: true })
    return () => {
      resize.disconnect()
      mutation.disconnect()
    }
  }, [update])

  return (
    <div
      data-slot="scroll-progress"
      className={cn("relative flex min-h-0 flex-col", className)}
      onPointerEnter={(event) => {
        enter()
        onPointerEnter?.(event)
      }}
      onPointerLeave={(event) => {
        leave()
        onPointerLeave?.(event)
      }}
      {...props}
    >
      <div
        ref={viewport}
        data-slot="scroll-progress-viewport"
        onScroll={() => {
          update()
          scrolled()
        }}
        style={edgeFade(state)}
        className="min-h-0 flex-1 overflow-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      {state.overflow && (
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

// The same ticks for the page, fixed to the right edge of the window. The
// whole window is the area, so they show on scroll only.
function PageScrollProgress() {
  const [state, setState] = useState<TickState>(resting)
  const { visible, scrolled } = useTickVisibility()

  useEffect(() => {
    const update = () => {
      const root = document.documentElement
      const next = measure({ height: window.innerHeight, scrollHeight: root.scrollHeight, scrollTop: window.scrollY })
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

export { ScrollProgress, PageScrollProgress, rippleDelay }
