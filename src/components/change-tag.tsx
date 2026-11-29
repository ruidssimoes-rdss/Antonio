"use client"

import { useEffect, useRef, useState, useSyncExternalStore, type ComponentProps } from "react"
import { cn } from "cn"

import { AiSparkleFilledIcon } from "@/components/icons"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { markOf } from "@/lib/marks"

const noop = () => () => {}

// Where the tooltip opens, for a list that needs it somewhere else.
type TipPlacement = Pick<ComponentProps<typeof TooltipContent>, "side" | "collisionAvoidance" | "collisionPadding">

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

// yyyy-mm-dd to "28 Nov".
function shortDate(date: string) {
  const [, month, day] = date.split("-").map(Number)
  return `${day} ${months[month - 1]}`
}

// Opens the tooltip while its row (the closest [data-change-row]) is hovered
// by a mouse or pen, or holds keyboard focus. In a command list the row is
// never focused, so the highlighted row (aria-selected) counts instead.
function useRowOpen() {
  const mark = useRef<HTMLSpanElement>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const row = mark.current?.closest<HTMLElement>("[data-change-row]")
    if (!row) return
    let hovered = false
    let focused = false
    const update = () => setOpen(hovered || focused || row.getAttribute("aria-selected") === "true")
    const enter = (event: PointerEvent) => {
      if (event.pointerType === "touch") return
      hovered = true
      update()
    }
    const leave = () => {
      hovered = false
      update()
    }
    const focusIn = (event: FocusEvent) => {
      focused = event.target instanceof Element && event.target.matches(":focus-visible")
      update()
    }
    const focusOut = () => {
      focused = false
      update()
    }
    row.addEventListener("pointerenter", enter)
    row.addEventListener("pointerleave", leave)
    row.addEventListener("focusin", focusIn)
    row.addEventListener("focusout", focusOut)
    const selected = new MutationObserver(update)
    selected.observe(row, { attributes: true, attributeFilter: ["aria-selected"] })
    return () => {
      row.removeEventListener("pointerenter", enter)
      row.removeEventListener("pointerleave", leave)
      row.removeEventListener("focusin", focusIn)
      row.removeEventListener("focusout", focusOut)
      selected.disconnect()
    }
  }, [])

  return { mark, open }
}

// The New or Updated mark of a page (its path, "/library/button"), from
// src/lib/marks.ts: a filled cobalt sparkle for New, a 6px cobalt dot for
// Updated, in a 12px box. Screen readers hear "New" or "Updated"; its row
// shows a tooltip, "New" or "Updated 29 Nov". Pages are built ahead of time,
// where the date is not known, so the built page carries the mark and the
// browser drops it once its 30 days are over.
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
  const { mark, open } = useRowOpen()
  return (
    <Tooltip open={open}>
      <TooltipTrigger
        render={<span ref={mark} />}
        role="img"
        aria-label={label}
        className={cn("pointer-events-none inline-flex size-3 shrink-0 items-center justify-center text-cobalt", className)}
      >
        {label === "New" ? (
          <AiSparkleFilledIcon className="size-3" />
        ) : (
          <span aria-hidden="true" className="size-1.5 rounded-full bg-cobalt" />
        )}
      </TooltipTrigger>
      <TooltipContent {...tooltip}>{tip}</TooltipContent>
    </Tooltip>
  )
}

export { ChangeTag }
