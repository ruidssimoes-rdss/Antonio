import type { ReactNode } from "react"
import { cn } from "cn"

import { RowAnchor } from "./row-anchor"

// A demo row. On a page's stage (inside data-demo-stage), a tile: a 1px
// border, corners 12, padding 16; the demo's name at its top left in the
// small quiet text, on one line; under it the demo, centred, 32 below the
// name and 40 above the tile's padding. A demo wider than the tile scrolls
// in its own box, as before. The stage makes every tile on the page one
// width (Workbench). With no label (a table, tiles that carry their own
// words) the tile has no name and the demo sits in its padding alone.
// Anywhere else (the bare previews, which the blocks check shoots) the row
// is as before: the title one step above the body text in the text colour,
// the demo 12 under it.
// On the stage a name shows without its leading letter ("A Default" reads
// "Default"); the bare previews keep it. Only a single capital and a space
// before a capital count as a letter, so "A selected item" stays whole.
// An id lets a link open on it: with #id in the address the panel scrolls to
// it once it has its width, its top in view, or its foot with anchorAt
// "end". alsoAt names more anchors that open on the same row (a renamed demo
// keeps its old link).
function Row({
  label,
  id,
  anchorAt = "start",
  alsoAt = [],
  children,
}: {
  label?: string
  id?: string
  anchorAt?: "start" | "end"
  alsoAt?: string[]
  children: ReactNode
}) {
  const plain = label?.replace(/^[A-Z] (?=[A-Z])/, "")
  return (
    <div id={id} data-slot="demo-row" className={cn("flex flex-col gap-3", tile)}>
      {id && <RowAnchor id={id} at={anchorAt} />}
      {id && alsoAt.map((hash) => <RowAnchor key={hash} id={id} at={anchorAt} hash={hash} />)}
      {label !== undefined && (
        <p className="text-base font-medium text-foreground in-data-[demo-stage]:truncate in-data-[demo-stage]:text-xs in-data-[demo-stage]:font-normal in-data-[demo-stage]:text-muted-foreground">
          {plain === label ? (
            label
          ) : (
            <>
              <span className="in-data-[demo-stage]:hidden">{label}</span>
              <span className="hidden in-data-[demo-stage]:inline">{plain}</span>
            </>
          )}
        </p>
      )}
      <div
        className={cn(
          "flex flex-wrap items-start gap-3 in-data-[demo-stage]:min-w-0 in-data-[demo-stage]:justify-center-safe",
          label !== undefined && "in-data-[demo-stage]:pt-8 in-data-[demo-stage]:pb-10"
        )}
      >
        {children}
      </div>
    </div>
  )
}

// The tile, on a stage only: border, corners 12, padding 16, no gap of its
// own (the name and the demo's 32 do the spacing).
const tile =
  "in-data-[demo-stage]:min-w-0 in-data-[demo-stage]:gap-0 in-data-[demo-stage]:rounded-xl in-data-[demo-stage]:border in-data-[demo-stage]:border-border in-data-[demo-stage]:p-4"

// What a tile adds on each side of its demo: the 16 padding and the 1px
// border. A stage width (Phone, Tablet, Wide) is the demo's own; the stage
// grows by twice this.
const tileRoom = 17

// For the frame a demo renders in, off a stage (the bare previews): whatever
// holds demo sections, the frame itself or a demo's own column, puts 32
// between them.
const rowStack = "has-[>[data-slot=demo-row]]:gap-y-8 [&_:has(>[data-slot=demo-row])]:gap-y-8"

// The same on a stage: 16 between tiles.
const tileStack = "has-[>[data-slot=demo-row]]:gap-y-4 [&_:has(>[data-slot=demo-row])]:gap-y-4"

export { Row, rowStack, tileStack, tileRoom }
