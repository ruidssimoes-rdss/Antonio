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
} from "@/components/ui/command"

const pages = [
  { href: "/foundations", name: "Foundations" },
  { href: "/library", name: "Library" },
]

// The Search icon button and the command palette it opens. Cmd+K or Ctrl+K opens
// it too, only while the landing is on screen. Cmd+Enter (Ctrl+Enter) opens
// the picked result in a new tab.
function SearchPalette({ pieces }: { pieces: { slug: string; name: string }[] }) {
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
              {pages.map(({ href, name }) => (
                <CommandItem key={href} data-href={href} onSelect={() => go(href)}>
                  {name}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Pieces">
              {pieces.map(({ slug, name }) => (
                <CommandItem key={slug} data-href={`/library/${slug}`} onSelect={() => go(`/library/${slug}`)}>
                  {name}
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
