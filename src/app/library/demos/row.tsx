import type { ReactNode } from "react"

import { RowAnchor } from "./row-anchor"

// A demo section: its title, one step above the body text in the text
// colour, then the demo 12 under it. An id lets a link open on it: with
// #id in the address the stage scrolls to it once it has its width (the
// window stays where it is), its top in view, or its foot with anchorAt "end".
// alsoAt names more anchors that open on the same row (a renamed demo keeps
// its old link).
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
    <div id={id} data-slot="demo-row" className="flex flex-col gap-3">
      {id && <RowAnchor id={id} at={anchorAt} />}
      {id && alsoAt.map((hash) => <RowAnchor key={hash} id={id} at={anchorAt} hash={hash} />)}
      <p className="text-base font-medium text-foreground">{label}</p>
      <div className="flex flex-wrap items-start gap-3">{children}</div>
    </div>
  )
}

// For the frame a demo renders in: whatever holds demo sections, the frame
// itself or a demo's own column, puts 32 between them, on every page.
const rowStack = "has-[>[data-slot=demo-row]]:gap-y-8 [&_:has(>[data-slot=demo-row])]:gap-y-8"

export { Row, rowStack }
