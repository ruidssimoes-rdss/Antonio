"use client"

import * as React from "react"
import { cn } from "cn"

// Opening Columns: a few numbers about a place, where the one you come near
// opens onto its picture and the sentence behind it. One is always open. On a
// phone the columns lie on their sides. Stat Row is for numbers alone.
// Reduced motion: the columns change at once.

type OpeningColumn = { value: string; label: string; text: string; picture: string }

function OpeningColumns({ columns, className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { columns: OpeningColumn[] }) {
  const [open, setOpen] = React.useState(0)
  return (
    <div data-slot="opening-columns" className={cn("flex h-120 w-full flex-col gap-2 sm:flex-row", className)} {...props}>
      {columns.map(({ value, label, text, picture }, i) => {
        const on = open === i
        return (
          <button
            key={label}
            type="button"
            aria-expanded={on}
            onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(i)}
            onFocus={() => setOpen(i)}
            onClick={() => setOpen(i)}
            style={{ flexGrow: on ? 2.6 : 1 }}
            className="group/column relative min-h-0 min-w-0 basis-0 overflow-hidden rounded-xl bg-card text-left outline-none transition-[flex-grow] duration-theme ease-drum motion-reduce:transition-none"
          >
            <span aria-hidden="true" className={cn("absolute inset-0 transition-opacity duration-theme ease-even", !on && "opacity-0")}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={picture} alt="" className="size-full object-cover" />
              <span className="absolute inset-0 bg-linear-to-b from-scrim to-transparent to-35%" />
              <span className="absolute inset-0 bg-linear-to-t from-scrim to-transparent to-60%" />
            </span>
            <span className={cn("absolute top-3 left-4 flex items-baseline gap-2 transition-colors duration-move sm:block", on && "text-on-scrim")}>
              <span className="text-figure font-(--weight-display) sm:block">{value}</span>
              <span className="text-sm whitespace-nowrap">{label}</span>
            </span>
            <span className={cn("absolute bottom-4 left-4 w-64 max-w-[calc(100%-2rem)] text-[length:var(--text-body)] leading-(--text-body--line-height) text-on-scrim transition-[opacity,translate] duration-theme ease-drum motion-reduce:transition-none", !on && "translate-y-2 opacity-0")}>{text}</span>
            <span aria-hidden="true" className="absolute inset-0 rounded-xl ring-ring ring-inset group-focus-visible/column:ring-3" />
          </button>
        )
      })}
    </div>
  )
}

export { OpeningColumns }
export type { OpeningColumn }
