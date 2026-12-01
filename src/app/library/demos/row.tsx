import type { ReactNode } from "react"

import { RowAnchor } from "./row-anchor"

// A demo row, three columns: the demo's name at the left, right aligned
// against the demo in the small quiet text; the demo in the middle; an empty
// column as wide as the name's, so the demo sits on the page's centre line.
// Below 768 the name goes above its demo, start aligned, and the empty
// column goes. An id lets a link open on it: with #id in the address the
// panel scrolls to it once it has its width, its top in view, or its foot
// with anchorAt "end". alsoAt names more anchors that open on the same row
// (a renamed demo keeps its old link).
function Row({
  label,
  id,
  anchorAt = "start",
  alsoAt = [],
  children,
}: {
  label: string
  id?: string
  anchorAt?: "start" | "end"
  alsoAt?: string[]
  children: ReactNode
}) {
  return (
    <div
      id={id}
      data-slot="demo-row"
      className="grid grid-cols-1 gap-3 md:grid-cols-[--spacing(40)_minmax(0,1fr)_--spacing(40)] md:gap-x-6"
    >
      {id && <RowAnchor id={id} at={anchorAt} />}
      {id && alsoAt.map((hash) => <RowAnchor key={hash} id={id} at={anchorAt} hash={hash} />)}
      <p className="text-xs text-muted-foreground md:flex md:min-h-7 md:items-center md:justify-end md:text-right">{label}</p>
      <div className="flex min-w-0 flex-wrap items-start gap-3 md:justify-center">{children}</div>
      <span aria-hidden="true" className="max-md:hidden" />
    </div>
  )
}

// For the frame a demo renders in: whatever holds demo sections, the frame
// itself or a demo's own column, puts 32 between them, on every page.
const rowStack = "has-[>[data-slot=demo-row]]:gap-y-8 [&_:has(>[data-slot=demo-row])]:gap-y-8"

// The room the name column and its gap add on each side of a row's demo:
// --spacing(40) and --spacing(6). The frame grows by twice this from 768,
// so a width (Phone, Tablet, Wide) is the demo's own.
const labelRoom = 184

export { Row, rowStack, labelRoom }
