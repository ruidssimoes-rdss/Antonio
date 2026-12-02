"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "cn"

import { PencilIcon, TrashIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { menuPaper, menuRow } from "@/components/ui/dropdown-menu"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

// The Icons page's row: a menu drawn open in place with the paper and row
// classes dropdown-menu.tsx exports, as the Size page draws its menus (an
// open Dropdown Menu floats over the page). The row carries the menu's
// hover. A client file, since those classes live in a client module.
function RowInMenu() {
  return (
    <div className={cn(menuPaper, "w-50 max-w-full")}>
      <div className={cn(menuRow, "bg-popover-accent")}>
        <PencilIcon />
        Rename
      </div>
    </div>
  )
}

// The icon button with its Tooltip held open, as drawn. The Tooltip floats
// over the page, so it is open only while its button is in view and clear
// of the header (120 from the window's top); otherwise it would ride over
// the header or flip under the button as the page scrolls.
function HeldTooltip() {
  const trigger = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const element = trigger.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setOpen(entry.isIntersecting), {
      rootMargin: "-120px 0px 0px 0px",
      threshold: 1,
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return (
    <Tooltip open={open}>
      <TooltipTrigger ref={trigger} render={<Button variant="ghost" size="icon" aria-label="Delete booking" />}>
        <TrashIcon />
      </TooltipTrigger>
      <TooltipContent>Delete booking</TooltipContent>
    </Tooltip>
  )
}

export { HeldTooltip, RowInMenu }
