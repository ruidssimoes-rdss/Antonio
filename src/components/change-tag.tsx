"use client"

import { useEffect, useRef, useState, useSyncExternalStore, type ComponentProps } from "react"
import { cn } from "cn"

import { AiSparkleFilledIcon } from "@/components/icons"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { markOf } from "@/lib/marks"

const noop = () => () => {}

// Where the tooltip opens, for a list that needs it somewhere else.
type TipPlacement = Pick<ComponentProps<typeof TooltipContent>, "side" | "align" | "alignOffset" | "collisionAvoidance" | "collisionPadding">

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

// yyyy-mm-dd to "28 Nov".
function shortDate(date: string) {
  const [, month, day] = date.split("-").map(Number)
  return `${day} ${months[month - 1]}`
}

// Opens the tooltip only while the pointer (a mouse or pen) is on the mark
// itself: within a 16 by 16 box around it, read from the row (the closest
// [data-change-row]) as the pointer moves, since in a tile the row's one link
// lies over the mark. The mark lets the pointer through, so the row keeps
// its hover, hand and click everywhere. The keyboard has no mark to rest on,
// so the tooltip also shows while the row holds keyboard focus.
const hitBox = 16

function useMarkOpen() {
  const mark = useRef<HTMLSpanElement>(null)
  const [over, setOver] = useState(false)
  const [focused, setFocused] = useState(false)

  useEffect(() => {
    const own = mark.current
    const row = own?.closest<HTMLElement>("[data-change-row]")
    if (!own || !row) return
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return
      const box = own.getBoundingClientRect()
      const x = box.left + box.width / 2
      const y = box.top + box.height / 2
      const half = Math.max(hitBox, box.width, box.height) / 2
      setOver(Math.abs(event.clientX - x) <= half && Math.abs(event.clientY - y) <= half)
    }
    const leave = () => setOver(false)
    const focusIn = (event: FocusEvent) => setFocused(event.target instanceof Element && event.target.matches(":focus-visible"))
    const focusOut = () => setFocused(false)
    row.addEventListener("pointermove", move)
    row.addEventListener("pointerleave", leave)
    row.addEventListener("focusin", focusIn)
    row.addEventListener("focusout", focusOut)
    return () => {
      row.removeEventListener("pointermove", move)
      row.removeEventListener("pointerleave", leave)
      row.removeEventListener("focusin", focusIn)
      row.removeEventListener("focusout", focusOut)
    }
  }, [])

  return { mark, open: over || focused }
}

// The New or Updated mark of a page (its path, "/library/button"), from
// src/lib/marks.ts: a filled cobalt sparkle for New, a 6px cobalt dot for
// Updated, in a 12px box with a 16px hit area. Screen readers hear "New" or
// "Updated"; the mark shows a tooltip, "New" or "Updated 29 Nov", above it,
// that the pointer passes through, so the row keeps its hover and its click
// everywhere. Pages are built ahead of time, where the date is not known, so
// the built page carries the mark and the browser drops it once its 30 days
// are over.
function ChangeTag({ page, className, tooltip }: { page: string; className?: string; tooltip?: TipPlacement }) {
  const key = page.replace(/^\//, "")
  const mark = useSyncExternalStore(
    noop,
    () => markOf(key, Date.now()),
    () => markOf(key, -Infinity)
  )
  if (!mark) return null
  const label = mark.kind === "new" ? "New" : "Updated"
  const tip = mark.kind === "updated" ? `Updated ${shortDate(mark.date)}` : label
  return <Mark label={label} tip={tip} className={className} tooltip={tooltip} />
}

function Mark({ label, tip, className, tooltip }: { label: string; tip: string; className?: string; tooltip?: TipPlacement }) {
  const { mark, open } = useMarkOpen()
  return (
    <Tooltip open={open} disableHoverablePopup>
      <TooltipTrigger
        render={<span ref={mark} />}
        role="img"
        aria-label={label}
        className={cn(
          "pointer-events-none inline-flex size-3 shrink-0 items-center justify-center text-cobalt",
          className
        )}
      >
        {label === "New" ? (
          <AiSparkleFilledIcon className="size-3" />
        ) : (
          <span aria-hidden="true" className="size-1.5 rounded-full bg-cobalt" />
        )}
      </TooltipTrigger>
      <TooltipContent side="top" {...tooltip} className="pointer-events-none select-none">
        {tip}
      </TooltipContent>
    </Tooltip>
  )
}

export { ChangeTag }
