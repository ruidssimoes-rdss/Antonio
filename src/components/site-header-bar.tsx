"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"

import { LayersIcon, LibraryIcon, SliderHorizontalIcon } from "@/components/icons"
import { PieceSearch, type SearchPiece } from "@/components/piece-search"
import { ThemeToggle } from "@/components/theme-toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

// The dock's segments.
const sections = [
  { href: "/library", name: "Library", hint: "Every piece, A to Z", Icon: LibraryIcon },
  { href: "/foundations", name: "Foundations", hint: "Colour, type, size and shape", Icon: LayersIcon },
  { href: "/motion", name: "Motion", hint: "Curves, springs and timings", Icon: SliderHorizontalIcon },
]

// A piece page is /library/<slug>, /foundations/<slug> or /motion/<slug>,
// not an overview and not a preview.
function isPiecePage(pathname: string) {
  return /^\/(library|foundations|motion)\/[^/]+$/.test(pathname)
}

// 56px tall, full width, a hairline below: the wordmark, a dock of icon
// segments in the centre, then search and the page theme at the right.
function SiteHeaderBar({ pieces }: { pieces: SearchPiece[] }) {
  const pathname = usePathname()
  const router = useRouter()

  // The landing and the bare piece previews have no top bar.
  if (pathname === "/" || /^\/library\/[^/]+\/preview$/.test(pathname)) return null

  const active = sections.find(({ href }) => pathname.startsWith(href))?.href
  const current = pieces.find(({ slug }) => pathname === `/library/${slug}`)?.slug

  return (
    <header data-site-header className="sticky top-0 z-40 h-14 border-b border-border bg-background">
      <div className="relative flex h-full items-center gap-2 px-5">
        <Link href="/" className="rounded-md text-sm font-medium">
          António
        </Link>

        <ToggleGroup
          aria-label="Sections"
          size="sm"
          spacing={0.5}
          value={active ? [active] : []}
          onValueChange={(value) => {
            if (value[0]) router.push(value[0])
          }}
          className="absolute left-1/2 -translate-x-1/2 rounded-lg border border-border p-0.5"
        >
          {sections.map(({ href, name, hint, Icon }) => (
            <Tooltip key={href}>
              <TooltipTrigger
                render={
                  <ToggleGroupItem value={href} aria-label={name}>
                    <Icon className="size-3.5" />
                  </ToggleGroupItem>
                }
              />
              <TooltipContent hint={hint}>{name}</TooltipContent>
            </Tooltip>
          ))}
        </ToggleGroup>

        <div className="ml-auto flex items-center gap-2">
          <PieceSearch pieces={pieces} current={current} />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

export { SiteHeaderBar, isPiecePage }
