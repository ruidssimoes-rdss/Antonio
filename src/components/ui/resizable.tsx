"use client"

import * as React from "react"
import { cn } from "cn"
import * as ResizablePrimitive from "react-resizable-panels"

// Resizable learns (Rui's pick C). Every let go of a handle is a sample in
// pixels; a let go within 2s of the previous one replaces it; the last 40 are
// kept. The learned width is where recent samples cluster (favourite below).
// While dragging within 10px of it the edge holds there and the line
// thickens; holding still for 300ms lets go, and the edge follows the hand
// again for the rest of that drag. A faint dashed marker shows the learned
// width while dragging only. Arrow keys move the edge 8px and never snap.
// Learned widths persist per group in localStorage when the group has an id,
// else they last while the page is open. The pointer drag is ours, started
// where the library would start its own (the handle grown to 10px, 20px on
// touch); the library still does layout, constraints, Home, End and Enter.
// Reduced motion: holding and letting go are positional, nothing animates.

const HOLD = 10
const STILL_MS = 300
const STILL_PX = 2
const REPLACE_MS = 2000
const KEEP = 40
const STEP = 8

type Learned = { samples: number[]; width: number | null }

// Recency weights halve every 5 samples; Gaussian kernel, sigma 8px; a width
// needs support of 2.5 from samples within 16px of it.
function favourite(samples: number[]) {
  if (!samples.length) return null
  const n = samples.length
  const weights = samples.map((_, i) => 0.5 ** ((n - 1 - i) / 5))
  const lo = Math.min(...samples)
  const hi = Math.max(...samples)
  let best = lo
  let top = -1
  for (let x = lo; x <= hi; x++) {
    let density = 0
    samples.forEach((s, i) => (density += weights[i] * Math.exp(-((x - s) ** 2) / 128)))
    if (density > top) {
      top = density
      best = x
    }
  }
  const support = samples.reduce((sum, s, i) => (Math.abs(s - best) <= 16 ? sum + weights[i] : sum), 0)
  return support >= 2.5 ? best : null
}

const storageKey = (groupId: string) => `antonio:resizable:${groupId}`
const forgetEvent = "antonio:resizable-forget"

function readStore(groupId: string): Record<string, Learned> {
  try {
    const raw = window.localStorage.getItem(storageKey(groupId))
    const value: unknown = raw ? JSON.parse(raw) : null
    return value && typeof value === "object" ? (value as Record<string, Learned>) : {}
  } catch {
    return {}
  }
}

function writeStore(groupId: string, index: number, learned: Learned) {
  try {
    const store = readStore(groupId)
    store[index] = learned
    window.localStorage.setItem(storageKey(groupId), JSON.stringify(store))
  } catch {
    // Storage full or blocked: the learned width lasts for this page only.
  }
}

// Forgets every learned width of the group with this id.
function forgetLearnedWidths(groupId: string) {
  try {
    window.localStorage.removeItem(storageKey(groupId))
  } catch {
    // Nothing stored.
  }
  window.dispatchEvent(new CustomEvent(forgetEvent, { detail: groupId }))
}

type GroupInfo = {
  orientation: "horizontal" | "vertical"
  groupId: string | undefined
  handle: React.RefObject<ResizablePrimitive.GroupImperativeHandle | null>
}

const GroupContext = React.createContext<GroupInfo | null>(null)

// Hands the group's imperative handle on to a caller's groupRef too.
function passOn<T>(ref: React.Ref<T> | undefined, value: T | null) {
  if (typeof ref === "function") ref(value)
  else if (ref) ref.current = value
}

function ResizablePanelGroup({
  className,
  groupRef,
  orientation = "horizontal",
  id,
  ...props
}: ResizablePrimitive.GroupProps) {
  const handle = React.useRef<ResizablePrimitive.GroupImperativeHandle | null>(null)
  const ref = React.useCallback(
    (value: ResizablePrimitive.GroupImperativeHandle | null) => {
      handle.current = value
      passOn(groupRef, value)
    },
    [groupRef]
  )
  const info = React.useMemo(
    () => ({ orientation, groupId: id === undefined ? undefined : String(id), handle }),
    [orientation, id]
  )
  return (
    <GroupContext value={info}>
      <ResizablePrimitive.Group
        data-slot="resizable-panel-group"
        groupRef={ref}
        orientation={orientation}
        id={id}
        className={cn(
          "flex h-full w-full aria-[orientation=vertical]:flex-col",
          className
        )}
        {...props}
      />
    </GroupContext>
  )
}

function ResizablePanel({ ...props }: ResizablePrimitive.PanelProps) {
  return <ResizablePrimitive.Panel data-slot="resizable-panel" {...props} />
}

// The panels on either side of a handle, and the handle's place in its group.
function around(separator: HTMLElement) {
  const before = separator.previousElementSibling
  const after = separator.nextElementSibling
  const group = separator.parentElement
  if (!(before instanceof HTMLElement) || !(after instanceof HTMLElement) || !group) return null
  if (!before.hasAttribute("data-panel") || !after.hasAttribute("data-panel")) return null
  const index = Array.from(group.children)
    .filter((child) => child.hasAttribute("data-separator"))
    .indexOf(separator)
  return { before, after, index }
}

function useLearning(separator: React.RefObject<HTMLDivElement | null>, marker: React.RefObject<HTMLSpanElement | null>) {
  const group = React.use(GroupContext)
  const learned = React.useRef<Learned>({ samples: [], width: null })
  const lastLetGo = React.useRef(0)

  React.useEffect(() => {
    const element = separator.current
    if (!group || !element) return
    const { orientation, groupId, handle } = group
    const horizontal = orientation === "horizontal"
    const sides = around(element)
    if (groupId && sides) learned.current = readStore(groupId)[sides.index] ?? { samples: [], width: null }

    const size = (panel: HTMLElement) => {
      const rect = panel.getBoundingClientRect()
      return horizontal ? rect.width : rect.height
    }

    // Moves the edge so the panel before the handle is `width` px, keeping
    // the pair's total; the library applies the panels' limits. Returns the
    // width it got, before the panels have painted it.
    const setWidth = (width: number) => {
      const api = handle.current
      const parts = around(element)
      if (!api || !parts) return width
      const layout = api.getLayout()
      const a = parts.before.id
      const b = parts.after.id
      if (!(a in layout) || !(b in layout)) return width
      const pairPct = layout[a] + layout[b]
      const pairPx = size(parts.before) + size(parts.after)
      if (pairPx <= 0 || pairPct <= 0) return width
      const next = Math.min(pairPct, Math.max(0, (width / pairPx) * pairPct))
      const applied = api.setLayout({ ...layout, [a]: next, [b]: pairPct - next })
      return ((applied[a] ?? next) / pairPct) * pairPx
    }

    const showMarker = (current: number) => {
      const line = marker.current
      const width = learned.current.width
      if (!line) return
      if (width === null) {
        line.hidden = true
        return
      }
      line.hidden = false
      line.style.transform = horizontal ? `translateX(${width - current}px)` : `translateY(${width - current}px)`
    }

    const onPointerDown = (event: PointerEvent) => {
      if (event.defaultPrevented || !element.isConnected) return
      if (event.pointerType === "mouse" && event.button > 0) return
      if (element.getAttribute("aria-disabled") === "true") return
      // The library's hit area: the handle grown to at least 10px, 20px on touch.
      const reach = window.matchMedia("(pointer: coarse)").matches ? 20 : 10
      const rect = element.getBoundingClientRect()
      const growX = Math.max(0, reach - rect.width) / 2
      const growY = Math.max(0, reach - rect.height) / 2
      if (
        event.clientX < rect.left - growX ||
        event.clientX > rect.right + growX ||
        event.clientY < rect.top - growY ||
        event.clientY > rect.bottom + growY
      ) {
        return
      }
      const parts = around(element)
      if (!parts) return
      event.preventDefault()
      element.focus({ preventScroll: true })
      element.setPointerCapture(event.pointerId)

      const pointer = event.pointerId
      const start = horizontal ? event.clientX : event.clientY
      const startWidth = size(parts.before)
      let free: number | null = null
      let still = Number.NaN
      let dwell: ReturnType<typeof setTimeout> | undefined
      element.setAttribute("data-dragging", "")
      showMarker(startWidth)

      const onMove = (move: PointerEvent) => {
        if (move.pointerId !== pointer) return
        move.preventDefault()
        const hand = startWidth + (horizontal ? move.clientX : move.clientY) - start
        const target = learned.current.width
        let width = hand
        let held = false
        if (target !== null) {
          if (free !== null) {
            width = target + (hand - free)
          } else if (Math.abs(hand - target) <= HOLD) {
            width = target
            held = true
            if (Number.isNaN(still) || Math.abs(hand - still) > STILL_PX) {
              still = hand
              clearTimeout(dwell)
              dwell = setTimeout(() => (free = hand), STILL_MS)
            }
          } else {
            clearTimeout(dwell)
            still = Number.NaN
          }
        }
        element.toggleAttribute("data-held", held)
        showMarker(setWidth(width))
      }

      const onEnd = (end: PointerEvent) => {
        if (end.pointerId !== pointer) return
        clearTimeout(dwell)
        window.removeEventListener("pointermove", onMove, true)
        window.removeEventListener("pointerup", onEnd, true)
        window.removeEventListener("pointercancel", onEnd, true)
        element.removeAttribute("data-dragging")
        element.removeAttribute("data-held")
        if (marker.current) marker.current.hidden = true
        if (element.hasPointerCapture(pointer)) element.releasePointerCapture(pointer)
        if (end.type === "pointercancel") return

        // A let go within 2s of the previous one replaces it.
        const sample = Math.round(size(parts.before))
        const now = Date.now()
        const samples = [...learned.current.samples]
        if (now - lastLetGo.current < REPLACE_MS && samples.length) samples[samples.length - 1] = sample
        else samples.push(sample)
        lastLetGo.current = now
        while (samples.length > KEEP) samples.shift()
        const found = favourite(samples)
        const width = learned.current.width
        const next = found !== null && (width === null || Math.abs(found - width) > HOLD) ? found : width
        learned.current = { samples, width: next }
        if (groupId) writeStore(groupId, parts.index, learned.current)
      }

      window.addEventListener("pointermove", onMove, true)
      window.addEventListener("pointerup", onEnd, true)
      window.addEventListener("pointercancel", onEnd, true)
    }

    // Arrow keys along the group move the edge 8px and never snap. They run
    // before the library's own key handler, which skips handled keys.
    const onKeyDown = (event: KeyboardEvent) => {
      const back = horizontal ? "ArrowLeft" : "ArrowUp"
      const forward = horizontal ? "ArrowRight" : "ArrowDown"
      if (event.target !== element || (event.key !== back && event.key !== forward)) return
      const parts = around(element)
      if (!parts) return
      event.preventDefault()
      setWidth(size(parts.before) + (event.key === forward ? STEP : -STEP))
    }

    const onForget = (event: Event) => {
      if (event instanceof CustomEvent && event.detail === groupId) {
        learned.current = { samples: [], width: null }
        lastLetGo.current = 0
      }
    }

    // Capture on the window runs before the library's listeners on the
    // document and on the handle.
    window.addEventListener("pointerdown", onPointerDown, true)
    element.parentElement?.addEventListener("keydown", onKeyDown, true)
    const parent = element.parentElement
    window.addEventListener(forgetEvent, onForget)
    return () => {
      window.removeEventListener("pointerdown", onPointerDown, true)
      parent?.removeEventListener("keydown", onKeyDown, true)
      window.removeEventListener(forgetEvent, onForget)
    }
  }, [group, separator, marker])
}

function ResizableHandle({
  withHandle,
  className,
  children,
  ...props
}: ResizablePrimitive.SeparatorProps & {
  withHandle?: boolean
}) {
  const separator = React.useRef<HTMLDivElement | null>(null)
  const marker = React.useRef<HTMLSpanElement | null>(null)
  const vertical = React.use(GroupContext)?.orientation === "vertical"
  useLearning(separator, marker)
  return (
    <ResizablePrimitive.Separator
      data-slot="resizable-handle"
      elementRef={separator}
      className={cn(
        "relative flex w-px items-center justify-center bg-border ring-offset-background after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-hidden aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-1 aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0 aria-[orientation=horizontal]:after:-translate-y-1/2 [&[aria-orientation=horizontal]>div]:rotate-90",
        // Held on the learned width: the line thickens to 2px in the text colour.
        "before:pointer-events-none before:absolute before:inset-y-0 before:left-1/2 before:w-0.5 before:-translate-x-1/2 data-held:before:bg-foreground aria-[orientation=horizontal]:before:inset-x-0 aria-[orientation=horizontal]:before:top-1/2 aria-[orientation=horizontal]:before:left-0 aria-[orientation=horizontal]:before:h-0.5 aria-[orientation=horizontal]:before:w-full aria-[orientation=horizontal]:before:translate-x-0 aria-[orientation=horizontal]:before:-translate-y-1/2",
        className
      )}
      {...props}
    >
      {withHandle && (
        <div className="z-10 flex h-6 w-1 shrink-0 rounded-lg bg-border" />
      )}
      {children}
      {/* The learned width, while dragging only. */}
      <span
        ref={marker}
        hidden
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-0 left-0 border-dashed border-muted-foreground/60",
          vertical ? "right-0 border-t" : "bottom-0 border-l"
        )}
      />
    </ResizablePrimitive.Separator>
  )
}

export { ResizableHandle, ResizablePanel, ResizablePanelGroup, forgetLearnedWidths }
