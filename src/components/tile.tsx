import Link from "next/link"
import type { ReactNode } from "react"

// The one overview card (rule 13), the same on every index: the cloth card.
// A hairline frame with no fill of its own, 16px corners, 4px round the
// well. The well (cloth-well) holds one slot, a live miniature, a still or
// an icon, at 20:13 with 12px corners, a dotted hairline, a lit top edge
// and fine grain. Under it, inside the frame: the name in ink and one muted
// line, cut to one line. Pointing at the card darkens the frame's hairline
// and wakes the miniature; nothing else moves. The well is inert, since
// some stills hold real controls; one link covers the whole card, so right
// click and Cmd click work anywhere on it.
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
  // The one muted line under the name: what the thing does.
  caption?: ReactNode
  // Kept so callers that pass it still build: every well is one size.
  large?: boolean
  children: ReactNode
}) {
  return (
    <div data-change-row data-cloth-link="" className="group/tile cloth-frame relative flex h-full flex-col">
      <div inert className="cloth-well flex aspect-[20/13] items-center justify-center">
        {children}
      </div>
      <div className="flex min-w-0 flex-col gap-0.5 px-3 pt-2.5 pb-3">
        <div className="flex h-5 min-w-0 items-center gap-1.5 text-sm font-medium">
          <span className="truncate">{name}</span>
          {tag}
        </div>
        {caption && <p className="truncate text-sm text-muted-foreground">{caption}</p>}
      </div>
      <Link href={href} aria-label={name} className="absolute inset-0 rounded-2xl" />
    </div>
  )
}

// A piece's icon in the well: 28px, grows to 36 from its centre on hover or
// focus (transform only, nothing else moves). Stays 28 under reduced motion.
function TileIcon({ children }: { children: ReactNode }) {
  return (
    <span className="flex text-muted-foreground transition-[transform,color] duration-quick ease-drum group-hover/tile:text-foreground group-hover/tile:motion-safe:scale-[calc(36/28)] group-has-[a:focus-visible]/tile:text-foreground group-has-[a:focus-visible]/tile:motion-safe:scale-[calc(36/28)] [&_svg]:size-7">
      {children}
    </span>
  )
}

// The grid every index lays its cards in: one across on a phone, two from
// 640, three from 1280, four from 1720; 12 apart.
const tileGrid = "grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3 min-[107.5rem]:grid-cols-4"

export { Tile, TileIcon, tileGrid }
