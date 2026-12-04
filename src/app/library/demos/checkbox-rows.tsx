"use client"

import * as React from "react"

import { CheckboxMark } from "@/components/ui/checkbox"

const extras = [
  { id: "board", name: "Board hire", price: "€12" },
  { id: "wetsuit", name: "Wetsuit hire", price: "€8" },
  { id: "photos", name: "Photos from the beach", price: "€25" },
]

// Rows that are the checkbox: the whole row toggles, the mark only shows it.
function CheckboxRows() {
  const [on, setOn] = React.useState<string[]>(["board"])
  return (
    <div role="group" aria-label="Extras" className="flex w-72 flex-col">
      {extras.map((extra) => {
        const checked = on.includes(extra.id)
        return (
          <button
            key={extra.id}
            type="button"
            role="checkbox"
            aria-checked={checked}
            onClick={() => setOn((now) => (checked ? now.filter((id) => id !== extra.id) : [...now, extra.id]))}
            className="flex h-8 items-center gap-2.5 rounded-md px-2 text-left text-sm outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <CheckboxMark checked={checked} />
            <span className="flex-1">{extra.name}</span>
            <span className="text-muted-foreground tabular-nums">{extra.price}</span>
          </button>
        )
      })}
    </div>
  )
}

export { CheckboxRows }
