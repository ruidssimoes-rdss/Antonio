"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { useStageTheme } from "@/components/ui/stage-theme"
import { prefersReducedMotion, useReducedMotionAttribute } from "@/components/ui/use-reduced-motion"

// Tour: a guided walk through a screen, one step at a time. Each step is a
// small card on Popover's paper pointing at a part of the screen, with the
// scrim over the rest and a cut-out around the part it points at. A step
// with no target, or one whose target is missing or hidden (a folded
// sidebar, a phone layout), is a centred step on the plain scrim with the
// Dialog's blur, never a crash.
//
// The card grows from its target as Popover does (0.96 and a fade, 150 on
// the even curve, out in 100); the cut-out moves between targets in 300 on
// the even curve. Reduced motion: fades only. Below 768 the card docks to
// the bottom, above App Shell's dock when there is one (to the top when it
// would cover the target), and the cut-out still marks the target.
//
// The tour stores nothing: the app decides when to show it and remembers
// that it was seen.

type TourSide = "top" | "right" | "bottom" | "left"
type TourAlign = "start" | "center" | "end"

// A step's target: a ref, a selector, or a function that finds the element.
type TourTarget = React.RefObject<Element | null> | string | (() => Element | null)

type TourStep = {
  // What the card points at; none for a centred step (a welcome).
  target?: TourTarget | null
  title: React.ReactNode
  // Rich content: a sentence, a short list, a Kbd.
  body?: React.ReactNode
  // Where the card sits beside the target; it flips when there is no room.
  side?: TourSide
  align?: TourAlign
  // The small line over the title; by default the labels' eyebrow and the
  // count ("Tour · 2 of 5"). null hides it; the count is still read out.
  eyebrow?: React.ReactNode
  // The main button's label on this step; by default Next, or Done on the
  // last step.
  nextLabel?: React.ReactNode
}

// Every string the tour shows or reads out, in English unless set.
type TourLabels = {
  eyebrow: string
  // "2 of 5"
  count: (step: number, total: number) => string
  skip: string
  back: string
  next: string
  done: string
}

const defaultLabels: TourLabels = {
  eyebrow: "Tour",
  count: (step, total) => `${step} of ${total}`,
  skip: "Skip",
  back: "Back",
  next: "Next",
  done: "Done",
}

// The cut-out's room around its target, the gap from the cut-out to the
// card, the room kept clear at the window's edges, and the phone width.
const PAD = 6
const GAP = 8
const EDGE = 12
const PHONE = 768
const WIDTH = 320
const WIDTH_CENTRED = 384

type Rect = { top: number; left: number; width: number; height: number }

type Layout = {
  step: number
  mode: "anchored" | "centred" | "docked"
  hole: Rect | null
  x: number
  y: number
  width: number
  maxHeight: number
  origin: string
}

function resolve(target: TourStep["target"]): Element | null {
  if (!target || typeof document === "undefined") return null
  if (typeof target === "string") return document.querySelector(target)
  if (typeof target === "function") return target()
  return target.current
}

// Missing, unrendered or hidden (display none, a closed fold, zero size).
function visibleRect(element: Element | null): DOMRect | null {
  if (!element || !element.isConnected) return null
  const check = (element as Element & { checkVisibility?: (options?: object) => boolean }).checkVisibility
  if (check && !check.call(element, { visibilityProperty: true, opacityProperty: true })) return null
  const rect = element.getBoundingClientRect()
  if (rect.width === 0 && rect.height === 0) return null
  return rect
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), Math.max(min, max))
}

// The card beside its target: the asked side, else the other side, else the
// two across, else whichever has the most room; then kept inside the window.
function anchor(target: DOMRect, size: { width: number; height: number }, side: TourSide, align: TourAlign, vw: number, vh: number) {
  const offset = PAD + GAP
  const room: Record<TourSide, number> = {
    top: target.top - offset - EDGE,
    bottom: vh - target.bottom - offset - EDGE,
    left: target.left - offset - EDGE,
    right: vw - target.right - offset - EDGE,
  }
  const need = (s: TourSide) => (s === "top" || s === "bottom" ? size.height : size.width)
  const opposite: Record<TourSide, TourSide> = { top: "bottom", bottom: "top", left: "right", right: "left" }
  const across: TourSide[] = side === "top" || side === "bottom" ? ["right", "left"] : ["bottom", "top"]
  const order: TourSide[] = [side, opposite[side], ...across]
  const chosen = order.find((s) => room[s] >= need(s)) ?? order.reduce((best, s) => (room[s] - need(s) > room[best] - need(best) ? s : best))

  let x: number
  let y: number
  if (chosen === "top" || chosen === "bottom") {
    y = chosen === "bottom" ? target.bottom + offset : target.top - offset - size.height
    x =
      align === "start"
        ? target.left - PAD
        : align === "end"
          ? target.right + PAD - size.width
          : target.left + target.width / 2 - size.width / 2
  } else {
    x = chosen === "right" ? target.right + offset : target.left - offset - size.width
    y =
      align === "start"
        ? target.top - PAD
        : align === "end"
          ? target.bottom + PAD - size.height
          : target.top + target.height / 2 - size.height / 2
  }
  x = clamp(x, EDGE, vw - size.width - EDGE)
  y = clamp(y, EDGE, vh - size.height - EDGE)

  // Grows from the point of the card nearest the target.
  const cx = clamp(target.left + target.width / 2 - x, 0, size.width)
  const cy = clamp(target.top + target.height / 2 - y, 0, size.height)
  const origin =
    chosen === "bottom" ? `${cx}px 0px` : chosen === "top" ? `${cx}px ${size.height}px` : chosen === "right" ? `0px ${cy}px` : `${size.width}px ${cy}px`
  return { x, y, origin }
}

function same(a: Layout | null, b: Layout) {
  if (!a) return false
  const holeSame =
    a.hole === b.hole ||
    (a.hole !== null &&
      b.hole !== null &&
      Math.round(a.hole.top) === Math.round(b.hole.top) &&
      Math.round(a.hole.left) === Math.round(b.hole.left) &&
      Math.round(a.hole.width) === Math.round(b.hole.width) &&
      Math.round(a.hole.height) === Math.round(b.hole.height))
  return (
    holeSame &&
    a.step === b.step &&
    a.mode === b.mode &&
    Math.round(a.x) === Math.round(b.x) &&
    Math.round(a.y) === Math.round(b.y) &&
    a.width === b.width &&
    a.maxHeight === b.maxHeight
  )
}

function readDuration(name: string, fallback: number) {
  const value = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name))
  return Number.isFinite(value) ? value : fallback
}

const focusable = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

const noop = () => () => {}

function isTyping(element: EventTarget | null) {
  if (!(element instanceof HTMLElement)) return false
  return element.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(element.tagName)
}

function Tour({
  steps,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  step: stepProp,
  defaultStep = 0,
  onStepChange,
  onSkip,
  onFinish,
  allowTargetClick = false,
  labels: labelsSet,
  className,
}: {
  steps: TourStep[]
  // Whether the tour shows; the app decides when (after sign-up, from Help).
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  // The current step, from 0.
  step?: number
  defaultStep?: number
  onStepChange?: (step: number) => void
  // Skip or Esc, with the step it was on.
  onSkip?: (step: number) => void
  // Done on the last step.
  onFinish?: () => void
  // Lets the target take clicks through the cut-out; the rest of the page
  // stays inert either way.
  allowTargetClick?: boolean
  labels?: Partial<TourLabels>
  // The card's own classes.
  className?: string
}) {
  const labels = { ...defaultLabels, ...labelsSet }
  const stage = useStageTheme()
  const reducedScope = useReducedMotionAttribute()
  const id = React.useId()

  const [openInner, setOpenInner] = React.useState(defaultOpen)
  const open = openProp ?? openInner
  const [stepInner, setStepInner] = React.useState(defaultStep)
  const total = steps.length
  const index = clamp(stepProp ?? stepInner, 0, Math.max(0, total - 1))
  const current = steps[index]

  // Shown while open and through the 100 it takes to leave.
  const [leaving, setLeaving] = React.useState(false)
  const [wasOpen, setWasOpen] = React.useState(open)
  if (open !== wasOpen) {
    setWasOpen(open)
    setLeaving(!open)
  }
  const present = open || leaving
  const [layout, setLayout] = React.useState<Layout | null>(null)
  const layoutRef = React.useRef<Layout | null>(null)
  const [moving, setMoving] = React.useState(false)
  const cardRef = React.useRef<HTMLDivElement>(null)
  const returnFocus = React.useRef<HTMLElement | null>(null)
  const mounted = React.useSyncExternalStore(
    noop,
    () => true,
    () => false
  )

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setOpenInner(next)
      onOpenChange?.(next)
    },
    [openProp, onOpenChange]
  )

  const goTo = React.useCallback(
    (next: number) => {
      const bounded = clamp(next, 0, total - 1)
      if (bounded === index) return
      if (stepProp === undefined) setStepInner(bounded)
      onStepChange?.(bounded)
    },
    [index, total, stepProp, onStepChange]
  )

  const skip = React.useCallback(() => {
    onSkip?.(index)
    setOpen(false)
  }, [index, onSkip, setOpen])

  const finish = React.useCallback(() => {
    onFinish?.()
    setOpen(false)
  }, [onFinish, setOpen])

  const next = React.useCallback(() => (index >= total - 1 ? finish() : goTo(index + 1)), [index, total, finish, goTo])
  const back = React.useCallback(() => goTo(index - 1), [index, goTo])

  // Where focus was when it opened, to give it back on close.
  React.useEffect(() => {
    if (open && document.activeElement instanceof HTMLElement && !cardRef.current?.contains(document.activeElement)) {
      returnFocus.current = document.activeElement
    }
  }, [open])

  // The leave: the card shrinks back and everything fades in 100.
  React.useEffect(() => {
    if (!leaving) return
    const card = cardRef.current
    const reduced = prefersReducedMotion(card)
    const duration = readDuration("--duration-overlay", 100)
    const animation = card?.animate(
      reduced ? [{ opacity: 1 }, { opacity: 0 }] : [{ opacity: 1, scale: "1" }, { opacity: 0, scale: "0.96" }],
      { duration, easing: "cubic-bezier(.4, 0, .2, 1)", fill: "forwards" }
    )
    const timer = window.setTimeout(() => {
      animation?.cancel()
      setLeaving(false)
      setLayout(null)
      layoutRef.current = null
      const back = returnFocus.current
      returnFocus.current = null
      if (back?.isConnected) back.focus({ preventScroll: true })
    }, duration)
    return () => window.clearTimeout(timer)
  }, [leaving])

  // Where everything sits, read from the page: the target, the window, the
  // card's own height at its width.
  const measure = React.useCallback(() => {
    const card = cardRef.current
    if (!card || !current) return
    const vw = window.innerWidth
    const vh = window.innerHeight
    const rect = visibleRect(resolve(current.target))
    const phone = vw < PHONE
    const mode: Layout["mode"] = phone ? "docked" : rect ? "anchored" : "centred"
    const width = mode === "docked" ? vw - EDGE * 2 : Math.min(rect ? WIDTH : WIDTH_CENTRED, vw - EDGE * 2)

    let bottom = EDGE
    if (mode === "docked") {
      // App Shell's dock, when it sits on the window's foot.
      const dock = Array.from(document.querySelectorAll('[data-slot="app-shell-dock"]'))
        .map(visibleRect)
        .find((rect) => rect && rect.bottom >= vh - 2)
      if (dock) bottom = vh - dock.top + EDGE
    }
    const maxHeight = mode === "docked" ? Math.max(120, vh - bottom - EDGE * 2) : vh - EDGE * 2
    card.style.width = `${width}px`
    card.style.maxHeight = `${maxHeight}px`
    const size = { width, height: card.offsetHeight }

    let x: number
    let y: number
    let origin: string
    if (mode === "anchored" && rect) {
      ;({ x, y, origin } = anchor(rect, size, current.side ?? "bottom", current.align ?? "center", vw, vh))
    } else if (mode === "docked") {
      x = EDGE
      y = vh - bottom - size.height
      // A target the docked card would cover: the card moves to the top.
      if (rect && rect.bottom + PAD + GAP > y && rect.top - PAD - GAP > EDGE + size.height) y = EDGE
      origin = rect ? `${clamp(rect.left + rect.width / 2 - x, 0, width)}px ${rect.top < y ? "0px" : `${size.height}px`}` : `50% 100%`
    } else {
      x = (vw - width) / 2
      y = Math.max(EDGE, (vh - size.height) / 2)
      origin = "50% 50%"
    }

    const hole = rect ? { top: rect.top - PAD, left: rect.left - PAD, width: rect.width + PAD * 2, height: rect.height + PAD * 2 } : null
    const nextLayout: Layout = { step: index, mode, hole, x, y, width, maxHeight, origin }
    if (!same(layoutRef.current, nextLayout)) {
      layoutRef.current = nextLayout
      setLayout(nextLayout)
    }
  }, [current, index])

  // A step's target is brought into view, then the page is followed every
  // frame while the tour shows (a scroll, a resize, a layout that shifts).
  React.useLayoutEffect(() => {
    if (!present || leaving) return
    const element = resolve(current?.target)
    const rect = visibleRect(element)
    if (element && rect && (rect.top < EDGE || rect.bottom > window.innerHeight - EDGE || rect.left < 0 || rect.right > window.innerWidth)) {
      element.scrollIntoView({ block: "center", inline: "nearest", behavior: prefersReducedMotion(cardRef.current) ? "auto" : "smooth" })
    }
    measure()
  }, [present, leaving, index, current, measure])

  React.useEffect(() => {
    if (!present || leaving) return
    let frame = 0
    const tick = () => {
      measure()
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [present, leaving, measure])

  // Each step's card grows from its target; the cut-out moves for 300 after
  // a step change and follows the page at once otherwise.
  const shownStep = layout?.step
  const previousStep = React.useRef<number | undefined>(undefined)
  React.useLayoutEffect(() => {
    const before = previousStep.current
    previousStep.current = shownStep
    if (shownStep === undefined) return
    const card = cardRef.current
    if (!card) return
    const reduced = prefersReducedMotion(card)
    card.animate(
      reduced ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, scale: "0.96" }, { opacity: 1, scale: "1" }],
      { duration: readDuration("--duration-quick", 150), easing: "cubic-bezier(.4, 0, .2, 1)" }
    )
    // The first step's cut-out appears in place; later ones move.
    if (reduced || before === undefined) return
    setMoving(true)
    const timer = window.setTimeout(() => setMoving(false), readDuration("--duration-move", 300))
    return () => window.clearTimeout(timer)
  }, [shownStep])

  // Focus moves into the card when it opens and stays in it.
  const opened = present && !leaving && layout !== null
  React.useEffect(() => {
    if (!opened) return
    const card = cardRef.current
    if (card && !card.contains(document.activeElement)) card.focus({ preventScroll: true })
  }, [opened, index])

  // Esc skips; the arrows go back and next; Tab stays in the card.
  React.useEffect(() => {
    if (!present || leaving) return
    const onKey = (event: KeyboardEvent) => {
      const card = cardRef.current
      if (!card) return
      if (event.key === "Escape") {
        event.preventDefault()
        event.stopPropagation()
        skip()
      } else if ((event.key === "ArrowRight" || event.key === "ArrowLeft") && !isTyping(event.target) && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault()
        if (event.key === "ArrowRight") next()
        else back()
      } else if (event.key === "Tab") {
        const items = Array.from(card.querySelectorAll<HTMLElement>(focusable))
        if (items.length === 0) return
        const first = items[0]
        const last = items[items.length - 1]
        const active = document.activeElement
        if (!card.contains(active)) {
          event.preventDefault()
          first.focus()
        } else if (event.shiftKey && (active === first || active === card)) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && active === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener("keydown", onKey, true)
    return () => document.removeEventListener("keydown", onKey, true)
  }, [present, leaving, skip, next, back])

  if (!mounted || !present || !current) return null

  const first = index === 0
  const last = index === total - 1
  const hole = layout?.hole ?? null
  const centred = !hole
  const vw = typeof window === "undefined" ? 0 : window.innerWidth
  const vh = typeof window === "undefined" ? 0 : window.innerHeight
  // With no target the cut-out closes to a point at the window's centre.
  const cut = hole ?? { top: vh / 2, left: vw / 2, width: 0, height: 0 }
  const titleId = `${id}-title`
  const bodyId = `${id}-body`
  const blocker = "pointer-events-auto fixed"

  return createPortal(
    <div data-slot="tour" className={cn("pointer-events-none fixed inset-0 z-50", stage)} {...reducedScope}>
      {/* The scrim, with the cut-out drawn as a ring and a wide shadow. */}
      <div
        aria-hidden
        data-slot="tour-cutout"
        className={cn(
          "fixed rounded-lg transition-opacity duration-quick ease-even",
          moving && "motion-safe:transition-[top,left,width,height,box-shadow,opacity] motion-safe:duration-move",
          (leaving || !layout) && "opacity-0 duration-overlay"
        )}
        style={{
          top: cut.top,
          left: cut.left,
          width: cut.width,
          height: cut.height,
          boxShadow: `0 0 0 2px ${centred ? "transparent" : "var(--primary)"}, 0 0 0 200vmax var(--scrim)`,
        }}
      />
      {/* A centred step blurs the page as Dialog does. */}
      <div
        aria-hidden
        className={cn(
          "fixed inset-0 transition-opacity duration-move ease-even supports-backdrop-filter:backdrop-blur-xs",
          centred && !leaving ? "opacity-100" : "opacity-0"
        )}
      />
      {/* The page stays inert; with allowTargetClick the cut-out lets clicks through. */}
      {allowTargetClick && hole ? (
        <>
          <div className={cn(blocker, "inset-x-0 top-0")} style={{ height: Math.max(0, hole.top) }} />
          <div className={cn(blocker, "inset-x-0 bottom-0")} style={{ top: hole.top + hole.height }} />
          <div className={cn(blocker, "left-0")} style={{ top: hole.top, height: hole.height, width: Math.max(0, hole.left) }} />
          <div className={cn(blocker, "right-0")} style={{ top: hole.top, height: hole.height, left: hole.left + hole.width }} />
        </>
      ) : (
        <div className={cn(blocker, "inset-0")} />
      )}

      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={current.body ? bodyId : undefined}
        tabIndex={-1}
        data-slot="tour-card"
        data-mode={layout?.mode}
        className={cn(
          "pointer-events-auto fixed top-0 left-0 flex flex-col gap-3 rounded-xl border border-popover-border bg-popover p-4 text-sm text-popover-foreground shadow-paper outline-hidden",
          className
        )}
        style={{
          transform: layout ? `translate(${layout.x}px, ${layout.y}px)` : undefined,
          transformOrigin: layout?.origin,
          width: layout?.width ?? WIDTH,
          maxHeight: layout?.maxHeight,
          visibility: layout ? undefined : "hidden",
        }}
      >
        <div className="flex flex-col gap-1">
          {current.eyebrow === undefined ? (
            <p data-slot="tour-eyebrow" className="text-xs text-muted-foreground" aria-live="polite">
              {labels.eyebrow} · {labels.count(index + 1, total)}
            </p>
          ) : (
            <>
              {current.eyebrow !== null && (
                <p data-slot="tour-eyebrow" className="text-xs text-muted-foreground">
                  {current.eyebrow}
                </p>
              )}
              <p className="sr-only" aria-live="polite">
                {labels.count(index + 1, total)}
              </p>
            </>
          )}
          <h2 id={titleId} data-slot="tour-title" className="text-sm font-medium">
            {current.title}
          </h2>
        </div>
        {current.body && (
          <div
            id={bodyId}
            data-slot="tour-body"
            className="-mx-4 min-h-0 overflow-y-auto px-4 text-sm leading-5 text-muted-foreground [&_ol]:list-decimal [&_ol]:pl-4 [&_ul]:list-disc [&_ul]:pl-4 [&_li+li]:mt-1 [&_p+p]:mt-2"
          >
            {current.body}
          </div>
        )}
        <div data-slot="tour-foot" className="flex shrink-0 items-center gap-2">
          {!last && (
            <Button variant="ghost" size="sm" className="-ml-2.5" onClick={skip}>
              {labels.skip}
            </Button>
          )}
          <div className="ml-auto flex items-center gap-2">
            {!first && (
              <Button variant="outline" size="sm" onClick={back}>
                {labels.back}
              </Button>
            )}
            <Button size="sm" onClick={next}>
              {current.nextLabel ?? (last ? labels.done : labels.next)}
            </Button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}

export { Tour }
export type { TourAlign, TourLabels, TourSide, TourStep, TourTarget }
