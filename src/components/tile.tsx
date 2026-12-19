import Link from "next/link"
import type { ReactNode } from "react"
import { cn } from "cn"

import { ArrowUpRightIcon } from "@/components/icons"

// Hover or keyboard focus: the well's fill steps up one notch.
const litWell = "group-hover/tile:bg-foreground/7 group-has-[a:focus-visible]/tile:bg-foreground/7"
const shown = "group-hover/tile:opacity-100 group-has-[a:focus-visible]/tile:opacity-100"

// The one overview tile (rule 13), the same on every index: one surface, a
// 150px well (190 from 1024) holding one slot (an icon or a still): a sunken
// well with one signal, its fill (the text colour at 4%), and no edge, so
// the still inside carries the colour. The label row sits under the well
// on the panel itself: the name, an optional tag and the arrow, whose room
// is always kept. No caption under the name: the tile names the page and the
// page says the rest. The well is inert, since some stills hold real
// controls; one link covers the whole tile, so right click and Cmd click
// work anywhere on it.
function Tile({
  href,
  name,
  tag,
  children,
}: {
  href: string
  name: string
  tag?: ReactNode
  // Kept so callers that pass it still build: tiles no longer show a caption.
  caption?: ReactNode
  // Kept so callers that pass it still build: every well is now the large one.
  large?: boolean
  children: ReactNode
}) {
  return (
    <div
      data-change-row
      className="group/tile relative flex h-full flex-col"
    >
      <div
        inert
        className={cn(
          "flex h-(--size-tile) items-center justify-center overflow-hidden rounded-md bg-foreground/4 transition-colors duration-quick ease-even lg:h-(--size-tile-lg)",
          litWell
        )}
      >
        {children}
      </div>
      <div className="px-0.5 pt-2.5">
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
      </div>
      <Link href={href} aria-label={name} className="absolute inset-0 rounded-md" />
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
