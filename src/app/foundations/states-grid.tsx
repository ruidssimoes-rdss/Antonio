"use client"

import type { ReactNode } from "react"
import { cn } from "cn"

import { Marked, useMark } from "./page-marks"

// A States grid: a bordered box, the state names across the top, one row
// per piece with a rule under it, the piece in each state. The column is
// the mark: hovering or focusing a column head, or hovering a cell, lights
// that state's column in every grid on the page (the grids share one
// MarkScope), so a state reads down the page. Tone and colour only.

type StateColumn = { key: string; label: string }
type StateRow = { name: string; cells: ReactNode[] }

function ColumnHead({ column }: { column: StateColumn }) {
  const { isOn, handlers } = useMark(column.key)
  return (
    <div
      role="columnheader"
      tabIndex={0}
      data-on={isOn || undefined}
      className="w-fit rounded-xs pb-2 text-xs text-muted-foreground outline-none transition-colors duration-quick focus-visible:outline-(length:--size-focus) focus-visible:outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid data-on:text-cobalt"
      {...handlers}
    >
      {column.label}
    </div>
  )
}

// The name column is 104, as drawn; the states share the rest equally.
const templates: Record<number, string> = {
  5: "grid-cols-[--spacing(26)_repeat(5,minmax(0,1fr))]",
  6: "grid-cols-[--spacing(26)_repeat(6,minmax(0,1fr))]",
  7: "grid-cols-[--spacing(26)_repeat(7,minmax(0,1fr))]",
}

function StateGrid({ columns, rows }: { columns: StateColumn[]; rows: StateRow[] }) {
  return (
    <div className="overflow-x-auto rounded-md border border-border bg-background px-8 py-8 max-md:px-6">
      <div
        role="table"
        className={cn("grid min-w-160 items-center", templates[columns.length])}
      >
        <div role="row" className="col-span-full grid grid-cols-subgrid border-b border-border">
          <span role="columnheader" />
          {columns.map((column) => (
            <ColumnHead key={column.key} column={column} />
          ))}
        </div>
        {rows.map((row) => (
          <div
            key={row.name}
            role="row"
            className="col-span-full grid min-h-13 grid-cols-subgrid items-center border-b border-border last:border-b-0"
          >
            <span role="rowheader" className="pl-2 text-sm leading-5 font-medium">
              {row.name}
            </span>
            {row.cells.map((cell, index) => (
              <div key={columns[index].key} role="cell" className="flex min-w-0 items-center py-3 pr-3 text-sm">
                <Marked mark={columns[index].key} className="flex w-fit">
                  {cell}
                </Marked>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export { StateGrid }
export type { StateColumn, StateRow }
