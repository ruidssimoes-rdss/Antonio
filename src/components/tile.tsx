import Link from "next/link"
import type { ReactNode } from "react"

// The one overview card (rule 13), the same on every index: the tile. One
// surface a step up from the page with a hairline edge and 28px corners,
// 380px tall. The piece (a live miniature, a still or an icon) sits in the
// middle; the name sits centred at the foot, nothing else. Pointing at the
// tile firms its edge and wakes the miniature. The stage is inert, since
// some stills hold real controls; one link covers the whole tile, so right
// click and Cmd click work anywhere on it.
function Tile({
  href,
  name,
  tag,
  children,
}: {
  href: string
  name: string
  tag?: ReactNode
  // Kept so callers that pass it still build: tiles show the name only.
  caption?: ReactNode
  // Kept so callers that pass it still build: every well is one size.
  large?: boolean
  children: ReactNode
}) {
  return (
    <div data-change-row data-cloth-link="" className="group/tile cloth-frame relative flex h-95 flex-col">
      <div inert className="cloth-well flex min-h-0 flex-1 items-center justify-center">
        {children}
      </div>
      <div className="flex min-w-0 items-center justify-center gap-1.5 px-7 pb-7 text-[length:var(--text-heading)] leading-(--text-heading--line-height) font-medium tracking-(--text-heading--letter-spacing)">
        <span className="truncate">{name}</span>
        {tag}
      </div>
      <Link href={href} aria-label={name} className="absolute inset-0 rounded-tile" />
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
