"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { ChangeTag } from "@/components/change-tag"
import { SearchIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command"
import { Kbd } from "@/components/ui/kbd"

type SearchPiece = { slug: string; name: string; added?: string; updated?: string }

const pages: { href: string; name: string; added?: string; updated?: string }[] = [
  { href: "/library", name: "Library overview", updated: "2026-11-28" },
  { href: "/foundations", name: "Foundations", updated: "2026-11-28" },
  { href: "/motion", name: "Motion", added: "2026-11-28" },
  { href: "/blocks", name: "Blocks", updated: "2026-11-29" },
  { href: "/get-started", name: "Get started" },
]

// The header's search: a 240px field with Cmd+K at its end, or an icon
// button below 1024, where the field would meet the section switch. Either,
// or Cmd+K (Ctrl+K), opens a command dialog with every page and piece; the
// current piece says "This page". Cmd+Enter (Ctrl+Enter) opens the picked
// result in a new tab.
function PieceSearch({ pieces, blocks, current }: { pieces: SearchPiece[]; blocks: SearchPiece[]; current?: string }) {
  const [open, setOpen] = React.useState(false)
  const router = useRouter()

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen((o) => !o)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  function go(href: string) {
    setOpen(false)
    router.push(href)
  }

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        className="hidden w-60 justify-start gap-2 px-2 font-normal text-muted-foreground lg:inline-flex"
      >
        <SearchIcon className="size-3.5" />
        Search pieces
        <Kbd className="ml-auto">⌘K</Kbd>
      </Button>
      <Button variant="ghost" size="icon" aria-label="Search pieces" onClick={() => setOpen(true)} className="lg:hidden">
        <SearchIcon className="size-3.5" />
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen} title="Search" description="Search pages, pieces and blocks.">
        <Command>
          <CommandInput placeholder="Search pieces" />
          <CommandList>
            <CommandEmpty>Nothing matches that.</CommandEmpty>
            <CommandGroup heading="Pages">
              {pages.map(({ href, name, added, updated }) => (
                <CommandItem key={href} value={name} data-href={href} data-change-row onSelect={() => go(href)}>
                  {name}
                  <ChangeTag added={added} updated={updated} />
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Pieces">
              {pieces.map(({ slug, name, added, updated }) => (
                <CommandItem key={slug} value={name} data-href={`/library/${slug}`} data-change-row onSelect={() => go(`/library/${slug}`)}>
                  {name}
                  <ChangeTag added={added} updated={updated} />
                  {slug === current && <CommandShortcut className="tracking-normal">This page</CommandShortcut>}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Blocks">
              {blocks.map(({ slug, name, added, updated }) => (
                <CommandItem key={slug} value={`${name} block`} data-href={`/blocks/${slug}`} data-change-row onSelect={() => go(`/blocks/${slug}`)}>
                  {name}
                  <ChangeTag added={added} updated={updated} />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}

export { PieceSearch }
export type { SearchPiece }
