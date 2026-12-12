"use client"

import { createContext, useContext, useLayoutEffect, useRef, useState, type ReactNode } from "react"

// Which demo the one stage shows (Workbench), for the rows on it.
const StageActive = createContext<number | null>(null)

// The demos of a page: its rows that sit in no other row.
function stageRows(frame: HTMLElement) {
  return [...frame.querySelectorAll<HTMLElement>("[data-slot=demo-row]")].filter(
    (row) => !row.parentElement?.closest("[data-slot=demo-row]")
  )
}

// A demo row's body. On a stage only the demo showing is mounted: the
// others keep their tile and name (the switcher reads them) but drop their
// demo, so a hidden chart does not measure itself at nothing and a hidden
// canvas does not hold a drawing context. Until the page runs, off a stage
// (the bare previews) and on a Motion stage (its Replay drives every demo
// under it), every row keeps its demo.
function RowBody({ className, children }: { className?: string; children: ReactNode }) {
  const active = useContext(StageActive)
  const body = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState<number | null>(null)
  useLayoutEffect(() => {
    const row = body.current?.closest<HTMLElement>("[data-slot=demo-row]")
    const frame = row?.closest<HTMLElement>("[data-demo-stage]")
    if (!row || !frame || row.closest("[data-motion-stage]")) return
    const at = stageRows(frame).indexOf(row)
    setIndex(at >= 0 ? at : null)
  }, [])
  const shown = active === null || index === null || index === active
  return (
    <div ref={body} className={className}>
      {shown ? children : null}
    </div>
  )
}

export { RowBody, StageActive, stageRows }
