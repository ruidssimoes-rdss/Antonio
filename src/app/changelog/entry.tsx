"use client"

import { useLayoutEffect, useRef, useState } from "react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"

// One change: its lead in the text colour, the rest quiet after it. A change
// longer than three lines shows three and More, which opens the rest in
// place; More shows only when the lines are really cut.
function Entry({ lead, stop, rest }: { lead: string; stop: string; rest: string }) {
  const text = useRef<HTMLParagraphElement>(null)
  const [open, setOpen] = useState(false)
  const [cut, setCut] = useState(false)

  useLayoutEffect(() => {
    const node = text.current
    if (!node || open) return
    const measure = () => setCut(node.scrollHeight > node.clientHeight + 1)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [open])

  return (
    <li className="flex max-w-prose flex-col items-start gap-1">
      <p ref={text} className={cn("text-sm text-muted-foreground", !open && "line-clamp-3")}>
        <span className="text-foreground">
          {lead}
          {rest ? stop : ""}
        </span>
        {rest && ` ${rest}`}
      </p>
      {(cut || open) && (
        <Button variant="link" size="sm" className="h-auto px-0" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Less" : "More"}
        </Button>
      )}
    </li>
  )
}

export { Entry }
