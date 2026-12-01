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
import type { SearchIndex, SearchPiece } from "@/components/search-index"

const searchPages: { href: string; name: string }[] = [
  { href: "/library", name: "Library overview" },
  { href: "/foundations", name: "Foundations" },
  { href: "/motion", name: "Motion" },
  { href: "/blocks", name: "Blocks" },
  { href: "/get-started", name: "Get started" },
]

// The search: by default a 240px field with Cmd+K at its end, or an icon
// button below 1024, where the field would meet the section switch. Either,
// or Cmd+K (Ctrl+K), opens a command dialog with every page: the section
// pages, then every piece, block, foundation and Motion page; the current
// piece says "This page". Cmd+Enter (Ctrl+Enter) opens the picked result in
// a new tab. trigger replaces the default field and button with the
// caller's own control (the site shell's top row), given the opener.
// shortcutWhen: a media query; Cmd+K opens the dialog only while it
// matches (the site shell: below 768, where its Search is an icon).
function PieceSearch({
  index,
  current,
  trigger,
  shortcutWhen,
}: {
  index: SearchIndex
  current?: string
  trigger?: (open: () => void) => React.ReactNode
  shortcutWhen?: string
}) {
  const [open, setOpen] = React.useState(false)
  const router = useRouter()

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (shortcutWhen && !window.matchMedia(shortcutWhen).matches) return
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen((o) => !o)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [shortcutWhen])

  function go(href: string) {
    setOpen(false)
    router.push(href)
  }

  return (
    <>
      {trigger ? trigger(() => setOpen(true)) : (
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
      </>
      )}
      <CommandDialog open={open} onOpenChange={setOpen} title="Search" description="Search pages, pieces and blocks.">
        <Command>
          <CommandInput placeholder="Search pieces" />
          <CommandList>
            <CommandEmpty>Nothing matches that.</CommandEmpty>
            <CommandGroup heading="Pages">
              {searchPages.map(({ href, name }) => (
                <CommandItem key={href} value={name} data-href={href} data-change-row onSelect={() => go(href)}>
                  {name}
                  <ChangeTag page={href} />
                </CommandItem>
              ))}
            </CommandGroup>
            <SearchSections index={index} current={current} go={go} />
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}

// The index's groups, shared by the header's palette and the landing's: each
// item's value carries its section, so a block and a piece of one name stay
// two rows.
const searchSections: { key: keyof SearchIndex; heading: string; path: string; suffix: string }[] = [
  { key: "pieces", heading: "Pieces", path: "/library", suffix: "" },
  { key: "blocks", heading: "Blocks", path: "/blocks", suffix: " block" },
  { key: "foundations", heading: "Foundations", path: "/foundations", suffix: " foundation" },
  { key: "motion", heading: "Motion", path: "/motion", suffix: " motion" },
]

function SearchSections({ index, current, go }: { index: SearchIndex; current?: string; go: (href: string) => void }) {
  return searchSections.map(({ key, heading, path, suffix }) => (
    <CommandGroup key={key} heading={heading}>
      {index[key].map(({ slug, name }: SearchPiece) => {
        const href = `${path}/${slug}`
        return (
          <CommandItem key={slug} value={`${name}${suffix}`} data-href={href} data-change-row onSelect={() => go(href)}>
            {name}
            <ChangeTag page={href} />
            {key === "pieces" && slug === current && <CommandShortcut className="tracking-normal">This page</CommandShortcut>}
          </CommandItem>
        )
      })}
    </CommandGroup>
  ))
}

export { PieceSearch, SearchSections, searchPages, searchSections }
