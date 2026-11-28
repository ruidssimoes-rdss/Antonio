"use client"

import * as React from "react"

// One moving highlight for a control: a single element under the items that
// travels to the one marked by `attribute` (data-highlighted in menus,
// data-pressed in a toggle group). It glides only on a change the user makes.
// On mount and on resize it is placed at once. With `fade`, a highlight that
// has nowhere to go fades out over 100ms, and the next item it lands on gets
// it instantly, with no glide from where it last was. Reduced motion: it jumps.
// The highlight takes the item's own corners, so in a joined group it is
// square where cells meet and rounded only at the outer ends.
// The container must be positioned and hold the highlight as a direct child
// marked data-glide-highlight; the hook returns the container's ref.

type GlideOptions = {
  attribute: string
  duration: string
  fade?: boolean
}

const reducedQuery = "(prefers-reduced-motion: reduce)"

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
    if (parent && parent !== container && !container.contains(parent)) break
    node = parent
  }
  return { x, y }
}

function useGlideHighlight<C extends HTMLElement>({ attribute, duration, fade = false }: GlideOptions) {
  // A callback ref, since a menu's paper mounts only when it opens.
  const [box, setBox] = React.useState<C | null>(null)

  React.useLayoutEffect(() => {
    const mark = box?.querySelector<HTMLElement>(":scope > [data-glide-highlight]")
    if (!box || !mark) return
    const reduce = window.matchMedia(reducedQuery)
    let shown = false
    let away = false

    const target = () =>
      away ? null : box.querySelector<HTMLElement>(`[${attribute}]:not([data-glide-highlight])`)

    const transition = (glide: boolean) => {
      if (reduce.matches) return "none"
      const opacity = fade ? `opacity var(--duration-overlay) var(--ease-even)` : ""
      const move = glide
        ? `translate ${duration} var(--ease-drum), width ${duration} var(--ease-drum), height ${duration} var(--ease-drum), border-radius ${duration} var(--ease-drum)`
        : ""
      return [move, opacity].filter(Boolean).join(", ") || "none"
    }

    const place = (glide: boolean) => {
      const item = target()
      if (!item) {
        if (shown) {
          mark.style.transition = transition(false)
          mark.style.opacity = "0"
          shown = false
        }
        return
      }
      // A highlight that was hidden lands where it is needed, unseen.
      const animate = glide && shown
      if (!animate) {
        mark.style.transition = "none"
      }
      const { x, y } = offsetIn(item, box)
      mark.style.translate = `${x}px ${y}px`
      mark.style.width = `${item.offsetWidth}px`
      mark.style.height = `${item.offsetHeight}px`
      mark.style.borderRadius = getComputedStyle(item).borderRadius
      const variant = item.getAttribute("data-variant")
      if (variant) mark.setAttribute("data-variant", variant)
      else mark.removeAttribute("data-variant")
      if (!animate) {
        void mark.offsetWidth
        mark.style.transition = transition(false)
      } else {
        mark.style.transition = transition(true)
      }
      mark.style.opacity = "1"
      shown = true
    }

    place(false)

    const changes = new MutationObserver(() => place(true))
    changes.observe(box, { subtree: true, attributes: true, attributeFilter: [attribute] })
    const resize = new ResizeObserver(() => {
      if (shown) place(false)
    })
    resize.observe(box)

    // Menus: leaving the paper fades the highlight; coming back brings it
    // back at once on whatever row is highlighted.
    const leave = () => {
      if (!fade) return
      away = true
      place(false)
    }
    const move = () => {
      if (!fade || !away) return
      away = false
      place(false)
    }
    const key = () => {
      if (!fade || !away) return
      away = false
      requestAnimationFrame(() => place(false))
    }
    box.addEventListener("pointerleave", leave)
    box.addEventListener("pointermove", move)
    box.addEventListener("keydown", key)

    return () => {
      changes.disconnect()
      resize.disconnect()
      box.removeEventListener("pointerleave", leave)
      box.removeEventListener("pointermove", move)
      box.removeEventListener("keydown", key)
    }
  }, [box, attribute, duration, fade])

  return setBox
}

export { useGlideHighlight, motionMs }
