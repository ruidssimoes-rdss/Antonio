"use client"

import * as React from "react"
import { cn } from "cn"

import { clamp } from "@/components/ui/use-motion"

// Page Lines: a line for each part of a long page. The part being read has
// the longest line, and it fills as you go. Pointed at, or under a finger
// that slides along them, the lines say their names; letting go takes you
// there. Scroll Progress shows how far; this shows where.
// Reduced motion: the page jumps instead of travelling.

type PagePart = { id: string; title: string }

function PageLines({
  parts,
  side = "left",
  label = "On this page",
  className,
  ...props
}: Omit<React.ComponentProps<"nav">, "children"> & {
  // The id of each part's element on the page, in order.
  parts: PagePart[]
  // The side of the page it stands on. The names open towards the text.
  side?: "left" | "right"
  label?: string
}) {
  const [at, setAt] = React.useState(0)
  const [read, setRead] = React.useState(0)
  const [near, setNear] = React.useState(-1)
  React.useEffect(() => {
    let frame = 0
    const measure = () => {
      frame = 0
      const places = parts.map(({ id }) => document.getElementById(id)?.getBoundingClientRect())
      let scroller = document.getElementById(parts[0]?.id ?? "")?.parentElement ?? null
      while (scroller && !/auto|scroll/.test(getComputedStyle(scroller).overflowY)) scroller = scroller.parentElement
      const box = scroller?.getBoundingClientRect() ?? { top: 0, height: window.innerHeight }
      const page = scroller ?? document.documentElement
      const line = box.top + box.height / 3
      const ended = page.scrollTop + page.clientHeight >= page.scrollHeight - 4 && page.scrollTop > 0
      const now = ended ? parts.length - 1 : Math.max(0, places.findLastIndex((place) => place && place.top <= line))
      const place = places[now]
      setAt(now)
      setRead(ended ? 1 : place ? clamp((line - place.top) / place.height, 0, 1) : 0)
    }
    const later = () => {
      frame ||= requestAnimationFrame(measure)
    }
    later()
    // Scrolling does not bubble, so this hears it from any scroller on the way.
    document.addEventListener("scroll", later, { capture: true, passive: true })
    window.addEventListener("resize", later)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener("scroll", later, { capture: true })
      window.removeEventListener("resize", later)
    }
  }, [parts])

  const go = (index: number) => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    document.getElementById(parts[index].id)?.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" })
  }
  const under = (event: React.PointerEvent) => {
    const box = event.currentTarget.getBoundingClientRect()
    return clamp(Math.floor(((event.clientY - box.top) / box.height) * parts.length), 0, parts.length - 1)
  }
  return (
    <nav
      data-slot="page-lines"
      aria-label={label}
      onPointerDown={(event) => setNear(under(event))}
      onPointerMove={(event) => setNear(under(event))}
      onPointerLeave={() => setNear(-1)}
      onPointerUp={(event) => {
        go(under(event))
        if (event.pointerType !== "mouse") setNear(-1)
      }}
      className={cn("flex w-fit touch-none flex-col", className)}
      {...props}
    >
      {parts.map(({ id, title }, i) => (
        <button
          key={id}
          type="button"
          aria-label={title}
          aria-current={at === i ? "location" : undefined}
          onFocus={(event) => event.currentTarget.matches(":focus-visible") && setNear(i)}
          onBlur={() => setNear(-1)}
          onClick={(event) => event.detail === 0 && go(i)}
          className={cn("relative flex h-7 w-10 items-center rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:h-9", side === "right" && "justify-end")}
        >
          <span
            style={{ width: near >= 0 ? ([30, 22, 14, 10][Math.abs(near - i)] ?? 8) : at === i ? 28 : 12 }}
            className="block h-0.5 overflow-hidden rounded-full bg-control-edge transition-[width] duration-move ease-drum motion-reduce:transition-none"
          >
            <span className="block h-full bg-foreground" style={{ width: i < at ? "100%" : i === at ? `${Math.max(18, read * 100)}%` : 0 }} />
          </span>
          <span
            aria-hidden="true"
            className={cn(
              side === "right" ? "right-10" : "left-10",
              "pointer-events-none absolute z-10 rounded-lg bg-popover px-2.5 py-1.5 text-sm whitespace-nowrap text-popover-foreground shadow-paper transition-[opacity,translate] duration-quick ease-drum motion-reduce:transition-none",
              near === i ? "opacity-100" : side === "right" ? "translate-x-1 opacity-0" : "-translate-x-1 opacity-0"
            )}
          >
            {title}
          </span>
        </button>
      ))}
    </nav>
  )
}

export { PageLines }
export type { PagePart }
