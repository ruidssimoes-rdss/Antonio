import Link from "next/link"
import type { ReactNode } from "react"
import { cn } from "cn"

import { ArrowUpRightIcon } from "@/components/icons"

// Hover or keyboard focus: tile and well swap fills.
const lit = "hover:bg-accent has-[a:focus-visible]:bg-accent"
const litWell = "group-hover/tile:bg-background group-has-[a:focus-visible]/tile:bg-background"
const shown = "group-hover/tile:opacity-100 group-has-[a:focus-visible]/tile:opacity-100"

// The overview tile: a bordered tile, a 150px well holding one slot (an icon
// or a still), and the label row with the name, an optional tag and caption,
// and the arrow, whose room is always kept. The row is 20px tall,
// so names line up across a row with or without one. The well is inert,
// since some stills hold real controls; one link covers the whole tile, so
// right click and Cmd click work anywhere on it. Corners are concentric: 10 = 6 + 4.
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
  children: ReactNode
}) {
  return (
    <div
      data-change-row
      className={cn(
        "group/tile relative flex h-full flex-col rounded-[10px] border border-border p-1 transition-colors duration-quick ease-even",
        lit
      )}
    >
      <div
        inert
        className={cn(
          "flex h-[150px] items-center justify-center overflow-hidden rounded-md border border-border bg-accent transition-colors duration-quick ease-even",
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
        {caption && <p className="mt-1 text-sm text-muted-foreground">{caption}</p>}
      </div>
      <Link href={href} aria-label={name} className="absolute -inset-px rounded-[10px]" />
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
