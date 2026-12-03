"use client"

import { usePathname, useRouter } from "next/navigation"
import { useEffect, useMemo, useRef, useState } from "react"

import { MapPinIcon } from "@/components/icons"
import { searchPages, searchSections } from "@/components/piece-search"
import type { SearchIndex } from "@/components/search-index"
import {
  Combobox,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
} from "@/components/ui/combobox"
import { InputGroupAddon } from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"

type Hit = { href: string; name: string; label: string; current: boolean }
type HitGroup = { value: string; items: Hit[] }

// The same groups and rows as the search dialog: the section pages, then
// every piece, block, foundation and Motion page. A row's label carries its
// section ("Pricing block"), so typing "block" finds the blocks. The row
// whose address is the page's own is the current one, in every section.
function groupsOf(index: SearchIndex, pathname: string): HitGroup[] {
  return [
    {
      value: "Pages",
      items: searchPages.map(({ href, name }) => ({ href, name, label: name, current: href === pathname })),
    },
    ...searchSections.map(({ key, heading, path, suffix }) => ({
      value: heading,
      items: index[key].map(({ slug, name }) => ({
        href: `${path}/${slug}`,
        name,
        label: `${name}${suffix}`,
        current: `${path}/${slug}` === pathname,
      })),
    })),
  ]
}

// Accents and case aside, as the Combobox's own filter matches.
const fold = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()

// The rows whose label holds what was typed; in each group the names that
// start with it come first, the rest after, each part in its A to Z order.
function filterGroups(groups: HitGroup[], query: string): HitGroup[] {
  const typed = fold(query.trim())
  if (!typed) return groups
  return groups
    .map(({ value, items }) => {
      const found = items.filter((hit) => fold(hit.label).includes(typed))
      const first = found.filter((hit) => fold(hit.name).startsWith(typed))
      return { value, items: [...first, ...found.filter((hit) => !first.includes(hit))] }
    })
    .filter(({ items }) => items.length > 0)
}

// A row's name with the letters that match what was typed in medium.
function Marked({ name, query }: { name: string; query: string }) {
  const typed = query.trim().toLowerCase()
  const at = typed ? name.toLowerCase().indexOf(typed) : -1
  if (at < 0) return name
  return (
    <>
      {name.slice(0, at)}
      <span className="font-medium">{name.slice(at, at + typed.length)}</span>
      {name.slice(at + typed.length)}
    </>
  )
}

// The top row's Search, from 768: typed in place, like a desktop
// spotlight. A plain bar, 256 wide, on the popover fill with no icon; the
// results open 6 under it at exactly its width, one list with no preview.
// The current page's row ends in a pin instead of words. Cmd+K (Ctrl+K)
// puts the caret in the bar and opens them; the arrows move, Enter opens the row,
// Cmd+Enter opens it in a new tab; Esc closes and gives focus back to where
// it was; a click outside closes. onOpenChange tells the shell, which dims
// the page behind. Below 768 the shell's icon opens the search dialog.
// current is the shell's Library slug; the pin now reads the address itself,
// so it works on every section.
function TopSearch({
  index,
  onOpenChange,
}: {
  index: SearchIndex
  current?: string
  onOpenChange: (open: boolean) => void
}) {
  const router = useRouter()
  const pathname = usePathname()
  const anchor = useRef<HTMLDivElement>(null)
  const field = useRef<HTMLInputElement>(null)
  const back = useRef<Element | null>(null)
  const highlighted = useRef<Hit | undefined>(undefined)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const groups = useMemo(() => groupsOf(index, pathname), [index, pathname])
  const shown = useMemo(() => filterGroups(groups, query), [groups, query])

  function show(next: boolean) {
    if (!next) highlighted.current = undefined
    setOpen(next)
    onOpenChange(next)
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return
      if (!window.matchMedia("(min-width: 768px)").matches) return
      event.preventDefault()
      if (document.activeElement !== field.current) back.current = document.activeElement
      field.current?.focus()
      setOpen(true)
      onOpenChange(true)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [onOpenChange])

  // The Combobox highlights its first row only while filtering; opened
  // empty, the bar presses its own Arrow Down once the rows are in, so the
  // first row is lit.
  useEffect(() => {
    if (!open || query) return
    const frame = requestAnimationFrame(() => {
      if (highlighted.current) return
      field.current?.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }))
    })
    return () => cancelAnimationFrame(frame)
  }, [open, query])

  function go(hit: Hit) {
    show(false)
    setQuery("")
    back.current = null
    field.current?.blur()
    router.push(hit.href)
  }

  return (
    <div ref={anchor} data-slot="search-input" className="w-64! justify-self-center max-md:hidden">
      <Combobox<Hit>
        items={groups}
        filteredItems={shown}
        value={null}
        onValueChange={(hit) => hit && go(hit)}
        inputValue={query}
        onInputValueChange={(value, details) => {
          if (details.reason !== "item-press") setQuery(value)
        }}
        open={open}
        onOpenChange={(next, details) => {
          show(next)
          if (next || details.reason !== "escape-key") return
          setQuery("")
          const to = back.current
          back.current = null
          if (to instanceof HTMLElement && to !== document.body && to.isConnected) to.focus()
          else field.current?.blur()
        }}
        onItemHighlighted={(hit) => {
          highlighted.current = hit
        }}
        itemToStringLabel={(hit) => hit.label}
        itemToStringValue={(hit) => hit.href}
        autoHighlight
      >
        {/* The bar: the popover's fill and edge, placeholder and Cmd+K in
            the quiet text colour, the Kbd on the bar's own fill. Input
            Group's focus edge stays, so keyboard focus shows. */}
        <ComboboxInput
          ref={field}
          showTrigger={false}
          placeholder="Search"
          aria-label="Search pages"
          className="w-full rounded-md border-popover-border bg-popover dark:bg-popover [&_input]:placeholder:text-quiet-foreground"
          onFocus={(event) => {
            if (event.relatedTarget && !back.current) back.current = event.relatedTarget
          }}
          onKeyDown={(event) => {
            const hit = highlighted.current
            if (event.key !== "Enter" || !(event.metaKey || event.ctrlKey) || !hit || !open) return
            event.preventDefault()
            window.open(hit.href, "_blank", "noopener")
          }}
        >
          {!query && (
            <InputGroupAddon align="inline-end">
              <Kbd className="bg-popover text-quiet-foreground">⌘K</Kbd>
            </InputGroupAddon>
          )}
        </ComboboxInput>
        {/* Exactly the bar's width, edges on its edges, corners 6. The list's
            scroll box shows ten rows (370: its 6 padding, two group labels
            and ten rows of 28, 2 apart, and the foot padding), never more
            than the room under the bar down to the panel's padding: the room
            Combobox gives (to 5 above the window's foot) less the window's
            12, the panel's border and 40 padding, and the results' borders,
            50 in all. */}
        <ComboboxContent
          anchor={anchor}
          className="w-(--anchor-width) max-w-none min-w-(--anchor-width) rounded-md *:has-data-[slot=combobox-list]:max-h-[min(--spacing(92.5),calc(var(--available-height)---spacing(12.5)))]"
        >
          <ComboboxEmpty>Nothing matches that.</ComboboxEmpty>
          <ComboboxList className="flex flex-col gap-0.5">
            {(group: HitGroup) => (
              <ComboboxGroup key={group.value} items={group.items} className="flex flex-col gap-0.5">
                <ComboboxLabel className="flex h-7 items-center text-quiet-foreground">{group.value}</ComboboxLabel>
                <ComboboxCollection>
                  {(hit: Hit) => (
                    <ComboboxItem key={hit.href} value={hit} data-href={hit.href} className={hit.current ? "pr-2" : undefined}>
                      <span className="truncate">
                        <Marked name={hit.name} query={query} />
                      </span>
                      {hit.current && (
                        <span className="ml-auto flex shrink-0 text-quiet-foreground">
                          <MapPinIcon aria-hidden="true" className="size-4" />
                          <span className="sr-only">This page</span>
                        </span>
                      )}
                    </ComboboxItem>
                  )}
                </ComboboxCollection>
              </ComboboxGroup>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

export { TopSearch }
