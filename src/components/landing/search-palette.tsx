"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { cn } from "cn"

import { ChangeTag } from "@/components/change-tag"
import { SearchIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { SearchSections } from "@/components/piece-search"
import type { SearchIndex } from "@/components/search-index"

const pages: { href: string; name: string }[] = [
  { href: "/foundations", name: "Foundations" },
  { href: "/library", name: "Library" },
]

// The Search button (with its ⌘K hint) and the command palette it opens. Cmd+K or Ctrl+K opens
// it too, only while the landing is on screen. Cmd+Enter (Ctrl+Enter) opens
// the picked result in a new tab.
function SearchPalette({ index, className }: { index: SearchIndex; className?: string }) {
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
      {/* Night: the border is --border, as in Day. The ⌘K hint 4px from the
          top, bottom and right edge. */}
      <Button variant="outline" onClick={() => setOpen(true)} className={cn("pr-1 dark:border-border", className)}>
        <SearchIcon data-icon="inline-start" className="size-4" />
        Search
        <Kbd className="ml-1">⌘K</Kbd>
      </Button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Search"
        description="Search pages, pieces and blocks."
      >
        <Command>
          <CommandInput placeholder="Search pieces" />
          <CommandList>
            <CommandEmpty>Nothing matches that.</CommandEmpty>
            <CommandGroup heading="Pages">
              {pages.map(({ href, name }) => (
                <CommandItem key={href} value={name} data-href={href} data-change-row onSelect={() => go(href)}>
                  {name}
                  <ChangeTag page={href} />
                </CommandItem>
              ))}
            </CommandGroup>
            <SearchSections index={index} go={go} />
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}

export { SearchPalette }
