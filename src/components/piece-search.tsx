"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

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

type SearchPiece = { slug: string; name: string }

const pages = [
  { href: "/library", name: "Library overview" },
  { href: "/foundations", name: "Foundations" },
  { href: "/motion", name: "Motion" },
]

// The header's search: a 240px field with Cmd+K at its end, or an icon
// button on phones. Either, or Cmd+K (Ctrl+K), opens a command dialog with
// every page and piece; the current piece says "This page". Cmd+Enter
// (Ctrl+Enter) opens the picked result in a new tab.
function PieceSearch({ pieces, current }: { pieces: SearchPiece[]; current?: string }) {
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
        className="hidden w-60 justify-start gap-2 px-2 font-normal text-muted-foreground md:inline-flex"
      >
        <SearchIcon className="size-3.5" />
        Search pieces
        <Kbd className="ml-auto">⌘K</Kbd>
      </Button>
      <Button variant="ghost" size="icon" aria-label="Search pieces" onClick={() => setOpen(true)} className="md:hidden">
        <SearchIcon className="size-3.5" />
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen} title="Search" description="Search pages and pieces.">
        <Command>
          <CommandInput placeholder="Search pieces" />
          <CommandList>
            <CommandEmpty>Nothing matches that.</CommandEmpty>
            <CommandGroup heading="Pages">
              {pages.map(({ href, name }) => (
                <CommandItem key={href} data-href={href} onSelect={() => go(href)}>
                  {name}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Pieces">
              {pieces.map(({ slug, name }) => (
                <CommandItem key={slug} value={name} data-href={`/library/${slug}`} onSelect={() => go(`/library/${slug}`)}>
                  {name}
                  {slug === current && <CommandShortcut className="tracking-normal">This page</CommandShortcut>}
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
