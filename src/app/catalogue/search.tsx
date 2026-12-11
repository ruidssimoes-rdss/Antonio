"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "@/components/ui/command"
import type { CatalogueRow } from "@/catalogue"

// The site's Search (Cmd K): the sections, then every live piece, block,
// pattern, foundation and Motion page from the catalogue. A row matches on
// its name, its line and the other words people use for it ("modal" finds
// Dialog). With nothing typed, the pages opened last come first, kept in
// this browser only.
const pages: { href: string; name: string }[] = [
  { href: "/catalogue", name: "Catalogue" },
  { href: "/packs", name: "Packs" },
  { href: "/foundations", name: "Foundations" },
  { href: "/motion", name: "Motion" },
  { href: "/patterns", name: "Patterns" },
  { href: "/patterns/rules", name: "Rules" },
  { href: "/get-started", name: "Get started" },
  { href: "/get-started/install", name: "Full install guide" },
]

const groups: { kind: CatalogueRow["kind"]; heading: string }[] = [
  { kind: "piece", heading: "Pieces" },
  { kind: "block", heading: "Blocks" },
  { kind: "pattern", heading: "Patterns" },
  { kind: "foundation", heading: "Foundations" },
  { kind: "motion", heading: "Motion" },
]

const recentKey = "antonio:recent"

function readRecent(): string[] {
  try {
    const stored = JSON.parse(localStorage.getItem(recentKey) ?? "[]")
    return Array.isArray(stored) ? stored.filter((href) => typeof href === "string") : []
  } catch {
    return []
  }
}

function remember(href: string) {
  try {
    localStorage.setItem(recentKey, JSON.stringify([href, ...readRecent().filter((item) => item !== href)].slice(0, 5)))
  } catch {}
}

// Group labels quiet, as the top row's search.
const quietHeading =
  "**:[[cmdk-group-heading]]:flex **:[[cmdk-group-heading]]:h-7 **:[[cmdk-group-heading]]:items-center **:[[cmdk-group-heading]]:font-normal **:[[cmdk-group-heading]]:text-quiet-foreground"

function CatalogueSearch({ rows, open, onOpenChange }: { rows: CatalogueRow[]; open: boolean; onOpenChange: (open: boolean) => void }) {
  const router = useRouter()
  const [query, setQuery] = useState("")
  const [recent, setRecent] = useState<string[]>([])

  function change(next: boolean) {
    if (next) {
      setRecent(readRecent())
      setQuery("")
    }
    onOpenChange(next)
  }

  function go(href: string) {
    remember(href)
    onOpenChange(false)
    router.push(href)
  }

  const byPath = new Map(rows.map((item) => [item.path, item]))
  const recentRows = recent.map((href) => byPath.get(href)).filter((item): item is CatalogueRow => Boolean(item))

  const row = (item: CatalogueRow, prefix = "") => (
    <CommandItem
      key={`${prefix}${item.kind}-${item.slug}`}
      value={`${prefix}${item.name} ${item.kind}`}
      keywords={[...item.synonyms, item.line, item.job ?? ""].filter(Boolean)}
      data-href={item.path}
      onSelect={() => go(item.path)}
      className="h-(--size-row)"
    >
      {item.name}
      {item.status === "experimental" && (
        <CommandShortcut className="tracking-normal text-quiet-foreground group-data-selected/command-item:text-quiet-foreground">Experimental</CommandShortcut>
      )}
    </CommandItem>
  )

  return (
    <CommandDialog open={open} onOpenChange={change} title="Search" description="Search every piece, block, pattern and page.">
      <Command>
        <CommandInput placeholder="Search pieces, blocks and pages" value={query} onValueChange={setQuery} />
        <CommandList>
          <CommandEmpty>Nothing matches that. Try what it does, as in “pick a date”.</CommandEmpty>
          {!query && recentRows.length > 0 && (
            <CommandGroup heading="Recent" className={quietHeading}>
              {recentRows.map((item) => row(item, "recent "))}
            </CommandGroup>
          )}
          <CommandGroup heading="Pages" className={quietHeading}>
            {pages.map(({ href, name }) => (
              <CommandItem key={href} value={`${name} page`} data-href={href} onSelect={() => go(href)} className="h-(--size-row)">
                {name}
              </CommandItem>
            ))}
          </CommandGroup>
          {groups.map(({ kind, heading }) => (
            <CommandGroup key={kind} heading={heading} className={quietHeading}>
              {rows.filter((item) => item.kind === kind).map((item) => row(item))}
            </CommandGroup>
          ))}
        </CommandList>
      </Command>
    </CommandDialog>
  )
}

export { CatalogueSearch }
