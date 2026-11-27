"use client"

// Squish after React Bits SquishSwitch.

import * as React from "react"
import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { cn } from "cn"

import { motionMs } from "@/components/ui/use-glide-highlight"

const reducedQuery = "(prefers-reduced-motion: reduce)"

// Where the thumb rests, in px from the left of the track's inside.
function restOf(thumb: HTMLElement, checked: boolean) {
  const track = thumb.parentElement
  if (!track || !checked) return 0
  return track.clientWidth - thumb.offsetWidth
}

// On toggle the thumb stretches while it travels (1.4 times its width at the
// middle) and squashes into the end (0.9, then settles), 300ms on the drum
// curve, with the Web Animations API. Drag to scrub: the thumb follows the
// pointer, stretching with speed, and flips on release past the middle; the
// click that follows a drag is swallowed. Keyboard, labels and checked state
// stay Base UI's. Reduced motion: no stretch, no scale, no colour fade.
function useSquish() {
  const [root, setRoot] = React.useState<HTMLElement | null>(null)

  React.useEffect(() => {
    const thumb = root?.querySelector<HTMLElement>("[data-slot=switch-thumb]")
    if (!root || !thumb) return
    const reduce = window.matchMedia(reducedQuery)
    let checked = root.hasAttribute("data-checked")
    // Set while a drag is in hand, so the flip it causes starts from the pointer.
    let from: number | null = null

    function squish(start: number, end: number) {
      if (!thumb || reduce.matches) return
      const mid = (start + end) / 2
      const travel = Math.abs(end - start) > 0.5
      const origin = end > start ? "left center" : "right center"
      thumb.getAnimations().forEach((animation) => animation.cancel())
      thumb.animate(
        travel
          ? [
              { translate: `${start}px 0`, scale: "1 1", transformOrigin: origin },
              { translate: `${mid}px 0`, scale: "1.4 1", transformOrigin: origin, offset: 0.5 },
              { translate: `${end}px 0`, scale: "0.9 1", transformOrigin: origin, offset: 0.8 },
              { translate: `${end}px 0`, scale: "1 1", transformOrigin: origin },
            ]
          : [{ scale: "0.9 1" }, { scale: "1 1" }],
        { duration: motionMs("--duration-move", 300), easing: getComputedStyle(thumb).getPropertyValue("--ease-drum").trim() || "ease-out" }
      )
    }

    const changes = new MutationObserver(() => {
      const next = root.hasAttribute("data-checked")
      if (next === checked) return
      const start = from ?? restOf(thumb, checked)
      checked = next
      from = null
      thumb.style.translate = ""
      thumb.style.scale = ""
      squish(start, restOf(thumb, next))
    })
    changes.observe(root, { attributes: true, attributeFilter: ["data-checked"] })

    // Scrub.
    let drag: AbortController | null = null
    let swallow = false

    function onPointerDown(event: PointerEvent) {
      if (!root || !thumb || event.button !== 0 || root.hasAttribute("data-disabled") || reduce.matches) return
      const track = thumb.parentElement
      if (!track) return
      const startX = event.clientX
      const rest = restOf(thumb, checked)
      const span = track.clientWidth - thumb.offsetWidth
      let moved = false
      let position = rest
      let lastX = startX
      let lastTime = performance.now()

      drag?.abort()
      drag = new AbortController()
      const options = { signal: drag.signal }

      window.addEventListener(
        "pointermove",
        (move) => {
          if (!moved && Math.abs(move.clientX - startX) < 3) return
          moved = true
          const now = performance.now()
          const speed = Math.abs(move.clientX - lastX) / Math.max(1, now - lastTime)
          lastX = move.clientX
          lastTime = now
          position = Math.min(span, Math.max(0, rest + move.clientX - startX))
          thumb.getAnimations().forEach((animation) => animation.cancel())
          thumb.style.translate = `${position}px 0`
          thumb.style.scale = `${1 + Math.min(0.4, speed * 0.25)} 1`
        },
        options
      )

      const finish = () => {
        drag?.abort()
        drag = null
        if (!moved) return
        swallow = true
        // The click, if any, comes right after pointerup.
        window.setTimeout(() => (swallow = false), 0)
        const flip = position > span / 2 !== checked
        if (flip) {
          from = position
          swallow = false
          root.click()
          swallow = true
          window.setTimeout(() => (swallow = false), 0)
        } else {
          thumb.style.translate = ""
          thumb.style.scale = ""
          squish(position, rest)
        }
      }
      window.addEventListener("pointerup", finish, options)
      window.addEventListener("pointercancel", finish, options)
    }

    function onClick(event: MouseEvent) {
      if (!swallow) return
      swallow = false
      event.preventDefault()
      event.stopPropagation()
    }

    root.addEventListener("pointerdown", onPointerDown)
    root.addEventListener("click", onClick, true)
    return () => {
      changes.disconnect()
      drag?.abort()
      root.removeEventListener("pointerdown", onPointerDown)
      root.removeEventListener("click", onClick, true)
    }
  }, [root])

  return setRoot
}

function Switch({
  className,
  size = "default",
  ...props
}: SwitchPrimitive.Root.Props & {
  size?: "sm" | "default"
}) {
  const squish = useSquish()
  return (
    <SwitchPrimitive.Root
      ref={squish}
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 touch-pan-y items-center rounded-[6px] border border-transparent transition-[background-color,scale] duration-[320ms,var(--duration-quick)] ease-even outline-none group-has-[:focus-visible]/field-label:border-transparent group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 hover:scale-[1.035] focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[size=default]:h-[18px] data-[size=default]:w-[32px] data-[size=sm]:h-[14px] data-[size=sm]:w-[24px] motion-reduce:transition-none motion-reduce:hover:scale-100 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:bg-primary data-unchecked:bg-control-edge data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover:scale-100",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none block rounded-[4px] bg-background ring-0 group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 group-data-[size=default]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=sm]/switch:data-checked:translate-x-[calc(100%-2px)] data-checked:bg-primary-foreground dark:data-unchecked:bg-muted-foreground group-data-[size=default]/switch:data-unchecked:translate-x-0 group-data-[size=sm]/switch:data-unchecked:translate-x-0"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
