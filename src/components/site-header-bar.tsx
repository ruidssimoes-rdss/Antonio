"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "cn"

import { LayersIcon, LibraryIcon, MotionPathIcon } from "@/components/icons"
import { PieceSearch, type SearchPiece } from "@/components/piece-search"
import { ThemeToggle } from "@/components/theme-toggle"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { fluidMark, useFluidHover } from "@/components/ui/use-fluid-hover"
import { useMergedRefs } from "@/components/ui/use-genie"

// The dock's segments.
const sections = [
  { href: "/library", name: "Library", hint: "Every piece, A to Z", Icon: LibraryIcon },
  { href: "/foundations", name: "Foundations", hint: "Colour, type, size and shape", Icon: LayersIcon },
  { href: "/motion", name: "Motion", hint: "Curves, springs and timings", Icon: MotionPathIcon },
]

// A piece page is /library/<slug>, /foundations/<slug> or /motion/<slug>,
// not an overview and not a preview.
function isPiecePage(pathname: string) {
  return /^\/(library|foundations|motion)\/[^/]+$/.test(pathname)
}

// 56px tall, full width, a hairline below: the wordmark, a dock of icon
// segments in the centre, then search and the page theme at the right.
// The dock's segments are links. The selected fill glides to the current
// section (300 on the drum curve); hover is António's fluid hover on top of
// the strip, under the selected fill. On devices without hover each segment
// shows its name beside its icon (below 640 only the current one does, so
// the dock fits a phone); the tooltip is not needed there.
function SiteHeaderBar({ pieces }: { pieces: SearchPiece[] }) {
  const pathname = usePathname()
  const selected = useFluidHover<HTMLElement>({
    follow: "[aria-current=page]",
    duration: "var(--duration-move)",
    fade: false,
    mark: "selected",
  })
  const hover = useFluidHover<HTMLElement>({ rows: "a", axis: "x" })
  const dock = useMergedRefs(selected, hover)

  // The landing, the bare piece previews and the lab pages have no top bar.
  if (pathname === "/" || /^\/library\/[^/]+\/preview$/.test(pathname) || pathname.startsWith("/lab")) return null

  const active = sections.find(({ href }) => pathname.startsWith(href))?.href
  const current = pieces.find(({ slug }) => pathname === `/library/${slug}`)?.slug

  return (
    <header data-site-header className="sticky top-0 z-40 h-14 border-b border-border bg-background">
      <div className="relative flex h-full items-center gap-2 px-5">
        <Link href="/" className="rounded-md text-sm font-medium">
          António
        </Link>

        <nav
          ref={dock}
          aria-label="Sections"
          className="absolute left-1/2 flex -translate-x-1/2 items-center gap-0.5 rounded-lg border border-border p-0.5"
        >
          <span aria-hidden="true" data-fluid-mark="hover" className={cn(fluidMark, "bg-muted")} />
          <span aria-hidden="true" data-fluid-mark="selected" className={cn(fluidMark, "bg-selected")} />
          {sections.map(({ href, name, hint, Icon }) => (
            <Tooltip key={href}>
              <TooltipTrigger
                render={
                  <Link
                    href={href}
                    aria-label={name}
                    aria-current={active === href ? "page" : undefined}
                    className="group relative inline-flex h-6 min-w-6 items-center justify-center gap-1.5 rounded-[min(var(--radius-md),12px)] px-2.5 text-foreground"
                  >
                    <Icon className="size-3.5" />
                    <span
                      aria-hidden="true"
                      className="hidden text-sm [@media(hover:none)]:group-aria-[current=page]:inline [@media(hover:none)]:sm:inline"
                    >
                      {name}
                    </span>
                  </Link>
                }
              />
              <TooltipContent hint={hint}>{name}</TooltipContent>
            </Tooltip>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <PieceSearch pieces={pieces} current={current} />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

export { SiteHeaderBar, isPiecePage, sections }
