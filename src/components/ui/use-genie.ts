"use client"

import * as React from "react"

import { motionMs } from "@/components/ui/use-fluid-hover"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

// Genie, for menus (Dropdown Menu and Menubar): a popup pours out of its trigger on two springs and
// back in. The front edge (far from the trigger) and the back edge (nearest
// it) each run a spring, mass 1. The back spring also drives the cross axis,
// from half the trigger's cross size at the trigger's centre to the popup's
// full size and centre. Content fades in between back progress .45 and .75
// when opening, out between .7 and 1 when closing.
//
// The popup's position and layout never change. While the springs run, its
// paper (background, border, corners, shadow) is drawn by a shape layer just
// behind it, and its content is clipped to the same shape, so the border and
// shadow follow the shape and nothing pops when it settles. The springs are
// sampled ahead into Web Animations: Base UI waits for a popup's animations
// before it unmounts, so a closing popup stays mounted until the springs
// settle. Toggling mid way starts the other way from the current position and
// speed. Reduced motion: no shape; the popup fades in over 150 and out over
// 100 on António's curves.

// Grow from the trigger: every other floating
// surface that opens from a trigger (Popover, Hover Card, Tooltip, Select,
// Combobox, Autocomplete, Context Menu, Inline Select and the pieces built on them)
// scales from 0.96 with a fade, 150 on the even curve, and leaves in 100,
// its transform origin at the trigger (Base UI's --transform-origin). It is
// a transition on Base UI's starting and ending styles, not a keyframe, so a
// popup reopened while it closes turns back from where it is instead of
// starting over. The one definition: a popup takes these classes and spreads
// useReducedMotionAttribute(), so reduced motion keeps the fade only.
const growFromTrigger =
  "origin-(--transform-origin) transition-[opacity,scale] duration-quick ease-even data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:duration-overlay motion-safe:data-starting-style:scale-96 motion-safe:data-ending-style:scale-96 motion-reduce:transition-opacity"

type Spring = { k: number; c: number }
type State = { pf: number; vf: number; pb: number; vb: number }

const opening = { front: { k: 520, c: 34 }, back: { k: 260, c: 28 } }
const closing = { front: { k: 300, c: 30 }, back: { k: 520, c: 40 } }

const FPS = 60
const SUBSTEPS = 4
const MAX_FRAMES = 180
const closed: State = { pf: 0, vf: 0, pb: 0, vb: 0 }

function step(p: number, v: number, to: number, spring: Spring, dt: number) {
  const nextV = v + (-spring.k * (p - to) - spring.c * v) * dt
  return [p + nextV * dt, nextV] as const
}

// One state per frame at 60fps, from `from` until both springs settle.
function simulate(from: State, open: boolean) {
  const to = open ? 1 : 0
  const { front, back } = open ? opening : closing
  const dt = 1 / FPS / SUBSTEPS
  let { pf, vf, pb, vb } = from
  const frames: State[] = [{ pf, vf, pb, vb }]
  for (let frame = 0; frame < MAX_FRAMES; frame++) {
    for (let i = 0; i < SUBSTEPS; i++) {
      ;[pf, vf] = step(pf, vf, to, front, dt)
      ;[pb, vb] = step(pb, vb, to, back, dt)
    }
    if (Math.abs(pf - to) < 0.001 && Math.abs(vf) < 0.01 && Math.abs(pb - to) < 0.001 && Math.abs(vb) < 0.01) break
    frames.push({ pf, vf, pb, vb })
  }
  frames.push({ pf: to, vf: 0, pb: to, vb: 0 })
  return frames
}

const clamp01 = (value: number) => Math.max(0, Math.min(1, value))

type Box = { left: number; top: number; right: number; bottom: number }

type Geometry = {
  width: number
  height: number
  radius: number
  // The popup's offset inside its positioner, where the shape layer lives.
  x: number
  y: number
  shape: (state: State) => Box
}

// The trigger: the open trigger or field (data-popup-open or aria-expanded),
// or a close ancestor of one (a combobox's chips), whose size matches the
// anchor size Base UI gives the positioner. The nearest such wins.
function findAnchor(popup: HTMLElement, positioner: HTMLElement) {
  const width = parseFloat(positioner.style.getPropertyValue("--anchor-width"))
  const height = parseFloat(positioner.style.getPropertyValue("--anchor-height"))
  if (Number.isNaN(width) || Number.isNaN(height)) return null
  const own = popup.getBoundingClientRect()
  let best: Element | null = null
  let bestDistance = Infinity
  const seen = new Set<Element>()
  document.querySelectorAll('[data-popup-open], [aria-expanded="true"]').forEach((open) => {
    let node: Element | null = open
    for (let depth = 0; node && depth < 4; depth++, node = node.parentElement) {
      if (seen.has(node) || positioner.contains(node)) continue
      seen.add(node)
      const rect = node.getBoundingClientRect()
      if (Math.abs(rect.width - width) > 1.5 || Math.abs(rect.height - height) > 1.5) continue
      const dx = Math.max(0, own.left - rect.right, rect.left - own.right)
      const dy = Math.max(0, own.top - rect.bottom, rect.top - own.bottom)
      const distance = Math.hypot(dx, dy)
      if (distance < bestDistance) {
        best = node
        bestDistance = distance
      }
    }
  })
  return best
}

function measure(popup: HTMLElement, anchor: Element): Geometry | null {
  const positioner = popup.parentElement
  if (!positioner) return null
  const own = popup.getBoundingClientRect()
  const width = popup.offsetWidth
  const height = popup.offsetHeight
  if (!width || !height) return null
  const box = positioner.getBoundingClientRect()
  const t = anchor.getBoundingClientRect()
  // The trigger in the popup's own coordinates.
  const tl = t.left - own.left
  const tt = t.top - own.top
  const tr = t.right - own.left
  const tb = t.bottom - own.top
  const side = popup.getAttribute("data-side")
  const across = side === "left" || side === "right" || side === "inline-start" || side === "inline-end"
  const overlap = !across && side !== "top" && side !== "bottom"

  // The cross axis: from half the trigger's size at its centre to the
  // popup's size and centre, on the back spring.
  const cross = (pb: number, triggerStart: number, triggerEnd: number, full: number) => {
    const c = clamp01(pb)
    const triggerSize = triggerEnd - triggerStart
    const size = triggerSize * 0.5 + (full - triggerSize * 0.5) * c
    const centre = (triggerStart + triggerEnd) / 2
    const middle = centre + (full / 2 - centre) * c
    return [middle - size / 2, middle + size / 2] as const
  }

  const shape = ({ pf, pb }: State): Box => {
    if (overlap) {
      // Laid over its trigger (a Select lined up with its value): the top
      // edge rides the back spring, the bottom edge the front spring.
      const [left, right] = cross(pb, tl, tr, width)
      return { left, right, top: tt + (0 - tt) * pb, bottom: tb + (height - tb) * pf }
    }
    if (!across) {
      const [left, right] = cross(pb, tl, tr, width)
      const below = (tt + tb) / 2 < height / 2
      if (below) return { left, right, top: tb + (0 - tb) * pb, bottom: tb + (height - tb) * pf }
      return { left, right, top: tt + (0 - tt) * pf, bottom: tt + (height - tt) * pb }
    }
    const [top, bottom] = cross(pb, tt, tb, height)
    const after = (tl + tr) / 2 < width / 2
    if (after) return { top, bottom, left: tr + (0 - tr) * pb, right: tr + (width - tr) * pf }
    return { top, bottom, left: tl + (0 - tl) * pf, right: tl + (width - tl) * pb }
  }

  return {
    width,
    height,
    radius: parseFloat(getComputedStyle(popup).borderTopLeftRadius) || 0,
    x: own.left - box.left,
    y: own.top - box.top,
    shape,
  }
}

// Content opacity from the back spring's progress.
function contentOpacity(pb: number, open: boolean) {
  const c = clamp01(pb)
  return open ? clamp01((c - 0.45) / 0.3) : clamp01((c - 0.7) / 0.3)
}

// While the springs run, the popup shows its content only; the shape layer
// draws its paper.
const paperProps = ["background-color", "border-color", "box-shadow"] as const

function useGenie<E extends HTMLElement>() {
  return React.useCallback((popup: E | null) => {
    if (!popup) return
    return attachGenie(popup)
  }, [])
}

function attachGenie(popup: HTMLElement) {
  let target: boolean | null = null
  let run: { animations: Animation[]; frames: State[] | null; open: boolean } | null = null
  let shape: HTMLDivElement | null = null
  let anchor: Element | null = null
  let frame = 0
  let waited = 0
  let size = ""

  // Where the springs are now, read from the running animation's clock.
  const now = (): State => {
    if (!run) return target ? { pf: 1, vf: 0, pb: 1, vb: 0 } : closed
    if (!run.frames) return run.open ? { pf: 1, vf: 0, pb: 1, vb: 0 } : closed
    const time = Number(run.animations[0].currentTime ?? 0)
    const at = Math.min(run.frames.length - 1, (time / 1000) * FPS)
    const i = Math.floor(at)
    const a = run.frames[i]
    const b = run.frames[Math.min(run.frames.length - 1, i + 1)]
    const f = at - i
    const mix = (x: number, y: number) => x + (y - x) * f
    return { pf: mix(a.pf, b.pf), vf: mix(a.vf, b.vf), pb: mix(a.pb, b.pb), vb: mix(a.vb, b.vb) }
  }

  const showPaper = () => {
    paperProps.forEach((prop) => popup.style.removeProperty(prop))
    shape?.remove()
    shape = null
  }

  const stop = () => {
    run?.animations.forEach((animation) => animation.cancel())
    run = null
  }

  const fade = (open: boolean) => {
    stop()
    showPaper()
    const root = getComputedStyle(document.documentElement)
    const animation = popup.animate([{ opacity: open ? 0 : 1 }, { opacity: open ? 1 : 0 }], {
      duration: open ? motionMs("--duration-quick", 150) : motionMs("--duration-overlay", 100),
      easing: root.getPropertyValue(open ? "--ease-drum" : "--ease-even").trim() || "ease",
      fill: "forwards",
    })
    popup.style.removeProperty("opacity")
    run = { animations: [animation], frames: null, open }
    animation.finished.then(
      () => {
        if (open && run?.animations[0] === animation) stop()
      },
      () => {}
    )
  }

  // `resized`: the popup changed size mid way (a list filtering as it opens),
  // so the springs go on from where they are towards the new shape.
  const start = (open: boolean, resized = false, again = false) => {
    if (target === open && !resized && !again) return
    if (open !== target) settleFocus(popup, open)
    // A popup that waited to be placed opens from closed.
    const from = again ? closed : now()
    target = open
    if (!resized && (open || !anchor?.isConnected)) {
      anchor = popup.parentElement ? findAnchor(popup, popup.parentElement) : null
    }
    // Safari can mark a popup open a frame before it is placed (a Select):
    // it stays hidden for up to three frames until there is a trigger to
    // pour from, then falls back to the fade.
    if (open && (!anchor || !popup.offsetWidth) && waited < 3 && !prefersReducedMotion(popup)) {
      waited++
      stop()
      popup.style.setProperty("opacity", "0")
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        if (target) start(true, false, true)
      })
      return
    }
    waited = 0
    if (!anchor || prefersReducedMotion(anchor) || prefersReducedMotion(popup)) {
      fade(open)
      return
    }

    // Read the paper from the popup itself, then hand it to the shape layer.
    paperProps.forEach((prop) => popup.style.removeProperty(prop))
    const look = getComputedStyle(popup)
    const geometry = measure(popup, anchor)
    size = `${popup.offsetWidth}x${popup.offsetHeight}`
    if (!geometry || !popup.parentElement) {
      fade(open)
      return
    }
    if (!shape) {
      shape = document.createElement("div")
      shape.setAttribute("aria-hidden", "true")
      shape.setAttribute("data-genie-shape", "")
      popup.parentElement.insertBefore(shape, popup)
    }
    Object.assign(shape.style, {
      position: "absolute",
      left: "0",
      top: "0",
      zIndex: "-1",
      pointerEvents: "none",
      boxSizing: "border-box",
      backgroundColor: look.backgroundColor,
      borderStyle: look.borderTopStyle,
      borderWidth: look.borderTopWidth,
      borderColor: look.borderTopColor,
      boxShadow: look.boxShadow,
    })
    popup.style.setProperty("background-color", "transparent")
    popup.style.setProperty("border-color", "transparent")
    popup.style.setProperty("box-shadow", "none")

    stop()
    const frames = simulate(from, open)
    const { width, height, radius, x, y } = geometry
    const popupFrames: Keyframe[] = []
    const shapeFrames: Keyframe[] = []
    frames.forEach((state, i) => {
      const offset = frames.length > 1 ? i / (frames.length - 1) : 1
      const box = geometry.shape(state)
      const w = Math.max(0, box.right - box.left)
      const h = Math.max(0, box.bottom - box.top)
      const r = Math.min(radius, w / 2, h / 2)
      const visible = w > 0.5 && h > 0.5
      popupFrames.push({
        offset,
        clipPath: `inset(${box.top}px ${width - box.right}px ${height - box.bottom}px ${box.left}px round ${r}px)`,
        opacity: visible ? contentOpacity(state.pb, open) : 0,
      })
      shapeFrames.push({
        offset,
        transform: `translate(${x + box.left}px, ${y + box.top}px)`,
        width: `${w}px`,
        height: `${h}px`,
        borderRadius: `${r}px`,
        opacity: visible ? 1 : 0,
      })
    })
    const timing: KeyframeAnimationOptions = {
      duration: ((frames.length - 1) / FPS) * 1000,
      easing: "linear",
      fill: "forwards",
    }
    const content = popup.animate(popupFrames, timing)
    const paper = shape.animate(shapeFrames, timing)
    popup.style.removeProperty("opacity")
    run = { animations: [content, paper], frames, open }

    // Settled open: the popup takes its own paper back, in the same frame.
    content.finished.then(
      () => {
        if (!open || run?.animations[0] !== content) return
        showPaper()
        stop()
      },
      () => {}
    )
  }

  // Hidden until the first frame, when Base UI has placed it.
  popup.style.setProperty("opacity", "0")
  frame = requestAnimationFrame(() => start(popup.hasAttribute("data-open")))
  const observer = new MutationObserver(() => {
    if (target === null) return
    const open = popup.hasAttribute("data-open")
    if (open !== target) start(open)
  })
  observer.observe(popup, { attributes: true, attributeFilter: ["data-open", "data-closed"] })
  const resize = new ResizeObserver(() => {
    if (target === null || !run?.frames || run.animations[0].playState !== "running") return
    if (`${popup.offsetWidth}x${popup.offsetHeight}` !== size) start(target, true)
  })
  resize.observe(popup)

  return () => {
    cancelAnimationFrame(frame)
    observer.disconnect()
    resize.disconnect()
    stop()
    showPaper()
    popup.style.removeProperty("opacity")
    popup.inert = false
  }
}

// A closing popup stays mounted while its springs run, so it goes inert at
// once, and focus inside it goes back to its trigger (the element that
// names it) now rather than when it unmounts: Escape then Enter never runs
// the item that was highlighted. Reopened, it takes input again.
function settleFocus(popup: HTMLElement, open: boolean) {
  if (open) {
    popup.inert = false
    return
  }
  const inside = popup.contains(document.activeElement)
  const triggerId = popup.getAttribute("aria-labelledby")
  const trigger = triggerId ? document.getElementById(triggerId) : null
  popup.inert = true
  if (inside && trigger) trigger.focus({ preventScroll: true })
}

// Sets one ref; returns how to clear it.
function setRef<T>(ref: React.Ref<T> | undefined, value: T | null) {
  if (typeof ref === "function") {
    const cleanup = ref(value)
    return typeof cleanup === "function" ? cleanup : () => ref(null)
  }
  if (ref) {
    ref.current = value
    return () => {
      ref.current = null
    }
  }
  return undefined
}

// One ref from up to three, for popups that also take a caller's ref.
function useMergedRefs<T>(a: React.Ref<T> | undefined, b: React.Ref<T> | undefined, c?: React.Ref<T>) {
  return React.useCallback(
    (value: T | null) => {
      const cleanups = [setRef(a, value), setRef(b, value), setRef(c, value)]
      return () => cleanups.forEach((cleanup) => cleanup?.())
    },
    [a, b, c]
  )
}

export { growFromTrigger, useGenie, useMergedRefs }
