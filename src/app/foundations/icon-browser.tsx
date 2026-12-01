"use client"

import { useState } from "react"
import { cn } from "cn"

import * as iconSet from "@/components/icons"
import type { IconComponent } from "@/components/icons"
import { useCopied } from "@/components/ui/copy-button"
import { SearchInput } from "@/components/ui/search-input"

// Every icon exported from src/components/icons.tsx, A to Z, in a grid: the
// Search Input filters by name as typed, the count says how many show, and a
// click copies the icon's name. The name reads Copied for 1.5 seconds, with
// a polite live region, as Copy Button does (its own helper).
const icons = Object.entries(iconSet)
  .filter((entry): entry is [string, IconComponent] => typeof entry[1] === "function" && entry[0].endsWith("Icon"))
  .sort(([a], [b]) => a.localeCompare(b))

function IconBrowser() {
  const [query, setQuery] = useState("")
  const [picked, setPicked] = useState("")
  const { copied, copy } = useCopied()
  const words = query.trim().toLowerCase()
  const shown = words ? icons.filter(([name]) => name.toLowerCase().includes(words)) : icons

  return (
    <div className="flex w-180 max-w-full flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4">
        <SearchInput value={query} onValueChange={setQuery} aria-label="Filter icons by name" placeholder="Filter by name" className="w-64 max-w-full" />
        <p className="text-sm text-muted-foreground tabular-nums" data-icon-count={shown.length} aria-live="polite">
          {shown.length === icons.length ? `${icons.length} icons` : `${shown.length} of ${icons.length} icons`}
        </p>
      </div>
      {shown.length > 0 ? (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(--spacing(36),1fr))] gap-1">
          {shown.map(([name, Icon]) => {
            const done = copied && picked === name
            return (
              <li key={name} className="min-w-0">
                <button
                  type="button"
                  data-icon-tile={name}
                  onClick={() => {
                    setPicked(name)
                    void copy(name)
                  }}
                  className="flex h-18 w-full min-w-0 flex-col items-center justify-center gap-2.5 rounded-lg px-2 transition-colors duration-quick hover:bg-muted"
                >
                  <Icon className="size-4" />
                  <span className={cn("w-full truncate text-center text-xs", done ? "text-foreground" : "text-muted-foreground")}>
                    {done ? "Copied" : name}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">No icon has that in its name.</p>
      )}
      <span aria-live="polite" className="sr-only">
        {copied && picked ? `${picked} copied to the clipboard` : ""}
      </span>
    </div>
  )
}

export { IconBrowser }
