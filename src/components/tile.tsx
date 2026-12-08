import Link from "next/link"
import type { ReactNode } from "react"
import { cn } from "cn"

import { ArrowUpRightIcon } from "@/components/icons"

// Hover or keyboard focus: tile and well swap fills.
const lit = "hover:bg-muted has-[a:focus-visible]:bg-muted"
const litWell = "group-hover/tile:bg-background group-has-[a:focus-visible]/tile:bg-background"
const shown = "group-hover/tile:opacity-100 group-has-[a:focus-visible]/tile:opacity-100"

// The one overview tile (rule 13), the same on every index: a bordered tile,
// a 150px well (190 from 1024) holding one slot (an icon or a still), the
// label row with the name, an optional tag and the arrow, whose room is
// always kept, and two lines of caption, kept even when empty so every tile
// in a row is the same height (write it to fit; the clamp is a safety net). The well is inert,
// since some stills hold real controls; one link covers the whole tile, so
// right click and Cmd click work anywhere on it. Corners are concentric: 6 = 4 + 2.
function Tile({
  href,
  name,
  tag,
  caption,
  children,
}: {
  href: string
  name: string
  tag?: ReactNode
  caption?: ReactNode
  // Kept so callers that pass it still build: every well is now the large one.
  large?: boolean
  children: ReactNode
}) {
  return (
    <div
      data-change-row
      className={cn(
        "group/tile relative flex h-full flex-col rounded-md border border-border p-0.5 transition-colors duration-quick ease-even",
        lit
      )}
    >
      <div
        inert
        className={cn(
          "flex h-(--size-tile) items-center justify-center overflow-hidden rounded-sm border border-border bg-accent transition-colors duration-quick ease-even lg:h-(--size-tile-lg)",
          litWell
        )}
      >
        {children}
      </div>
      <div className="px-2.5 pt-2.5 pb-1.5">
        <div className="flex h-5 items-center gap-1.5 text-sm font-medium">
          <span className="truncate">{name}</span>
          {tag}
          <ArrowUpRightIcon
            className={cn(
              "ml-auto size-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity duration-quick ease-even",
              shown
            )}
          />
        </div>
        <p className="mt-1 line-clamp-2 min-h-8 text-sm text-muted-foreground">{caption}</p>
      </div>
      <Link href={href} aria-label={name} className="absolute -inset-px rounded-md" />
    </div>
  )
}

// A piece's icon in the well: 28px, grows to 36 from its centre on hover or
// focus (transform only, nothing else moves). Stays 28 under reduced motion.
function TileIcon({ children }: { children: ReactNode }) {
  return (
    <span className="flex transition-transform duration-quick ease-drum group-hover/tile:motion-safe:scale-[calc(36/28)] group-has-[a:focus-visible]/tile:motion-safe:scale-[calc(36/28)] [&_svg]:size-7">
      {children}
    </span>
  )
}

export { Tile, TileIcon }
