"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import { cn } from "cn"

import { rippleDelay } from "@/components/ui/scroll-progress"
import { useReducedMotion } from "@/components/ui/use-reduced-motion"

type SliderMark = { value: number; label: string }

type SliderProps = Omit<SliderPrimitive.Root.Props, "format"> & {
  label?: string
  marks?: SliderMark[]
  format?: (value: number) => string
  showValue?: boolean
  // With two thumbs: the least distance kept between them. A thumb pushed
  // into the gap moves the other one along, by pointer and by keyboard alike.
  minGap?: number
}

// The one spring in António, shared with the Slide to Confirm study. Semi-implicit Euler in small steps, so it stays
// steady at any frame rate. Settles to the target exactly.
class Spring {
  value: number
  target: number
  velocity = 0

  constructor(
    value: number,
    public stiffness: number,
    public damping: number,
    private precision: number
  ) {
    this.value = value
    this.target = value
  }

  step(seconds: number) {
    let left = seconds
    while (left > 0) {
      const h = Math.min(left, 1 / 240)
      const force = this.stiffness * (this.target - this.value) - this.damping * this.velocity
      this.velocity += force * h
      this.value += this.velocity * h
      left -= h
    }
    if (this.settled) this.snap()
  }

  snap() {
    this.value = this.target
    this.velocity = 0
  }

  get settled() {
    return Math.abs(this.target - this.value) < this.precision && Math.abs(this.velocity) < this.precision * 10
  }
}

// Firm: just past critical damping, settles in about 250ms with no wobble.
// Rubber: damping ratio about 0.55, one soft overshoot on the snap back.
// Sway: the value tag, back to upright with no visible swing.
const firm = { stiffness: 520, damping: 46 }
const rubber = { stiffness: 300, damping: 19 }
const sway = { stiffness: 260, damping: 26 }

function makeSprings() {
  return {
    hold: new Spring(0, firm.stiffness, firm.damping, 0.001),
    pop: new Spring(1, firm.stiffness, firm.damping, 0.0005),
    tilt: new Spring(0, sway.stiffness, sway.damping, 0.01),
    stretch: new Spring(0, firm.stiffness, firm.damping, 0.01),
  }
}

type Springs = ReturnType<typeof makeSprings>

const maxStretch = 12
const maxTilt = 8
const hideAfter = 800

function toArray(value: number | readonly number[] | undefined, fallback: number) {
  if (value === undefined) return [fallback]
  return typeof value === "number" ? [value] : [...value]
}

function defaultFormat(value: number) {
  return String(Math.round(value * 100) / 100)
}

function nearestIndex(points: number[], value: number) {
  let best = 0
  points.forEach((point, index) => {
    if (Math.abs(point - value) < Math.abs(points[best] - value)) best = index
  })
  return best
}

// Ruler ticks: minor 4px in the control edge, major 7px in muted text. While
// sliding, the tick nearest the thumb grows to 14px in the text token and its
// neighbours to 10px, graded like Scroll Progress.
function tickClass(distance: number | undefined, major: boolean) {
  if (distance === 0) return "h-3.5 bg-foreground"
  if (distance === 1) return "h-2.5 bg-muted-foreground"
  return major ? "h-(--size-tick) bg-muted-foreground" : "h-1 bg-control-edge"
}

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  label,
  marks,
  format = defaultFormat,
  showValue = true,
  orientation = "horizontal",
  disabled,
  onValueChange,
  onValueCommitted,
  minGap = 0,
  step = 1,
  largeStep = 10,
  onKeyDownCapture,
  ...props
}: SliderProps) {
  const vertical = orientation === "vertical"
  const single = !Array.isArray(value ?? defaultValue)
  const sortedMarks = React.useMemo(
    () => (marks ? [...marks].sort((a, b) => a.value - b.value) : undefined),
    [marks]
  )

  const [inner, setInner] = React.useState(() => toArray(defaultValue, min))
  const values = value === undefined ? inner : toArray(value, min)
  const [active, setActive] = React.useState(0)
  const [held, setHeld] = React.useState(false)
  const [rulerOn, setRulerOn] = React.useState(false)
  const reduced = useReducedMotion()

  const percent = (v: number) => ((v - min) / (max - min)) * 100
  const markFor = (v: number) => sortedMarks?.find((mark) => mark.value === v)
  const show = (v: number) => markFor(v)?.label ?? format(v)

  // Everything the animation loop reads lives in refs, so it never waits on React.
  const control = React.useRef<HTMLDivElement>(null)
  const track = React.useRef<HTMLDivElement>(null)
  const visuals = React.useRef<(HTMLDivElement | null)[]>([])
  const tags = React.useRef<(HTMLDivElement | null)[]>([])
  const live = React.useRef({ values, active, held: false, reduced, side: 1, lastMove: 0, lastX: 0, speed: 0 })
  React.useLayoutEffect(() => {
    live.current.values = values
    live.current.active = active
    live.current.reduced = reduced
  })

  // Made on first use, inside a handler, never during render.
  const springsRef = React.useRef<Springs | null>(null)
  const getSprings = React.useCallback(() => (springsRef.current ??= makeSprings()), [])
  const frame = React.useRef<number | null>(null)
  const lastFrame = React.useRef(0)
  const idle = React.useRef<number | undefined>(undefined)
  const drag = React.useRef<AbortController | null>(null)

  // Writes the springs to the active thumb, its tag and the track.
  const apply = React.useCallback(() => {
    const s = getSprings()
    const { active: i, side } = live.current
    const grow = s.hold.value * 4
    const visual = visuals.current[i]
    if (visual) {
      visual.style.width = `${(vertical ? 22 : 14) + grow}px`
      visual.style.height = `${(vertical ? 14 : 22) + grow}px`
      const shift = vertical ? 0 : side * s.stretch.value
      visual.style.transform = `translateX(${shift}px) scale(${s.pop.value})`
    }
    const tag = tags.current[i]
    if (tag) tag.style.transform = `translateX(-50%) rotate(${s.tilt.value}deg)`
    const bar = track.current
    if (bar && !vertical) {
      const width = bar.offsetWidth || 1
      const stretch = s.stretch.value
      const thin = 1 - 0.25 * Math.min(1, Math.abs(stretch) / maxStretch)
      bar.style.transformOrigin = side > 0 ? "left center" : "right center"
      bar.style.transform = stretch === 0 ? "" : `scaleX(${(width + stretch) / width}) scaleY(${thin})`
    }
  }, [getSprings, vertical])

  const kick = React.useCallback(() => {
    const s = getSprings()
    // Reduced motion: no springs, no stretch, no tilt. Jump to the end state.
    if (live.current.reduced) {
      s.stretch.target = 0
      s.tilt.target = 0
      s.pop.target = 1
      for (const spring of [s.hold, s.pop, s.tilt, s.stretch]) spring.snap()
      apply()
      return
    }
    if (frame.current !== null) return
    lastFrame.current = performance.now()
    const tick = (now: number) => {
      const seconds = Math.min(0.05, (now - lastFrame.current) / 1000)
      lastFrame.current = now
      // The tag comes back upright once the thumb stops moving.
      if (now - live.current.lastMove > 60) s.tilt.target = 0
      for (const spring of [s.hold, s.pop, s.tilt, s.stretch]) spring.step(seconds)
      apply()
      const moving = !(s.hold.settled && s.pop.settled && s.tilt.settled && s.stretch.settled)
      frame.current = live.current.held || moving ? requestAnimationFrame(tick) : null
    }
    frame.current = requestAnimationFrame(tick)
  }, [apply, getSprings])

  React.useEffect(
    () => () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current)
      window.clearTimeout(idle.current)
      drag.current?.abort()
    },
    []
  )

  // The ruler shows while held and for 800ms after the last change.
  const showRuler = React.useCallback((hold: boolean) => {
    setRulerOn(true)
    window.clearTimeout(idle.current)
    if (!hold) idle.current = window.setTimeout(() => setRulerOn(false), hideAfter)
  }, [])

  function emit(next: number[]) {
    return single ? next[0] : next
  }

  function handleChange(next: number | readonly number[], details: SliderPrimitive.Root.ChangeEventDetails) {
    const index = details.activeThumbIndex
    const nextValues = toArray(next, min)
    // With marks, keys step from mark to mark.
    if (details.reason === "keyboard" && sortedMarks) {
      const old = values[index]
      const proposed = nextValues[index]
      if (!markFor(proposed)) {
        const ahead =
          proposed > old
            ? sortedMarks.find((mark) => mark.value > old)
            : [...sortedMarks].reverse().find((mark) => mark.value < old)
        nextValues[index] = ahead?.value ?? old
      }
    }
    setActive(index)
    if (details.reason === "keyboard") showRuler(false)
    if (value === undefined) setInner(nextValues)
    onValueChange?.(emit(nextValues), details)
  }

  // Keys stop at the gap on their own; a key that would cross it pushes the
  // other thumb along instead, as a drag does.
  const gapSteps = Math.ceil(minGap / step)
  const gap = gapSteps * step
  function pushOnKey(event: Parameters<NonNullable<SliderPrimitive.Root.Props["onKeyDownCapture"]>>[0]) {
    onKeyDownCapture?.(event)
    if (event.defaultPrevented || disabled || gap <= 0 || values.length !== 2) return
    const thumbs = [...event.currentTarget.querySelectorAll("[data-slot=slider-thumb]")]
    const index = thumbs.findIndex((thumb) => thumb.contains(event.target as Node))
    if (index < 0) return
    const deltas: Record<string, number> = {
      ArrowRight: event.shiftKey ? largeStep : step,
      ArrowUp: event.shiftKey ? largeStep : step,
      ArrowLeft: event.shiftKey ? -largeStep : -step,
      ArrowDown: event.shiftKey ? -largeStep : -step,
      PageUp: largeStep,
      PageDown: -largeStep,
      End: max - values[index],
      Home: min - values[index],
    }
    const delta = deltas[event.key] ?? 0
    const [low, high] = values
    let next: number[] | null = null
    if (index === 0 && delta > 0 && low + delta > high - gap) {
      const moved = Math.min(low + delta, max - gap)
      next = [moved, Math.max(high, moved + gap)]
    } else if (index === 1 && delta < 0 && high + delta < low + gap) {
      const moved = Math.max(high + delta, min + gap)
      next = [Math.min(low, moved - gap), moved]
    }
    if (!next) return
    event.preventDefault()
    event.stopPropagation()
    if (next[0] === low && next[1] === high) return
    setActive(index)
    showRuler(false)
    if (value === undefined) setInner(next)
    onValueChange?.(next, {
      reason: "keyboard",
      event: event.nativeEvent,
      cancel: () => {},
      allowPropagation: () => {},
      isCanceled: false,
      isPropagationAllowed: false,
      trigger: event.currentTarget,
      activeThumbIndex: index,
    })
  }

  function handleCommit(next: number | readonly number[], details: SliderPrimitive.Root.CommitEventDetails) {
    let committed = toArray(next, min)
    // Marks are detents: a drag or a press lets go on the nearest one, with a small pop.
    if (sortedMarks && details.reason !== "keyboard") {
      const points = sortedMarks.map((mark) => mark.value)
      committed = committed.map((v) => points[nearestIndex(points, v)])
      if (value === undefined) setInner(committed)
      const s = getSprings()
      if (!live.current.reduced) {
        s.pop.value = 1.08
        s.pop.target = 1
        kick()
      }
    }
    onValueCommitted?.(emit(committed), details)
  }

  function onPointerMove(event: PointerEvent) {
    const s = getSprings()
    const box = control.current
    if (!box) return
    const state = live.current
    const now = performance.now()
    const dt = Math.max(1, now - state.lastMove)
    const speed = (event.clientX - state.lastX) / dt
    state.speed = state.speed * 0.6 + speed * 0.4
    state.lastMove = now
    state.lastX = event.clientX
    if (vertical) return
    // The tag leans back against the drag, up to 8 degrees.
    s.tilt.target = Math.max(-maxTilt, Math.min(maxTilt, -state.speed * 10))
    // Past either end the track stretches, with a square root falloff.
    const rect = box.getBoundingClientRect()
    const v = state.values[state.active]
    let over = 0
    if (event.clientX > rect.right && v >= max) {
      over = event.clientX - rect.right
      state.side = 1
    } else if (event.clientX < rect.left && v <= min) {
      over = rect.left - event.clientX
      state.side = -1
    }
    s.stretch.stiffness = firm.stiffness
    s.stretch.damping = firm.damping
    s.stretch.target = Math.min(maxStretch, Math.sqrt(over) * 1.2)
    kick()
  }

  function onPointerUp() {
    const s = getSprings()
    drag.current?.abort()
    drag.current = null
    live.current.held = false
    setHeld(false)
    showRuler(false)
    s.hold.target = 0
    s.tilt.target = 0
    s.stretch.stiffness = rubber.stiffness
    s.stretch.damping = rubber.damping
    s.stretch.target = 0
    kick()
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    const s = getSprings()
    const box = control.current
    if (disabled || event.button !== 0 || !box) return
    // The thumb nearest the press is the one that moves.
    const rect = box.getBoundingClientRect()
    const ratio = vertical
      ? (rect.bottom - event.clientY) / rect.height
      : (event.clientX - rect.left) / rect.width
    const pressed = min + Math.max(0, Math.min(1, ratio)) * (max - min)
    const index = nearestIndex(values, pressed)
    if (index !== live.current.active) {
      const previous = visuals.current[live.current.active]
      if (previous) previous.removeAttribute("style")
    }
    live.current = { ...live.current, active: index, held: true, lastMove: performance.now(), lastX: event.clientX, speed: 0 }
    setActive(index)
    setHeld(true)
    if (!vertical) showRuler(true)
    s.hold.target = 1
    kick()
    // One controller per drag removes all three listeners at once.
    drag.current?.abort()
    drag.current = new AbortController()
    const options = { signal: drag.current.signal }
    window.addEventListener("pointermove", onPointerMove, options)
    window.addEventListener("pointerup", onPointerUp, options)
    window.addEventListener("pointercancel", onPointerUp, options)
  }

  // The ruler: 21 ticks at every 5 percent, or one per mark.
  const ticks = sortedMarks
    ? sortedMarks.map((mark) => ({ at: percent(mark.value), major: true }))
    : Array.from({ length: 21 }, (_, i) => ({ at: i * 5, major: i % 5 === 0 }))
  const current = ticks.length ? nearestIndex(ticks.map((tick) => tick.at), percent(values[active] ?? min)) : -1
  const currentMark = sortedMarks ? nearestIndex(sortedMarks.map((mark) => mark.value), values[active] ?? min) : -1
  const valueText = values.length > 1 ? values.map(show).join(" to ") : show(values[0])

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      value={single ? values[0] : values}
      min={min}
      max={max}
      orientation={orientation}
      disabled={disabled}
      step={step}
      largeStep={largeStep}
      minStepsBetweenValues={gapSteps || undefined}
      onKeyDownCapture={pushOnKey}
      thumbAlignment="center"
      onValueChange={handleChange}
      onValueCommitted={handleCommit}
      className={cn(
        "flex flex-col select-none data-disabled:opacity-50 data-horizontal:w-full data-vertical:h-full",
        !vertical && !label && "pt-7",
        className
      )}
      {...props}
    >
      {label && (
        <SliderPrimitive.Label className="mb-3 text-sm">{label}</SliderPrimitive.Label>
      )}
      <div className={cn("flex", vertical ? "h-full justify-center" : "items-start gap-4")}>
        <SliderPrimitive.Control
          ref={control}
          onPointerDown={onPointerDown}
          className={cn(
            "relative flex touch-none items-center",
            vertical ? "h-full min-h-40 w-7 flex-col" : "mx-1.75 h-7 flex-1",
            !vertical && (sortedMarks ? "mb-6.5" : "mb-1.5")
          )}
        >
          <SliderPrimitive.Track
            ref={track}
            data-slot="slider-track"
            className="relative grow rounded-full bg-track data-horizontal:h-1 data-horizontal:w-full data-vertical:h-full data-vertical:w-1"
          >
            <SliderPrimitive.Indicator
              data-slot="slider-range"
              className="rounded-full bg-range data-horizontal:h-full data-vertical:w-full"
            />
          </SliderPrimitive.Track>

          {!vertical && (
            <div
              aria-hidden="true"
              data-slot="slider-ruler"
              className="pointer-events-none absolute inset-x-0 top-5 h-3.5"
            >
              {/* Ripple, as Scroll Progress: out from the thumb's nearest
                  tick on show, in from the ends on hide. */}
              {ticks.map((tick, i) => (
                <span
                  key={i}
                  style={{
                    left: `calc(${tick.at}% - 0.5px)`,
                    transitionDelay: rippleDelay(Math.abs(i - current), Math.max(current, ticks.length - 1 - current), rulerOn),
                  }}
                  className={cn(
                    "absolute top-0 w-px transition-opacity motion-reduce:transition-none",
                    rulerOn ? "opacity-100 duration-quick" : "opacity-0 duration-move",
                    tickClass(rulerOn ? Math.abs(i - current) : undefined, tick.major)
                  )}
                />
              ))}
            </div>
          )}

          {!vertical && sortedMarks && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-9.5 h-4">
              {sortedMarks.map((mark, i) => (
                <span
                  key={mark.value}
                  style={{ left: `${percent(mark.value)}%` }}
                  className={cn(
                    "absolute top-0 -translate-x-1/2 text-xs whitespace-nowrap",
                    i === currentMark ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {mark.label}
                </span>
              ))}
            </div>
          )}

          {values.map((v, index) => (
            <SliderPrimitive.Thumb
              key={index}
              index={index}
              data-slot="slider-thumb"
              getAriaValueText={() => show(v)}
              // The slider's own name reaches its input, where it is read.
              getAriaLabel={props["aria-label"] ? () => props["aria-label"] ?? "" : undefined}
              className="group/thumb z-10 flex size-7 items-center justify-center outline-none"
            >
              <div
                ref={(node) => {
                  visuals.current[index] = node
                }}
                className={cn(
                  "relative flex items-center justify-center rounded-thumb bg-background shadow-thumb group-has-[:focus-visible]/thumb:outline-(length:--size-focus) group-has-[:focus-visible]/thumb:outline-offset-1 group-has-[:focus-visible]/thumb:outline-ring group-has-[:focus-visible]/thumb:outline-solid dark:bg-foreground",
                  vertical ? "h-3.5 w-(--size-thumb)" : "h-(--size-thumb) w-3.5"
                )}
              >
                <span className={cn("bg-control-edge", vertical ? "h-px w-2" : "h-2 w-px")} />
                {!vertical && (
                  <div
                    ref={(node) => {
                      tags.current[index] = node
                    }}
                    aria-hidden="true"
                    style={{ transform: "translateX(-50%)" }}
                    className={cn(
                      "pointer-events-none absolute bottom-[calc(100%+--spacing(1.5))] left-1/2 flex h-(--size-pill) origin-bottom items-center rounded-md bg-primary px-2 text-xs font-medium whitespace-nowrap text-primary-foreground tabular-nums transition-opacity duration-overlay motion-reduce:transition-none",
                      held && index === active ? "opacity-100" : "opacity-0"
                    )}
                  >
                    {show(v)}
                  </div>
                )}
              </div>
            </SliderPrimitive.Thumb>
          ))}
        </SliderPrimitive.Control>

        {showValue && !vertical && (
          <div
            data-slot="slider-value"
            className={cn(
              "flex h-7 shrink-0 items-center justify-center rounded-md bg-secondary text-sm tabular-nums",
              values.length > 1 ? "min-w-11 px-2" : "w-11"
            )}
          >
            {valueText}
          </div>
        )}
      </div>
    </SliderPrimitive.Root>
  )
}

export { Slider, Spring, rubber }
export type { SliderMark, SliderProps }
