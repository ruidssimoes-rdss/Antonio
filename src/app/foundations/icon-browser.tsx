"use client"

import { useState } from "react"
import { cn } from "cn"

import * as kitIcons from "@/components/icons"
import type { IconComponent } from "@/components/icons"
import * as siteIcons from "@/components/site-icons"
import { useCopied } from "@/components/ui/copy-button"
import { SearchInput } from "@/components/ui/search-input"

// Every icon in src/components/icons.tsx and site-icons.tsx, A to Z, one tile per drawing
// (names from the page's build time read, so an alias such as XIcon does
// not show twice): the Search Input filters by name as typed, the count says
// how many show, and a click copies the component's name. The name reads
// Copied for 1.5 seconds, with a polite live region, as Copy Button does
// (its own helper). Hover or focus shows the tile's references in src.
const set = { ...kitIcons, ...siteIcons } as unknown as Record<string, IconComponent>

function IconBrowser({ names, references, note }: { names: string[]; references: Record<string, number>; note: string }) {
  const [query, setQuery] = useState("")
  const [picked, setPicked] = useState("")
  const { copied, copy } = useCopied()
  const words = query.trim().toLowerCase()
  const shown = words ? names.filter((name) => name.toLowerCase().includes(words)) : names

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-col gap-x-4 gap-y-2 md:flex-row md:items-center">
        <SearchInput
          value={query}
          onValueChange={setQuery}
          aria-label="Search icons by name"
          placeholder={`Search ${names.length} icons`}
          className="w-70 max-w-full"
        />
        <p className="text-sm text-muted-foreground tabular-nums" data-icon-count={shown.length} aria-live="polite">
          {shown.length === names.length ? `${names.length} icons` : `${shown.length} of ${names.length} icons`}
        </p>
        <p className="text-sm text-muted-foreground md:ml-auto md:text-right">{note}</p>
      </div>
      {shown.length > 0 ? (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(--spacing(23),1fr))] border-t border-l border-border">
          {shown.map((name) => {
            const Icon = set[name]
            const done = copied && picked === name
            return (
              <li key={name} className="min-w-0 border-r border-b border-border">
                <button
                  type="button"
                  data-icon-tile={name}
                  aria-label={`${name}, ${references[name]} references. Copy`}
                  onClick={() => {
                    setPicked(name)
                    void copy(name)
                  }}
                  className="group/tile relative flex h-20 w-full min-w-0 flex-col items-center justify-center gap-3 px-2 transition-colors duration-quick hover:bg-muted"
                >
                  <span className="absolute top-1.5 right-2 font-mono text-xs text-muted-foreground tabular-nums opacity-0 transition-opacity duration-quick group-hover/tile:opacity-100 group-focus-visible/tile:opacity-100">
                    {references[name]}
                  </span>
                  <Icon className="size-4" />
                  <span className={cn("w-full truncate text-center text-xs", done ? "text-foreground" : "text-muted-foreground")}>
                    {done ? "Copied" : name.replace(/Icon$/, "")}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">No icon by that name. Ask for one rather than drawing it inline.</p>
      )}
      <span aria-live="polite" className="sr-only">
        {copied && picked ? `${picked} copied to the clipboard` : ""}
      </span>
    </div>
  )
}

export { IconBrowser }
