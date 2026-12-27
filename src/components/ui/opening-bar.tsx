"use client"

import * as React from "react"
import { cn } from "cn"

// Opening Bar: a small bar over a site's picture that opens downward into the
// whole menu, in large type. For a site with a handful of pages and a hero
// that should be left alone; Site Nav is for the rest. It is dark in Day and
// Night, because it stands on a picture.
// Escape, a press outside and choosing a page close it.
// Reduced motion: it opens at once.

type OpeningBarLink = { label: string; href: string }

function OpeningBar({
  links,
  aside,
  openLabel = "Menu",
  closeLabel = "Close",
  className,
  ...props
}: Omit<React.ComponentProps<"nav">, "children"> & {
  links: OpeningBarLink[]
  // At the other end of the bar: a place and its time, a phone number.
  aside?: React.ReactNode
  openLabel?: string
  closeLabel?: string
}) {
  const [open, setOpen] = React.useState(false)
  const root = React.useRef<HTMLElement>(null)
  const id = React.useId()
  React.useEffect(() => {
    if (!open) return
    const outside = (event: PointerEvent) => !root.current?.contains(event.target as Node) && setOpen(false)
    document.addEventListener("pointerdown", outside)
    return () => document.removeEventListener("pointerdown", outside)
  }, [open])
  const line = "absolute left-0 h-px w-full bg-current transition-[top,rotate] duration-move ease-drum motion-reduce:transition-none"
  return (
    <nav
      ref={root}
      data-slot="opening-bar"
      aria-label={openLabel}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return
        setOpen(false)
        root.current?.querySelector<HTMLElement>("[aria-expanded]")?.focus()
      }}
      className={cn(
        "dark overflow-hidden rounded-3xl bg-card text-foreground transition-[width] duration-theme ease-drum motion-reduce:transition-none",
        open ? "w-80 max-w-full" : "w-60",
        className
      )}
      {...props}
    >
      <div className="flex h-11 items-center px-1 text-sm">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
          className="relative flex h-9 items-center gap-2.5 rounded-full px-3 outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:after:absolute pointer-coarse:after:-inset-1"
        >
          <span aria-hidden="true" className="relative size-4">
            <span className={cn(line, open ? "top-2 rotate-45" : "top-1.5")} />
            <span className={cn(line, open ? "top-2 -rotate-45" : "top-2.5")} />
          </span>
          {open ? closeLabel : openLabel}
        </button>
        {aside && <span className="ml-auto truncate pr-3 text-muted-foreground tabular-nums">{aside}</span>}
      </div>
      <div id={id} inert={!open} className={cn("grid transition-[grid-template-rows] duration-theme ease-drum motion-reduce:transition-none", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="min-h-0 overflow-hidden">
          <ul className="group/list flex w-80 max-w-full flex-col px-4 pt-3 pb-4">
            {links.map(({ label, href }, i) => (
              <li
                key={href}
                style={{ transitionDelay: open ? `${60 + i * 45}ms` : "0ms" }}
                className={cn("transition-[opacity,translate] duration-theme ease-drum motion-reduce:transition-none", !open && "translate-y-4 opacity-0")}
              >
                <a
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex h-14 items-center rounded-md text-heading font-(--weight-display) outline-none transition-opacity duration-quick group-hover/list:opacity-40 hover:opacity-100! focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export { OpeningBar }
export type { OpeningBarLink }
