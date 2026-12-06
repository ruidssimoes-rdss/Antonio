"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { ChangeTag } from "@/components/change-tag"
import { MapPinIcon, SearchIcon } from "@/components/icons"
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
  { href: "/patterns", name: "Patterns" },
  { href: "/get-started", name: "Get started" },
  { href: "/get-started/install", name: "Full install guide" },
]

// The search: by default a 240px field with Cmd+K at its end, or an icon
// button below 1024, where the field would meet the section switch. Either,
// or Cmd+K (Ctrl+K), opens a command dialog with every page: the section
// pages, then every piece, block, foundation and Motion page; the current
// piece ends in a pin, named "This page" for screen readers. Cmd+Enter
// (Ctrl+Enter) opens the picked result in a new tab. trigger replaces the default field and button with the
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
            <CommandGroup heading="Pages" className={quietHeading}>
              {searchPages.map(({ href, name }) => (
                <CommandItem key={href} value={name} data-href={href} onSelect={() => go(href)} className="h-(--size-row)">
                  {name}
                </CommandItem>
              ))}
            </CommandGroup>
            <SearchSections index={index} current={current} go={go} stripped />
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}

// Group labels as the top row search's: 28 high, 12px, regular, quiet.
const quietHeading =
  "**:[[cmdk-group-heading]]:flex **:[[cmdk-group-heading]]:h-7 **:[[cmdk-group-heading]]:items-center **:[[cmdk-group-heading]]:font-normal **:[[cmdk-group-heading]]:text-quiet-foreground"

// The index's groups, shared by the header's palette and the landing's: each
// item's value carries its section, so a block and a piece of one name stay
// two rows.
const searchSections: { key: keyof SearchIndex; heading: string; path: string; suffix: string }[] = [
  { key: "pieces", heading: "Pieces", path: "/library", suffix: "" },
  { key: "blocks", heading: "Blocks", path: "/blocks", suffix: " block" },
  { key: "foundations", heading: "Foundations", path: "/foundations", suffix: " foundation" },
  { key: "motion", heading: "Motion", path: "/motion", suffix: " motion" },
]

// stripped: the top row search's row look (the phone search): rows 28, no
// update dots, quiet group labels, a pin on the current page. Without it
// (the landing's palette) the rows are as before.
function SearchSections({
  index,
  current,
  go,
  stripped,
}: {
  index: SearchIndex
  current?: string
  go: (href: string) => void
  stripped?: boolean
}) {
  return searchSections.map(({ key, heading, path, suffix }) => (
    <CommandGroup key={key} heading={heading} className={stripped ? quietHeading : undefined}>
      {index[key].map(({ slug, name }: SearchPiece) => {
        const href = `${path}/${slug}`
        const here = key === "pieces" && slug === current
        return stripped ? (
          <CommandItem key={slug} value={`${name}${suffix}`} data-href={href} onSelect={() => go(href)} className="h-(--size-row)">
            {name}
            {here && (
              <CommandShortcut className="flex text-quiet-foreground group-data-selected/command-item:text-quiet-foreground">
                <MapPinIcon aria-hidden="true" className="size-4" />
                <span className="sr-only">This page</span>
              </CommandShortcut>
            )}
          </CommandItem>
        ) : (
          <CommandItem key={slug} value={`${name}${suffix}`} data-href={href} data-change-row onSelect={() => go(href)}>
            {name}
            <ChangeTag page={href} />
            {here && <CommandShortcut className="tracking-normal">This page</CommandShortcut>}
          </CommandItem>
        )
      })}
    </CommandGroup>
  ))
}

export { PieceSearch, SearchSections, searchPages, searchSections }
