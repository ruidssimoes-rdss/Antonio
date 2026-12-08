"use client"

import * as React from "react"

import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

// António's one moving highlight. A single element (the mark) inside a list
// travels from row to row by transform; width and height animate only when
// two rows differ in size. It works two ways:
//
// Fluid hover (`rows`): the mark lights the row nearest the pointer along the
// list's axis (y for lists, x for strips, both for a grid), so the gaps and
// padding between rows never go dark. On entering the list it fades in on
// the row under the pointer, with no slide from where it last was; on
// leaving it fades out over 100. Keyboard focus moving through the rows moves
// it too. A control inside the list marked data-fluid-skip (a row's own icon
// button) keeps its own hover: while the pointer is on it, or it has focus,
// the mark steps away; a marker outside the list does not reach into it.
// Disabled rows are skipped. A list ends at its own container: rows inside a
// nested fluid list belong to that list, and so does the pointer or focus on
// it (the outer mark steps away), so a group label or divider between two
// lists is never crossed and only one mark shows. A list mounted later
// inside one that has started starts too. Touch (hover: none) has no hover
// highlight.
//
// Follow (`follow`): the mark sits on the row matching a selector, kept
// by the piece itself: data-highlighted in menus (pointer and keyboard both),
// data-pressed in a Toggle Group, aria-current in the header dock. With
// `fade`, a mark with nowhere to go fades out, and the next row it lands on
// gets it fresh; while the pointer is still inside the list it holds the last
// row instead, so the gaps never go dark.
//
// Either way it glides only on a change the user makes: on mount and on
// resize it is placed at once. A glide that is retargeted mid travel starts
// from where the mark is. Reduced motion: no travel, the mark appears on its
// row with a fade.
// The container holds the mark, marked data-fluid-mark="<mark>" (default
// "hover"), as a direct child or inside an inner box; the mark's parent must
// be positioned. Rows paint above it, so a row's own selected fill stays as
// it is. With `rows`, the row under the mark carries data-lit, so its text
// can lift to the text colour in step with the mark (data-lit:text-foreground)
// instead of on the pointer's own hover, which misses the gaps between rows.
// The hook returns the container's ref.

type FluidHoverOptions = {
  rows?: string
  follow?: string
  axis?: "x" | "y" | "both"
  duration?: string
  fade?: boolean
  mark?: string
}

// A motion variable from globals.css in ms, for the Web Animations API. The
// build may write 300ms as .3s, so both units are read.
function motionMs(name: string, fallback: number) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  const number = parseFloat(value)
  if (Number.isNaN(number)) return fallback
  return value.endsWith("ms") ? number : value.endsWith("s") ? number * 1000 : number
}

// Offset of an item inside the container, by layout, so it ignores the
// menus' open zoom.
function offsetIn(item: HTMLElement, container: HTMLElement) {
  let x = 0
  let y = 0
  let node: HTMLElement | null = item
  while (node && node !== container) {
    x += node.offsetLeft
    y += node.offsetTop
    const parent = node.offsetParent as HTMLElement | null
    if (parent && parent !== container && !container.contains(parent)) {
      // The container is not the offset parent: measure from its box.
      const inner = parent.getBoundingClientRect()
      const outer = container.getBoundingClientRect()
      x += inner.left - outer.left + container.scrollLeft
      y += inner.top - outer.top + container.scrollTop
      break
    }
    node = parent
  }
  return { x, y }
}

const disabledRow = "[data-disabled]:not([data-disabled='false']), [aria-disabled='true'], :disabled"

// Dividers and group labels end a list: the mark never travels across one.
const boundary = "[role=separator], [data-slot$=separator], [data-slot$=label], [cmdk-group-heading]"

function crossesBoundary(box: HTMLElement, from: HTMLElement, to: HTMLElement) {
  const [a, b] = from.compareDocumentPosition(to) & Node.DOCUMENT_POSITION_FOLLOWING ? [from, to] : [to, from]
  return [...box.querySelectorAll(boundary)].some(
    (line) =>
      a.compareDocumentPosition(line) & Node.DOCUMENT_POSITION_FOLLOWING &&
      line.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING &&
      !line.contains(a) &&
      !line.contains(b)
  )
}

// The attribute names a selector reads, for the MutationObserver.
function attributesOf(selector: string) {
  return [...selector.matchAll(/\[([\w-]+)/g)].map((match) => match[1])
}

function useFluidHover<C extends HTMLElement>({
  rows,
  follow,
  axis = "y",
  duration = "var(--duration-quick)",
  fade = Boolean(rows),
  mark = "hover",
}: FluidHoverOptions) {
  // A callback ref, since a menu's paper mounts only when it opens.
  const [box, setBox] = React.useState<C | null>(null)

  React.useLayoutEffect(() => {
    // The mark is the box's own: not one of a nested list inside it. A list
    // that has started outside the box (one this box is mounted into later)
    // does not make the mark someone else's.
    const el = box
      ? [...box.querySelectorAll<HTMLElement>(`[data-fluid-mark="${mark}"]`)].find((found) => {
          const owner = found.parentElement?.closest("[data-fluid]")
          return !owner || owner === box || !box.contains(owner)
        })
      : undefined
    if (!box || !el) return
    box.setAttribute("data-fluid", "")
    // Offsets are measured from the mark's own positioned parent.
    const frame = () => (el.offsetParent as HTMLElement | null) ?? box
    const hoverable = window.matchMedia("(hover: hover)")
    let shown = false
    let current: HTMLElement | null = null
    let pointer: { x: number; y: number } | null = null

    // Rows of this list: not disabled, on screen, and not inside a nested list.
    const rowsOf = () =>
      rows
        ? [...box.querySelectorAll<HTMLElement>(rows)].filter(
            (row) =>
              !row.matches(disabledRow) &&
              row.closest("[data-fluid]") === box &&
              row.getClientRects().length > 0
          )
        : []

    const nearest = (x: number, y: number) => {
      let best: HTMLElement | null = null
      let distance = Infinity
      for (const row of rowsOf()) {
        const rect = row.getBoundingClientRect()
        const dx = x < rect.left ? rect.left - x : x > rect.right ? x - rect.right : 0
        const dy = y < rect.top ? rect.top - y : y > rect.bottom ? y - rect.bottom : 0
        const d = axis === "x" ? dx : axis === "y" ? dy : Math.hypot(dx, dy)
        if (d < distance) {
          distance = d
          best = row
        }
      }
      return best
    }

    const fadeIn = fade ? "opacity var(--duration-quick) var(--ease-drum)" : ""
    const fadeOut = fade ? "opacity var(--duration-overlay) var(--ease-even)" : "none"
    const travel = `translate ${duration} var(--ease-drum), width ${duration} var(--ease-drum), height ${duration} var(--ease-drum), border-radius ${duration} var(--ease-drum)`

    const show = (item: HTMLElement, glide: boolean) => {
      // A mark that was hidden lands where it is needed, unseen, then fades in.
      const animate =
        glide &&
        shown &&
        !prefersReducedMotion(box) &&
        !(current && current !== item && crossesBoundary(box, current, item))
      // The transition goes on before the new place, or the browser jumps.
      el.style.transition = animate ? [travel, fadeIn].filter(Boolean).join(", ") : "none"
      const { x, y } = offsetIn(item, frame())
      el.style.translate = `${x}px ${y}px`
      el.style.width = `${item.offsetWidth}px`
      el.style.height = `${item.offsetHeight}px`
      el.style.borderRadius = getComputedStyle(item).borderRadius
      const variant = item.getAttribute("data-variant")
      if (variant) el.setAttribute("data-variant", variant)
      else el.removeAttribute("data-variant")
      if (!animate) {
        void el.offsetWidth
        el.style.transition = fadeIn || "none"
      }
      el.style.opacity = "1"
      shown = true
      if (rows && current !== item) {
        current?.removeAttribute("data-lit")
        item.setAttribute("data-lit", "")
      }
      current = item
    }

    const hide = () => {
      if (!shown) return
      el.style.transition = fadeOut
      el.style.opacity = "0"
      shown = false
      current?.removeAttribute("data-lit")
      current = null
    }

    // Follow: the row the piece marks.
    let away = false
    const followed = () =>
      follow && !away
        ? [...box.querySelectorAll<HTMLElement>(follow)].find((item) => item !== el) ?? null
        : null

    const placeFollowed = (glide: boolean) => {
      const item = followed()
      if (item) show(item, glide)
      else if (!(fade && pointer && current?.isConnected)) hide()
    }

    // Fluid hover: the row nearest the pointer.
    const placeNearest = (glide: boolean) => {
      if (!pointer) return
      const item = nearest(pointer.x, pointer.y)
      if (!item) hide()
      else if (item !== current || !shown) show(item, glide)
    }

    if (follow) placeFollowed(false)

    const observed = follow ? attributesOf(follow) : []
    const changes = new MutationObserver((records) => {
      // The marked row changed, or the row under the mark left (a search
      // that filters every row out): place it again, or hide it.
      if (
        follow &&
        (records.some((record) => record.type === "attributes" && observed.includes(record.attributeName ?? "")) ||
          (current && !current.isConnected))
      ) {
        placeFollowed(true)
      }
      if (rows) {
        // Rows came, went or changed state (a nav filter): stay on a row that
        // is still there, or move to the nearest one.
        if (pointer) placeNearest(true)
        else if (current && !rowsOf().includes(current)) hide()
      }
    })
    changes.observe(box, {
      subtree: true,
      childList: Boolean(rows || follow),
      attributes: true,
      attributeFilter: [...observed, ...(rows ? ["hidden", "data-disabled", "aria-disabled", "class"] : [])],
    })

    const resize = new ResizeObserver(() => {
      if (shown && current?.isConnected) show(current, false)
    })
    resize.observe(box)

    const usesPointer = (event: PointerEvent) => event.pointerType !== "touch" && hoverable.matches

    // A skip marker inside this list, or a nested list that has started: the
    // pointer or focus there is not this list's.
    const skipped = (target: EventTarget | null) => {
      if (!rows || !(target instanceof Element)) return false
      const skip = target.closest("[data-fluid-skip]")
      return (skip !== null && box.contains(skip)) || target.closest("[data-fluid]") !== box
    }

    const onMove = (event: PointerEvent) => {
      if (!usesPointer(event)) return
      if (skipped(event.target)) {
        pointer = null
        hide()
        return
      }
      pointer = { x: event.clientX, y: event.clientY }
      if (rows) placeNearest(true)
      else if (fade && away) {
        away = false
        placeFollowed(false)
      }
    }
    const onLeave = (event: PointerEvent) => {
      if (!usesPointer(event)) return
      pointer = null
      if (rows) {
        if (!box.contains(document.activeElement) || !document.activeElement?.matches(":focus-visible")) hide()
      } else if (fade) {
        away = true
        placeFollowed(false)
      }
    }
    // Rows scrolling under a still pointer.
    const onScroll = () => {
      if (rows && pointer) placeNearest(false)
    }

    // Keyboard: focus moving through the rows moves the mark.
    const onFocus = (event: FocusEvent) => {
      if (rows) {
        const target = event.target as HTMLElement
        if (!target.matches(":focus-visible")) return
        if (skipped(target)) return hide()
        // The focused element is the row, inside it, or holds it (a tree item).
        const row = target.closest<HTMLElement>(rows) ?? target.querySelector<HTMLElement>(rows)
        if (row && rowsOf().includes(row)) show(row, true)
      } else if (fade && away) {
        away = false
        requestAnimationFrame(() => placeFollowed(false))
      }
    }
    const onBlur = (event: FocusEvent) => {
      if (!rows || pointer) return
      if (!box.contains(event.relatedTarget as Node | null)) hide()
    }
    const onKey = () => {
      if (!rows && fade && away) {
        away = false
        requestAnimationFrame(() => placeFollowed(false))
      }
    }

    box.addEventListener("pointermove", onMove)
    box.addEventListener("pointerenter", onMove)
    box.addEventListener("pointerleave", onLeave)
    box.addEventListener("focusin", onFocus)
    box.addEventListener("focusout", onBlur)
    box.addEventListener("keydown", onKey)
    window.addEventListener("scroll", onScroll, true)

    return () => {
      current?.removeAttribute("data-lit")
      changes.disconnect()
      resize.disconnect()
      box.removeEventListener("pointermove", onMove)
      box.removeEventListener("pointerenter", onMove)
      box.removeEventListener("pointerleave", onLeave)
      box.removeEventListener("focusin", onFocus)
      box.removeEventListener("focusout", onBlur)
      box.removeEventListener("keydown", onKey)
      window.removeEventListener("scroll", onScroll, true)
    }
  }, [box, rows, follow, axis, duration, fade, mark])

  return setBox
}

// The mark's own classes; each piece adds its fill.
const fluidMark = "pointer-events-none absolute top-0 left-0 rounded-md opacity-0"

export { useFluidHover, fluidMark, motionMs }
