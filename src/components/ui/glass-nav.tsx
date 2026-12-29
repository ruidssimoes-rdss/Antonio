"use client"

import * as React from "react"
import { cn } from "cn"

import type { IconComponent } from "@/components/icons"
import { Kbd } from "@/components/ui/kbd"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

// Glass Nav: an app's few main places on one bar of glass that floats
// over the page. The place you are in is a solid pill with its icon and name;
// the rest are icons. The pill glides to a place the moment it is pressed.
// The glass follows the theme, light by Day and smoked by Night, and is solid
// enough to read over a white page, a painting or a photograph. It holds three to five places.
//
// Names stay findable: a tooltip with a pointer, and on touch a finger that
// slides along the bar opens each name in turn and goes where it is lifted.
//
// GlassButton is one round control in the same glass (Search, a menu), and
// GlassBar the bare material, for a bar of an app's own controls.

const glass = "glass-lit relative isolate flex items-center bg-nav text-nav-text shadow-nav backdrop-blur-xl backdrop-saturate-180"

const press = "outline-none transition-[scale,color,background-color] duration-quick ease-drum focus-visible:ring-3 focus-visible:ring-ring/60 active:scale-94"

function GlassBar({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="glass-bar" className={cn(glass, "gap-0.5 rounded-nav p-1", className)} {...props} />
}

function Tip({ tip, keys, side, children }: { tip: string; keys?: string; side: "top" | "bottom"; children: React.ReactElement }) {
  return (
    <Tooltip>
      <TooltipTrigger render={children} />
      <TooltipContent side={side} sideOffset={10}>
        {tip}
        {keys && <Kbd>{keys}</Kbd>}
      </TooltipContent>
    </Tooltip>
  )
}

function GlassButton({ label, keys, tipSide = "bottom", className, children, ...props }: Omit<React.ComponentProps<"button">, "aria-label"> & { label: string; keys?: string; tipSide?: "top" | "bottom" }) {
  return (
    <Tip tip={label} keys={keys} side={tipSide}>
      <button type="button" data-slot="glass-button" aria-label={label} className={cn(glass, press, "size-13 shrink-0 justify-center rounded-nav hover:bg-nav-hover [&_svg]:size-5.5", className)} {...props}>
        {children}
      </button>
    </Tip>
  )
}

type GlassNavItem = { label: string; href: string; icon: IconComponent; active?: boolean }

// The place shown last, so the pill glides on from it when the next page
// brings a bar of its own.
const last = new Map<string, string>()

type GlassNavProps = Omit<React.ComponentProps<"nav">, "children"> & {
  label: string
  items: GlassNavItem[]
  /** What draws a link: the router's own Link, or an anchor. */
  link?: React.ElementType
  tipSide?: "top" | "bottom"
}

function GlassNav({ label, items, link: Link = "a", tipSide = "bottom", className, ...props }: GlassNavProps) {
  const root = React.useRef<HTMLUListElement>(null)
  const pill = React.useRef<HTMLLIElement>(null)
  const current = items.find(({ active }) => active)?.href ?? null
  // A place pressed or slid to, ahead of the page it opens. It lapses when
  // the page arrives, and a new bar starts on the place shown last.
  const [ahead, setAhead] = React.useState<{ of: string | null; href: string | null } | null>(() => {
    const from = last.get(label)
    return from !== undefined && items.some(({ href }) => href === from) ? { of: current, href: from } : null
  })
  const shown = ahead && ahead.of === current ? ahead.href : current

  // Where the pill ends up: every place but the shown one is one cell wide.
  const fit = React.useCallback(() => {
    const cells = Array.from(root.current?.querySelectorAll<HTMLElement>("[data-place]") ?? [])
    const at = cells.findIndex(({ dataset }) => dataset.place === shown)
    if (!pill.current || !root.current) return
    root.current.toggleAttribute("data-placed", at >= 0)
    if (at < 0) return
    const icon = cells[at].querySelector<HTMLElement>("[data-part=icon]")!.offsetWidth
    const name = cells[at].querySelector<HTMLElement>("[data-part=name]")!.offsetWidth
    pill.current.style.width = `${icon + name}px`
    pill.current.style.translate = `${at * icon}px 0`
  }, [shown])

  React.useLayoutEffect(fit, [fit])

  React.useEffect(() => {
    if (current) last.set(label, current)
    // The first place is taken without a glide; every one after it glides.
    const frame = requestAnimationFrame(() => {
      root.current?.setAttribute("data-glides", "")
      setAhead(null)
    })
    return () => cancelAnimationFrame(frame)
  }, [current, label])

  React.useEffect(() => {
    window.addEventListener("resize", fit)
    document.fonts?.ready.then(fit)
    return () => window.removeEventListener("resize", fit)
  }, [fit])

  const go = (href: string | null) => setAhead({ of: current, href })

  // A finger along the bar: the place under it opens, and lifting goes there.
  const slid = React.useRef(false)
  const under = (x: number) => {
    const box = root.current!.getBoundingClientRect()
    return items[Math.min(items.length - 1, Math.max(0, Math.floor(((x - box.left) / box.width) * items.length)))].href
  }
  const from = React.useRef<number | null>(null)

  return (
    <nav data-slot="glass-nav" aria-label={label} className={cn(glass, "shrink-0 rounded-nav p-1", className)} {...props}>
      <ul
        ref={root}
        className="relative flex touch-none select-none"
        onPointerDown={(event) => {
          if (event.pointerType === "mouse") return
          from.current = event.clientX
          slid.current = false
        }}
        onPointerMove={(event) => {
          if (from.current === null) return
          if (!slid.current && Math.abs(event.clientX - from.current) < 10) return
          if (!slid.current) event.currentTarget.setPointerCapture(event.pointerId)
          slid.current = true
          const over = under(event.clientX)
          if (over !== shown) go(over)
        }}
        onPointerUp={(event) => {
          from.current = null
          if (!slid.current) return
          root.current?.querySelector<HTMLElement>(`[data-place="${CSS.escape(under(event.clientX))}"]`)?.click()
        }}
        onPointerCancel={() => {
          from.current = null
          go(current)
        }}
      >
        <li ref={pill} aria-hidden="true" className="absolute inset-y-0 left-0 -z-10 hidden rounded-nav-place bg-nav-pill shadow-thumb in-data-glides:transition-[translate,width] in-data-glides:duration-move in-data-glides:ease-drum in-data-placed:block motion-reduce:transition-none" />
        {items.map(({ label: name, href, icon: Icon }) => {
          const on = href === shown
          const place = (
            <Link
              href={href}
              data-place={href}
              aria-label={name}
              aria-current={href === current ? "page" : undefined}
              draggable={false}
              onClick={() => go(href)}
              className={cn("flex h-11 items-center rounded-nav-place", press, on ? "text-nav-ink not-in-data-placed:bg-nav-pill" : "text-nav-text/88 hover:text-nav-text")}
            >
              <span data-part="icon" className="flex w-12 shrink-0 justify-center max-sm:w-(--size-nav-place)">
                <Icon className="size-5.5" />
              </span>
              <span className={cn("grid in-data-glides:transition-[grid-template-columns,opacity] in-data-glides:duration-move in-data-glides:ease-drum motion-reduce:transition-none", on ? "grid-cols-[1fr]" : "grid-cols-[0fr] opacity-0")}>
                <span className="min-w-0 overflow-hidden">
                  <span data-part="name" className="inline-block pr-4 text-sm font-medium whitespace-nowrap">
                    {name}
                  </span>
                </span>
              </span>
            </Link>
          )
          return <li key={href}>{on ? place : <Tip tip={name} side={tipSide}>{place}</Tip>}</li>
        })}
      </ul>
    </nav>
  )
}

export { GlassBar, GlassButton, GlassNav, type GlassNavItem }
