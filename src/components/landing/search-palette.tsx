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
} from "@/components/ui/command"

const pages: { href: string; name: string; added?: string; updated?: string }[] = [
  { href: "/foundations", name: "Foundations", updated: "2026-11-28" },
  { href: "/library", name: "Library", updated: "2026-11-28" },
]

// The Search icon button and the command palette it opens. Cmd+K or Ctrl+K opens
// it too, only while the landing is on screen. Cmd+Enter (Ctrl+Enter) opens
// the picked result in a new tab.
function SearchPalette({
  pieces,
}: {
  pieces: { slug: string; name: string; added?: string; updated?: string }[]
}) {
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
      <Button variant="outline" size="icon" aria-label="Search" onClick={() => setOpen(true)}>
        <SearchIcon />
      </Button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Search"
        description="Search pages and pieces."
      >
        <Command>
          <CommandInput placeholder="Search pieces" />
          <CommandList>
            <CommandEmpty>Nothing matches that.</CommandEmpty>
            <CommandGroup heading="Pages">
              {pages.map(({ href, name, added, updated }) => (
                <CommandItem key={href} value={name} data-href={href} onSelect={() => go(href)}>
                  {name}
                  <ChangeTag added={added} updated={updated} />
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Pieces">
              {pieces.map(({ slug, name, added, updated }) => (
                <CommandItem key={slug} value={name} data-href={`/library/${slug}`} onSelect={() => go(`/library/${slug}`)}>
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

export { SearchPalette }
