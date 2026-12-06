"use client"

import * as React from "react"
import { cn } from "cn"

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

// Corner Fold: a dog-ear on a page's outer top corner, a toggle that marks
// the page, as folding a paper page does. Open, it is a small quiet corner
// (16) with a fine diagonal edge that grows a little (20) on hover and
// focus, with a tooltip. Folded, a larger flap (36) in the faint brand with a
// brand edge and a soft shadow lies over the page, and the corner it came
// from is cut away to the backdrop, so the page reads as folded. The cut
// shows --corner-fold-backdrop, the surface behind the page (the page's
// ground; the page colour unless set).
//
// A real button with aria-pressed and a 44 hit area tucked into the corner.
// side "right" folds the top right corner (a right-hand or single page),
// "left" the top left (a left-hand page). shortcut toggles it from the
// keyboard anywhere on the page, outside fields and menus; give it to one
// fold at a time (in a spread, the right-hand page's).
//
// CornerFoldMark is the small filled corner on its own, 12 unless sized,
// for menus, thumbnails and badges.

function typingIn(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  if (target.isContentEditable) return true
  return Boolean(target.closest("input, textarea, select, [role=menu], [role=listbox], [role=combobox], [role=dialog] [role=textbox]"))
}

function CornerFold({
  folded,
  onFoldedChange,
  side = "right",
  label,
  tooltip,
  shortcut,
  className,
}: {
  folded: boolean
  onFoldedChange: (folded: boolean) => void
  side?: "left" | "right"
  // What the button does, for screen readers: "Fold the corner of page 8"
  // while open, "Unfold the corner of page 8" while folded.
  label: { fold: string; unfold: string }
  // The tooltip; the label's fold line unless set. None while folded.
  tooltip?: string
  // A single key (d) that toggles this fold.
  shortcut?: string
  className?: string
}) {
  const latest = React.useRef({ folded, onFoldedChange })
  React.useEffect(() => {
    latest.current = { folded, onFoldedChange }
  })
  React.useEffect(() => {
    if (!shortcut) return
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return
      if (event.key.toLowerCase() !== shortcut.toLowerCase() || typingIn(event.target)) return
      event.preventDefault()
      latest.current.onFoldedChange(!latest.current.folded)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [shortcut])

  const button = (
    <button
      type="button"
      data-slot="corner-fold"
      data-side={side}
      data-folded={folded || undefined}
      aria-pressed={folded}
      aria-label={folded ? label.unfold : label.fold}
      aria-keyshortcuts={shortcut?.toUpperCase()}
      onClick={() => onFoldedChange(!folded)}
      className={cn(
        "group/fold absolute top-0 z-10 size-11 outline-none",
        side === "right" ? "right-0 rounded-tr-lg" : "left-0 rounded-tl-lg",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
        className
      )}
    >
      {/* Open: the corner, a faint fill and its fine edge. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className={cn(
          "absolute -top-px size-4 transition-[scale,opacity] duration-quick ease-even group-hover/fold:scale-125 group-focus-visible/fold:scale-125 group-data-folded/fold:opacity-0 motion-reduce:transition-none",
          side === "right" ? "-right-px origin-top-right" : "-left-px origin-top-left"
        )}
      >
        <path d={side === "right" ? "M0 0H16V16Z" : "M0 0H16L0 16Z"} className="fill-muted" />
        <path d={side === "right" ? "M0 0L16 16" : "M16 0L0 16"} className="stroke-border" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      {/* Folded: the cut corner shows the backdrop, the flap lies over the page. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 36 36"
        className={cn(
          "pointer-events-none absolute -top-px size-9 overflow-visible opacity-0 transition-opacity duration-quick ease-even group-data-folded/fold:opacity-100 motion-reduce:transition-none",
          side === "right" ? "-right-px" : "-left-px"
        )}
      >
        <path d={side === "right" ? "M0 0H36V36Z" : "M0 0H36L0 36Z"} className="fill-(--corner-fold-backdrop,var(--background))" />
        <path
          d={side === "right" ? "M0 0L36 36H6A6 6 0 0 1 0 30Z" : "M36 0L0 36H30A6 6 0 0 0 36 30Z"}
          className="fill-[color-mix(in_oklab,var(--primary)_12%,var(--card))] stroke-primary drop-shadow-sm"
          strokeWidth="1"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </button>
  )
  // One tree open or folded, so the button keeps focus as it toggles.
  return (
    <Tooltip>
      <TooltipTrigger render={button} />
      {!folded && <TooltipContent side={side === "right" ? "left" : "right"}>{tooltip ?? label.fold}</TooltipContent>}
    </Tooltip>
  )
}

// The small filled corner: a folded page's mark.
function CornerFoldMark({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      data-slot="corner-fold-mark"
      aria-hidden="true"
      viewBox="0 0 12 12"
      className={cn("size-3 shrink-0 text-primary", className)}
      {...props}
    >
      <path d="M1.5 1H9A2 2 0 0 1 11 3V10.5Z" fill="currentColor" />
    </svg>
  )
}

export { CornerFold, CornerFoldMark }
