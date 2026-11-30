"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import * as React from "react"
import { cn } from "cn"

import { PieceSearch } from "@/components/piece-search"
import type { SearchIndex } from "@/components/search-index"
import { ThemeToggle } from "@/components/theme-toggle"
import { AnimatedIcon } from "@/components/ui/animated-icon"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { fluidMark, useFluidHover } from "@/components/ui/use-fluid-hover"
import { useMergedRefs } from "@/components/ui/use-genie"

// The dock's segments. Each icon is an Animated Icon (LibraryIcon,
// LayersIcon, MotionRingIcon and LayoutBentoIcon, path for path) that plays
// its one gesture when its tab is hovered or takes keyboard focus.
const sections = [
  { href: "/library", name: "Library", hint: "Every piece, A to Z", icon: "library" },
  { href: "/foundations", name: "Foundations", hint: "Colour, type, size and shape", icon: "layers" },
  { href: "/motion", name: "Motion", hint: "Curves, springs and timings", icon: "motion" },
  { href: "/blocks", name: "Blocks", hint: "Ready-made screens", icon: "layout-bento" },
] as const

// The header spans the window with 24px sides. On an overview page the
// wordmark and the right group are pushed in to the site's content box (at
// most 1280 wide plus its 24px sides, centred), so they line up with the
// page; on a page with the section sidebar they sit at the window's edges,
// the wordmark above the sidebar. --header-inset is how far they are pushed
// in: half of what the window has beyond the box, and 0 on sidebar pages.
// Moving between the two only changes a translate, 300 on the even curve,
// so nothing reflows; reduced motion places them at once. The slide is on
// only for the 300 after the page changes between the two, so resizing the
// window moves them at once (nothing moves on resize).
const inset = "[--header-inset:max(0px,calc((100vw-var(--size-page-gutters))/2))] data-wide:[--header-inset:0px]"
const slide = "in-data-sliding:transition-[translate] in-data-sliding:duration-move in-data-sliding:ease-even motion-reduce:transition-none"

// A piece page is /library/<slug>, /foundations/<slug>, /motion/<slug> or
// /blocks/<slug>, not an overview and not a preview.
function isPiecePage(pathname: string) {
  return /^\/(library|foundations|motion|blocks)\/[^/]+$/.test(pathname)
}

// 56px tall: the wordmark, a dock of icon segments centred on the window,
// then Get started, the page theme and search at the right. Every control is
// 28, 8 apart. Below 640 Get started is left to Cmd K, so the dock fits a
// phone. The bottom edge is always there, in the border token, and meets the
// section sidebar's right edge below it.
// The dock's segments are links. The selected fill glides to the current
// section (300 on the drum curve); hover is António's fluid hover on top of
// the strip, under the selected fill. On devices without hover the current
// segment shows its name beside its icon, and from 1280 every segment does;
// below 390 none does, so the four fit beside the search on a phone. The
// tooltip is not needed there.
function SiteHeaderBar({ index }: { index: SearchIndex }) {
  const pathname = usePathname()
  const selected = useFluidHover<HTMLElement>({
    follow: "[aria-current=page]",
    duration: "var(--duration-move)",
    fade: false,
    mark: "selected",
  })
  const hover = useFluidHover<HTMLElement>({ rows: "a", axis: "x" })
  const dock = useMergedRefs(selected, hover)

  // Slide only when the page changes between an overview and a sidebar page.
  const wide = isPiecePage(pathname)
  const [wasWide, setWasWide] = React.useState(wide)
  const [sliding, setSliding] = React.useState(false)
  if (wide !== wasWide) {
    setWasWide(wide)
    setSliding(true)
  }
  React.useEffect(() => {
    if (!sliding) return
    const done = setTimeout(() => setSliding(false), 300)
    return () => clearTimeout(done)
  }, [sliding])

  // The landing, the bare piece and block previews and the App Shell phone
  // frames have no top bar.
  if (pathname === "/" || /^\/(library|blocks)\/[^/]+\/(preview|phone)$/.test(pathname)) return null

  const active = sections.find(({ href }) => pathname.startsWith(href))?.href
  const current = index.pieces.find(({ slug }) => pathname === `/library/${slug}`)?.slug

  return (
    <header
      data-site-header
      data-wide={wide || undefined}
      data-sliding={sliding || undefined}
      className={cn("sticky top-0 z-40 h-14 border-b border-border bg-background", inset)}
    >
      <div className="relative flex h-full w-full items-center gap-2 px-6">
        <Link
          href="/"
          className={cn("inline-flex h-7 translate-x-(--header-inset) items-center rounded-md text-sm font-medium", slide)}
        >
          António
        </Link>

        <nav
          ref={dock}
          aria-label="Sections"
          className="absolute left-1/2 flex h-7 -translate-x-1/2 items-center gap-0.5 rounded-lg border border-border p-0.5"
        >
          <span aria-hidden="true" data-fluid-mark="hover" className={cn(fluidMark, "bg-muted")} />
          <span aria-hidden="true" data-fluid-mark="selected" className={cn(fluidMark, "bg-selected")} />
          {sections.map(({ href, name, hint, icon }) => (
            <Tooltip key={href}>
              <TooltipTrigger
                render={
                  <Link
                    href={href}
                    aria-label={name}
                    aria-current={active === href ? "page" : undefined}
                    className="group relative inline-flex h-(--size-pill) min-w-6 items-center justify-center gap-1.5 rounded-[min(var(--radius-md),12px)] px-2.5 text-foreground"
                  >
                    <AnimatedIcon name={icon} className="size-3.5" />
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

        <div className={cn("ml-auto flex -translate-x-(--header-inset) items-center gap-2", slide)}>
          <Button
            variant="ghost"
            nativeButton={false}
            className="hidden sm:inline-flex"
            render={<Link href="/get-started" aria-current={pathname === "/get-started" ? "page" : undefined} />}
          >
            Get started
          </Button>
          <ThemeToggle />
          <PieceSearch index={index} current={current} />
        </div>
      </div>
    </header>
  )
}

export { SiteHeaderBar, isPiecePage }
