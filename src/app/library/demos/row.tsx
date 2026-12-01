import type { ReactNode } from "react"

import { RowAnchor } from "./row-anchor"

// A demo row. On a page's stage (inside data-demo-stage), three columns:
// the demo's name at the left, right aligned against the demo in the small
// quiet text, its first line level with the demo's top (6 down, so it shares
// a line with a 28 control's label); the demo in the middle, at the column's
// start, so every demo on the page shares one left edge; an empty column as
// wide as the name's, so the demos column (as wide as the widest demo) sits
// on the page's centre line. Below 768 the name goes above
// its demo, start aligned, and the empty column goes. Anywhere else (the bare
// previews, which the blocks check shoots) the row is as before: the title
// one step above the body text in the text colour, the demo 12 under it.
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
  label: string
  id?: string
  anchorAt?: "start" | "end"
  alsoAt?: string[]
  children: ReactNode
}) {
  const plain = label.replace(/^[A-Z] (?=[A-Z])/, "")
  return (
    <div
      id={id}
      data-slot="demo-row"
      className="flex flex-col gap-3 in-data-[demo-stage]:grid in-data-[demo-stage]:grid-cols-1 md:in-data-[demo-stage]:grid-cols-[--spacing(40)_minmax(0,1fr)_--spacing(40)] md:in-data-[demo-stage]:gap-x-6"
    >
      {id && <RowAnchor id={id} at={anchorAt} />}
      {id && alsoAt.map((hash) => <RowAnchor key={hash} id={id} at={anchorAt} hash={hash} />)}
      <p className="text-base font-medium text-foreground in-data-[demo-stage]:text-xs in-data-[demo-stage]:font-normal in-data-[demo-stage]:text-muted-foreground md:in-data-[demo-stage]:pt-1.5 md:in-data-[demo-stage]:text-right">
        {plain === label ? (
          label
        ) : (
          <>
            <span className="in-data-[demo-stage]:hidden">{label}</span>
            <span className="hidden in-data-[demo-stage]:inline">{plain}</span>
          </>
        )}
      </p>
      <div className="flex flex-wrap items-start gap-3 in-data-[demo-stage]:min-w-0">{children}</div>
      <span aria-hidden="true" className="hidden md:in-data-[demo-stage]:block" />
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

// A stage that mixes named demos with ones that have no name (a table, a
// set of tiles that carry their own words): from 768 the demo rows' three
// columns, a demo row across all three, anything else in the demos column,
// so every demo keeps the one left edge.
const rowColumns =
  "md:grid md:grid-cols-[--spacing(40)_minmax(0,1fr)_--spacing(40)] md:gap-x-6 md:*:[grid-column:2] md:*:data-[slot=demo-row]:[grid-column:1/-1]"

export { Row, rowStack, rowColumns, labelRoom }
