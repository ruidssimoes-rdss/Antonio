"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

import { Command, CommandDialog, CommandEmpty, CommandFooter, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "@/components/ui/command"
import { Kbd } from "@/components/ui/kbd"
import type { CatalogueRow } from "@/catalogue"
import { resolve } from "../../../packages/cli/bin/resolve.mjs"

// The site's Search (Cmd K): the sections, then every live piece, block,
// pattern, foundation and Motion page from the catalogue. A row matches on
// its name, its line and the other words people use for it ("modal" finds
// Dialog). With nothing typed, the pages opened last come first, kept in
// this browser only. With an ask typed ("pick a date range"), the piece that
// answers it comes first, worked out by the same resolver as /resolve and
// the installer, with the piece it was picked over.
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

// Every typed word starts a word of the row's name or its other words, so
// "modal" finds Dialog (its synonym) but not every name with an m, o, d, a
// and l in it. A match in the name ranks above one in the other words.
function strict(value: string, search: string, keywords?: string[]) {
  const typed = search.toLowerCase().split(/\s+/).filter(Boolean)
  if (!typed.length) return 1
  const starts = (text: string) => {
    const words = text.toLowerCase().split(/[^a-z0-9]+/)
    return typed.every((t) => words.some((word) => word.startsWith(t)))
  }
  if (starts(value)) return 1
  if (starts((keywords ?? []).join(" "))) return 0.5
  return 0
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

  // The piece that answers the ask, once there are a few letters to go on.
  const answer = query.trim().length >= 3 ? resolve({ items: rows }, query) : null
  const best = answer && byPath.get(new URL(answer.piece.page).pathname)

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
    <CommandDialog size="lg" open={open} onOpenChange={change} title="Search" description="Search every piece, block, pattern and page.">
      <Command filter={strict}>
        <CommandInput placeholder="Search pieces, blocks and pages" value={query} onValueChange={setQuery} />
        <CommandList>
          {!best && <CommandEmpty>Nothing matches that. Try what it does, as in “pick a date”.</CommandEmpty>}
          {best && (
            <CommandGroup heading="Best match" className={quietHeading} forceMount>
              <CommandItem
                value={`best ${best.name}`}
                forceMount
                data-href={best.path}
                onSelect={() => go(best.path)}
                className="flex-col items-start gap-0.5 py-2"
              >
                <span>{best.name}</span>
                <span className="text-xs text-muted-foreground">{answer.reason.replace(/^It answers /, "For ")}</span>
              </CommandItem>
            </CommandGroup>
          )}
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
        {/* The keys, for a first visit: move, open, close. */}
        <CommandFooter className="mx-0 mb-0 gap-x-4">
          <span className="flex items-center gap-1.5"><Kbd>↑</Kbd><Kbd>↓</Kbd>Move</span>
          <span className="flex items-center gap-1.5"><Kbd>↵</Kbd>Open</span>
          <span className="flex items-center gap-1.5"><Kbd>esc</Kbd>Close</span>
        </CommandFooter>
      </Command>
    </CommandDialog>
  )
}

export { CatalogueSearch }
