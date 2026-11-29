"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSyncExternalStore } from "react"
import { cn } from "cn"

import { LayersIcon, LayoutBentoIcon, LibraryIcon, MotionPathIcon } from "@/components/icons"
import { PieceSearch, type SearchPiece } from "@/components/piece-search"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { fluidMark, useFluidHover } from "@/components/ui/use-fluid-hover"
import { useMergedRefs } from "@/components/ui/use-genie"

// The dock's segments.
const sections = [
  { href: "/library", name: "Library", hint: "Every piece, A to Z", Icon: LibraryIcon },
  { href: "/foundations", name: "Foundations", hint: "Colour, type, size and shape", Icon: LayersIcon },
  { href: "/motion", name: "Motion", hint: "Curves, springs and timings", Icon: MotionPathIcon },
  { href: "/blocks", name: "Blocks", hint: "Ready-made screens", Icon: LayoutBentoIcon },
]

// The site's one content container, the Library overview's: at most 1280
// wide plus its 24px sides, centred. The header always uses it, so it never
// shifts between pages.
const container = "mx-auto w-full max-w-[calc(1280px+3rem)] px-6"

// Whether the window has scrolled from the top, for the header's edge.
function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true })
  return () => window.removeEventListener("scroll", onChange)
}
const readScrolled = () => window.scrollY > 0
const serverScrolled = () => false

// A piece page is /library/<slug>, /foundations/<slug>, /motion/<slug> or
// /blocks/<slug>, not an overview and not a preview.
function isPiecePage(pathname: string) {
  return /^\/(library|foundations|motion|blocks)\/[^/]+$/.test(pathname)
}

// 56px tall, on the site container: the wordmark, a dock of icon segments
// centred on the window, then Get started, the page theme and search at the
// right. Every control is 28, 8 apart. Below 640 Get started is left to
// Cmd K, so the dock fits a phone. The bottom edge shows only once the
// page scrolls (150 fade, none with reduced motion).
// The dock's segments are links. The selected fill glides to the current
// section (300 on the drum curve); hover is António's fluid hover on top of
// the strip, under the selected fill. On devices without hover the current
// segment shows its name beside its icon, and from 1280 every segment does;
// below 390 none does, so the four fit beside the search on a phone. The
// tooltip is not needed there.
function SiteHeaderBar({ pieces, blocks }: { pieces: SearchPiece[]; blocks: SearchPiece[] }) {
  const pathname = usePathname()
  const scrolled = useSyncExternalStore(subscribeScroll, readScrolled, serverScrolled)
  const selected = useFluidHover<HTMLElement>({
    follow: "[aria-current=page]",
    duration: "var(--duration-move)",
    fade: false,
    mark: "selected",
  })
  const hover = useFluidHover<HTMLElement>({ rows: "a", axis: "x" })
  const dock = useMergedRefs(selected, hover)

  // The landing and the bare piece and block previews have no top bar.
  if (pathname === "/" || /^\/(library|blocks)\/[^/]+\/preview$/.test(pathname)) return null

  const active = sections.find(({ href }) => pathname.startsWith(href))?.href
  const current = pieces.find(({ slug }) => pathname === `/library/${slug}`)?.slug

  return (
    <header
      data-site-header
      data-scrolled={scrolled || undefined}
      className="sticky top-0 z-40 h-14 border-b border-transparent bg-background transition-[border-color] duration-quick ease-even data-scrolled:border-border motion-reduce:transition-none"
    >
      <div className={cn(container, "relative flex h-full items-center gap-2")}>
        <Link href="/" className="inline-flex h-7 items-center rounded-md text-sm font-medium">
          António
        </Link>

        <nav
          ref={dock}
          aria-label="Sections"
          className="absolute left-1/2 flex h-7 -translate-x-1/2 items-center gap-0.5 rounded-lg border border-border p-0.5"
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
                    className="group relative inline-flex h-[22px] min-w-6 items-center justify-center gap-1.5 rounded-[min(var(--radius-md),12px)] px-2.5 text-foreground"
                  >
                    <Icon className="size-3.5" />
                    <span
                      aria-hidden="true"
                      className="hidden text-sm [@media(hover:none)]:min-[390px]:group-aria-[current=page]:inline [@media(hover:none)]:xl:inline"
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
          <Button
            variant="ghost"
            nativeButton={false}
            className="hidden sm:inline-flex"
            render={<Link href="/get-started" aria-current={pathname === "/get-started" ? "page" : undefined} />}
          >
            Get started
          </Button>
          <ThemeToggle />
          <PieceSearch pieces={pieces} blocks={blocks} current={current} />
        </div>
      </div>
    </header>
  )
}

export { SiteHeaderBar, isPiecePage }
