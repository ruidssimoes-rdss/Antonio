import type { ReactNode } from "react"

import { RowFrame } from "./row-frame"

// A demo row. On a piece's page and a Motion page it is an example, box and
// all. Anywhere else (the bare previews, which the blocks check shoots) its
// title stands one step above the body text in the text colour, the demo 12
// under it.
// On a page a name shows without its leading letter ("A Default" reads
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
  return (
    <RowFrame label={label} id={id} anchorAt={anchorAt} alsoAt={alsoAt}>
      {children}
    </RowFrame>
  )
}

// For the frame a bare preview renders in: whatever
// holds demo sections, the frame itself or a demo's own column, puts 32
// between them.
const rowStack = "has-[>[data-slot=demo-row]]:gap-y-8 [&_:has(>[data-slot=demo-row])]:gap-y-8"

// A column of demo rows with a set width, the demos' own.
const demoColumns = {
  md: "flex w-md max-w-full flex-col gap-8",
  lg: "flex w-lg max-w-full flex-col gap-8",
  xl: "flex w-xl max-w-full flex-col gap-8",
  "2xl": "flex w-2xl max-w-full flex-col gap-8",
}

export { Row, demoColumns, rowStack }
