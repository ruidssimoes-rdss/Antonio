"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { useRouter } from "next/navigation"
import { cn } from "cn"

import { useCopied } from "@/components/ui/copy-button"

import { sideRowClass } from "./page-parts"

// Hover marking, redlines and tags for the Foundations pages (Batch 34).
// A MarkScope holds which mark is on. Hovering or focusing a SideRow turns
// its mark on; so does hovering a Marked part of the demo or a redline. A
// mark that is on gives its row the selected fill, its parts a cobalt
// outline, its redlines and tags cobalt and its gaps a cobalt tint. Tone
// and colour only: nothing moves.

type Keys = string | string[]

const MarkContext = createContext<{ on: string | null; set: (mark: string | null) => void }>({
  on: null,
  set: () => {},
})

function MarkScope({ children, className }: { children: ReactNode; className?: string }) {
  const [on, set] = useState<string | null>(null)
  return (
    <MarkContext.Provider value={{ on, set }}>
      <div className={className}>{children}</div>
    </MarkContext.Provider>
  )
}

// The mark that is on, for a part that shows something about it.
function useMarkOn() {
  return useContext(MarkContext).on
}

const listOf = (keys: Keys | undefined) => (keys === undefined ? [] : Array.isArray(keys) ? keys : [keys])

// Whether one of these marks is on, and the handlers that turn the first on.
function useMark(keys: Keys | undefined) {
  const { on, set } = useContext(MarkContext)
  const marks = listOf(keys)
  const first = marks[0]
  const handlers =
    first === undefined
      ? {}
      : {
          onPointerEnter: () => set(first),
          onPointerLeave: () => set(null),
          onFocus: () => set(first),
          onBlur: () => set(null),
        }
  return { isOn: on !== null && marks.includes(on), handlers }
}

// A row of a SideList that marks the demo. Focusable, so keyboard focus
// does what hover does. With copy, a click copies the value (useCopied, the
// site's copy code) and the row reads data-copied for 1.5 seconds.
function SideRow({
  mark,
  copy,
  children,
  className,
}: {
  mark: string
  copy?: string
  children: ReactNode
  className?: string
}) {
  const { isOn, handlers } = useMark(mark)
  const { copied, copy: write } = useCopied()
  return (
    <li
      tabIndex={0}
      data-mark-row={mark}
      data-on={isOn || undefined}
      data-copied={copied || undefined}
      onClick={copy === undefined ? undefined : () => void write(copy)}
      onKeyDown={
        copy === undefined
          ? undefined
          : (event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault()
                void write(copy)
              }
            }
      }
      className={cn(
        sideRowClass,
        "outline-none transition-colors duration-quick data-on:bg-selected",
        copy !== undefined && "cursor-pointer",
        className
      )}
      {...handlers}
    >
      {children}
      {copy !== undefined && (
        <span aria-live="polite" className="sr-only">
          {copied ? `${copy} copied to the clipboard` : ""}
        </span>
      )}
    </li>
  )
}

// A part of the demo that belongs to one or more marks. Hovering it turns
// its first mark on.
function Marked({
  mark,
  children,
  className,
  inline = false,
}: {
  mark: Keys
  children: ReactNode
  className?: string
  inline?: boolean
}) {
  const { isOn, handlers } = useMark(mark)
  const Element = inline ? "span" : "div"
  return (
    <Element
      data-marked={listOf(mark).join(" ")}
      data-on={isOn || undefined}
      className={cn("rounded-xs outline-1 outline-offset-2 outline-transparent transition-colors duration-quick data-on:outline-cobalt", className)}
      {...handlers}
    >
      {children}
    </Element>
  )
}

// The tag: a measured number, annotation and not UI, at the tag step (10).
function Tag({
  children,
  on = false,
  tone,
  className,
}: {
  children: ReactNode
  on?: boolean
  tone?: "destructive"
  className?: string
}) {
  return (
    <span
      data-on={on || undefined}
      className={cn(
        "pointer-events-auto rounded-xs border border-border bg-background px-1 font-mono text-[length:var(--text-tag)] leading-(--text-tag--line-height) whitespace-nowrap text-muted-foreground tabular-nums transition-colors duration-quick",
        "data-on:border-cobalt data-on:bg-cobalt data-on:text-background",
        tone === "destructive" && "border-destructive-ink text-destructive-ink",
        className
      )}
    >
      {children}
    </span>
  )
}

// A gap measured from the page: from one element's edge to another's,
// across the axis. Edges: "end" is the bottom (y) or right (x), "start" the
// top or left; by default from's end to to's start, the space between
// them. side places the redline beyond the measured box (end: right of it
// for y, under it for x), offset px away, a hairline leading to it; for x,
// "inline" draws it in the gap itself with the tag offset px left of the
// box. With byValue the mark is the number measured, so gaps of the same
// size light together. tone "destructive" draws it in the destructive ink
// (a Don't); tinted shows the tint always. job names the gap for the
// onMeasure callback.
type Gap = {
  mark?: Keys
  from: string
  to: string
  axis: "x" | "y"
  fromEdge?: "start" | "end"
  toEdge?: "start" | "end"
  side?: "start" | "end" | "inline"
  offset?: number
  label?: string
  byValue?: boolean
  tone?: "destructive"
  tinted?: boolean
  job?: string
  // Measure from inside from's border (its padding edge), for a padding.
  insideFrom?: boolean
  // Measure to to's content edge (inside its padding): with from and to the
  // same element and insideFrom, the gap is its padding.
  toContent?: boolean
}

// One element's size read from the page: its height, width or computed
// corner, placed beside it. With byValue the reading's mark is the number it
// reads, so every reading of the same number lights together; hovering or
// focusing the element itself turns it on, and when on the element takes a
// cobalt outline. "corner" centres the tag on the top left corner. A
// radius past 9999 (rounded-full) reads "full". label follows the number.
type Reading = {
  mark?: Keys
  of: string
  read: "height" | "width" | "radius"
  place?: "top" | "bottom" | "start" | "end" | "corner"
  byValue?: boolean
  label?: string
}

type Box = { top: number; left: number; width: number; height: number }

type DrawnGap = { gap: Gap; mark?: Keys; value: number; tint: Box; line: Box; lead: Box; tag: { top: number; left: number } }

type MeasuredGap = { mark?: string; value: number; job?: string }

type DrawnReading = { reading: Reading; mark?: Keys; value: number; text: string; top: number; left: number; box: Box }

const round = (value: number) => Math.round(value * 10) / 10

// An element's border box, or with content its content box.
function contentBox(element: Element, content = false) {
  const box = element.getBoundingClientRect()
  if (!content) return box
  const style = getComputedStyle(element)
  const top = parseFloat(style.paddingTop)
  const right = parseFloat(style.paddingRight)
  const bottom = parseFloat(style.paddingBottom)
  const left = parseFloat(style.paddingLeft)
  return new DOMRect(
    box.left + element.clientLeft + left,
    box.top + element.clientTop + top,
    element.clientWidth - left - right,
    element.clientHeight - top - bottom
  )
}

function measureGaps(root: HTMLElement, gaps: Gap[]): DrawnGap[] {
  const base = root.getBoundingClientRect()
  const drawn: DrawnGap[] = []
  for (const gap of gaps) {
    const fromElement = root.querySelector(gap.from)
    const outer = fromElement?.getBoundingClientRect()
    const toElement = root.querySelector(gap.to)
    const b = toElement ? contentBox(toElement, gap.toContent) : undefined
    if (!fromElement || !outer || !b) continue
    const a = gap.insideFrom
      ? new DOMRect(
          outer.left + fromElement.clientLeft,
          outer.top + fromElement.clientTop,
          fromElement.clientWidth,
          fromElement.clientHeight
        )
      : outer
    const offset = gap.offset ?? 24
    if (gap.axis === "y") {
      const from = (gap.fromEdge ?? "end") === "end" ? a.bottom : a.top
      const to = (gap.toEdge ?? "start") === "end" ? b.bottom : b.top
      const top = Math.min(from, to) - base.top
      const height = Math.abs(to - from)
      const left = Math.max(a.left, b.left) - base.left
      const right = Math.min(a.right, b.right) - base.left
      const lineX = (gap.side ?? "end") === "end" ? base.width + offset : -offset
      const leadFrom = (gap.side ?? "end") === "end" ? right : lineX
      const leadTo = (gap.side ?? "end") === "end" ? lineX : left
      drawn.push({
        gap,
        mark: gap.byValue ? String(round(height)) : gap.mark,
        value: round(height),
        tint: { top, left, width: Math.max(0, right - left), height },
        line: { top, left: lineX, width: 0, height },
        lead: { top: top + height / 2, left: leadFrom, width: Math.max(0, leadTo - leadFrom), height: 0 },
        tag: { top: top + height / 2, left: lineX },
      })
    } else {
      const from = (gap.fromEdge ?? "end") === "end" ? a.right : a.left
      const to = (gap.toEdge ?? "start") === "end" ? b.right : b.left
      const left = Math.min(from, to) - base.left
      const width = Math.abs(to - from)
      const top = Math.max(a.top, b.top) - base.top
      const bottom = Math.min(a.bottom, b.bottom) - base.top
      const mark = gap.byValue ? String(round(width)) : gap.mark
      if (gap.side === "inline") {
        const middle = (top + bottom) / 2
        drawn.push({
          gap,
          mark,
          value: round(width),
          tint: { top, left, width, height: Math.max(0, bottom - top) },
          line: { top: middle, left, width, height: 0 },
          lead: { top: middle, left: -offset, width: Math.max(0, left + offset), height: 0 },
          tag: { top: middle, left: -offset },
        })
        continue
      }
      const lineY = (gap.side ?? "end") === "end" ? base.height + offset : -offset
      const leadFrom = (gap.side ?? "end") === "end" ? bottom : lineY
      const leadTo = (gap.side ?? "end") === "end" ? lineY : top
      drawn.push({
        gap,
        mark,
        value: round(width),
        tint: { top, left, width, height: Math.max(0, bottom - top) },
        line: { top: lineY, left, width, height: 0 },
        lead: { top: leadFrom, left: left + width / 2, width: 0, height: Math.max(0, leadTo - leadFrom) },
        tag: { top: lineY, left: left + width / 2 },
      })
    }
  }
  return drawn
}

function measureReadings(root: HTMLElement, readings: Reading[]): DrawnReading[] {
  const base = root.getBoundingClientRect()
  const drawn: DrawnReading[] = []
  for (const reading of readings) {
    const element = root.querySelector(reading.of)
    if (!element) continue
    const box = element.getBoundingClientRect()
    const value =
      reading.read === "height"
        ? box.height
        : reading.read === "width"
          ? box.width
          : parseFloat(getComputedStyle(element).borderTopLeftRadius)
    const place = reading.place ?? "end"
    const top =
      place === "corner"
        ? box.top - base.top
        : place === "top"
          ? box.top - base.top - 12
          : place === "bottom"
            ? box.bottom - base.top + 12
            : box.top - base.top + box.height / 2
    const left =
      place === "corner"
        ? box.left - base.left
        : place === "start"
          ? box.left - base.left - 12
          : place === "end"
            ? box.right - base.left + 12
            : box.left - base.left + box.width / 2
    const box_ = { top: box.top - base.top, left: box.left - base.left, width: box.width, height: box.height }
    const shown = reading.read === "radius" && value >= 9999 ? "full" : String(round(value))
    drawn.push({
      reading,
      mark: reading.byValue ? shown : reading.mark,
      value: round(value),
      text: reading.label ? `${shown} ${reading.label}` : shown,
      top,
      left,
      box: box_,
    })
  }
  return drawn
}

// Wraps a demo and draws its redlines and tags, measured from the page:
// again whenever the demo or the window changes size, once the fonts are
// in, and when the theme changes. The demo box is as wide as the demo.
function Measure({
  gaps = [],
  readings = [],
  onMeasure,
  children,
  className,
}: {
  gaps?: Gap[]
  readings?: Reading[]
  // Called with every gap's mark, measured value and job after each measure.
  onMeasure?: (gaps: MeasuredGap[]) => void
  children: ReactNode
  className?: string
}) {
  const root = useRef<HTMLDivElement>(null)
  const { set } = useContext(MarkContext)
  const [drawn, setDrawn] = useState<{ gaps: DrawnGap[]; readings: DrawnReading[] }>({ gaps: [], readings: [] })
  const gapsKey = JSON.stringify(gaps)
  const readingsKey = JSON.stringify(readings)

  const update = useCallback(() => {
    const el = root.current
    if (!el) return
    setDrawn({ gaps: measureGaps(el, JSON.parse(gapsKey)), readings: measureReadings(el, JSON.parse(readingsKey)) })
  }, [gapsKey, readingsKey])

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    for (const child of el.querySelectorAll("*")) observer.observe(child)
    const theme = new MutationObserver(update)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    void document.fonts.ready.then(update)
    return () => {
      observer.disconnect()
      theme.disconnect()
    }
  }, [update])

  const report = useRef(onMeasure)
  useLayoutEffect(() => {
    report.current = onMeasure
  })
  useEffect(() => {
    report.current?.(drawn.gaps.map((item) => ({ mark: listOf(item.mark)[0], value: item.value, job: item.gap.job })))
  }, [drawn.gaps])

  // A byValue reading's element marks its number while hovered or focused.
  const valueMarks = drawn.readings.filter((item) => item.reading.byValue)
  const markAt = (target: EventTarget | null) => {
    const el = root.current
    if (!el || !(target instanceof Element) || target.closest("[data-measure-overlay]")) return
    const hit = valueMarks.find((item) => el.querySelector(item.reading.of)?.contains(target))
    set(hit ? (listOf(hit.mark)[0] ?? null) : null)
  }
  const handlers =
    valueMarks.length === 0
      ? {}
      : {
          onPointerOver: (event: { target: EventTarget | null }) => markAt(event.target),
          onPointerLeave: () => set(null),
          onFocus: (event: { target: EventTarget | null }) => markAt(event.target),
          onBlur: () => set(null),
        }

  return (
    <div ref={root} className={cn("relative w-fit max-w-full", className)} {...handlers}>
      {children}
      <div aria-hidden="true" data-measure-overlay="" className="pointer-events-none absolute inset-0">
        {drawn.gaps.map((item, index) => (
          <DrawnGapView key={index} item={item} />
        ))}
        {drawn.readings.map((item, index) => (
          <DrawnReadingView key={index} item={item} />
        ))}
      </div>
    </div>
  )
}

const px = (box: Box) => ({ top: box.top, left: box.left, width: box.width, height: box.height })

function DrawnGapView({ item }: { item: DrawnGap }) {
  const { isOn, handlers } = useMark(item.mark)
  const vertical = item.gap.axis === "y"
  const side = item.gap.side ?? "end"
  const wrong = item.gap.tone === "destructive"
  const line = isOn ? "bg-cobalt" : wrong ? "bg-destructive-ink" : "bg-border"
  // The lead runs across the axis, except an inline redline's, which runs
  // along it to the tag.
  const leadAcross = side === "inline" ? !vertical : vertical
  return (
    <>
      <span
        data-on={isOn || undefined}
        data-tinted={item.gap.tinted || undefined}
        className={cn(
          "absolute bg-transparent transition-colors duration-quick data-on:bg-cobalt/15",
          wrong ? "data-tinted:bg-destructive-ink/15" : "data-tinted:bg-cobalt/15"
        )}
        style={px(item.tint)}
      />
      <span
        className={cn("absolute transition-colors duration-quick", line, leadAcross ? "h-px" : "w-px")}
        style={{ ...px(item.lead), [leadAcross ? "height" : "width"]: 1 }}
      />
      <span
        className={cn("absolute transition-colors duration-quick", line, vertical ? "w-px" : "h-px")}
        style={{ ...px(item.line), [vertical ? "width" : "height"]: 1 }}
      />
      {/* The end ticks. */}
      {[0, 1].map((end) => (
        <span
          key={end}
          className={cn("absolute transition-colors duration-quick", line, vertical ? "h-px w-1.5 -translate-x-1/2" : "h-1.5 w-px -translate-y-1/2")}
          style={
            vertical
              ? { top: item.line.top + end * item.line.height - end, left: item.line.left + 0.5 }
              : { left: item.line.left + end * item.line.width - end, top: item.line.top + 0.5 }
          }
        />
      ))}
      <span
        className={cn(
          "absolute flex",
          side === "inline" || (vertical && side === "start")
            ? "-translate-x-full -translate-y-1/2 pr-1.5"
            : vertical
              ? "-translate-y-1/2 pl-1.5"
              : side === "start"
                ? "-translate-x-1/2 -translate-y-full pb-1.5"
                : "-translate-x-1/2 pt-1.5"
        )}
        style={{ top: item.tag.top, left: item.tag.left }}
        {...handlers}
      >
        <Tag on={isOn} tone={item.gap.tone}>
          {item.gap.label ? `${item.value} ${item.gap.label}` : item.value}
        </Tag>
      </span>
    </>
  )
}

function DrawnReadingView({ item }: { item: DrawnReading }) {
  const { isOn, handlers } = useMark(item.mark)
  const place = item.reading.place ?? "end"
  return (
    <>
    {item.reading.byValue && (
      <span
        data-on={isOn || undefined}
        className="absolute rounded-xs outline-1 outline-offset-2 outline-transparent transition-colors duration-quick data-on:outline-cobalt"
        style={px(item.box)}
      />
    )}
    <span
      className={cn(
        "absolute flex",
        place === "top" && "-translate-x-1/2 -translate-y-full",
        place === "bottom" && "-translate-x-1/2",
        place === "start" && "-translate-x-full -translate-y-1/2",
        place === "end" && "-translate-y-1/2",
        place === "corner" && "-translate-x-1/2 -translate-y-1/2"
      )}
      style={{ top: item.top, left: item.left }}
      {...handlers}
    >
      <Tag on={isOn}>{item.text}</Tag>
    </span>
    </>
  )
}

// Option (Alt) with the left and right arrows walks the Foundations order,
// as on piece pages, except while typing.
function NeighbourKeys({ prev, next }: { prev: string; next: string }) {
  const router = useRouter()
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (!event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
      const target = event.target
      if (target instanceof HTMLElement && (target.isContentEditable || target.closest("input, textarea, select"))) return
      event.preventDefault()
      router.push(event.key === "ArrowLeft" ? prev : next)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [router, prev, next])
  return null
}

export { MarkScope, Marked, Measure, NeighbourKeys, SideRow, Tag, useMark, useMarkOn }
export type { Gap, Keys, MeasuredGap, Reading }
