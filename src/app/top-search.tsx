"use client"

import { useRouter } from "next/navigation"
import { lazy, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react"

import { ChangeTag } from "@/components/change-tag"
import { SearchIcon } from "@/components/icons"
import { searchPages, searchSections } from "@/components/piece-search"
import type { SearchIndex } from "@/components/search-index"
import { TileIcon } from "@/components/tile"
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
import { Separator } from "@/components/ui/separator"

import { sectionIcons, type SiteSection } from "./site-nav"

// The pieces' and blocks' pictures, loaded when search first opens.
const SearchPicture = lazy(() => import("./search-picture").then(({ SearchPicture }) => ({ default: SearchPicture })))

// home: the section the row belongs to, for its icon; section: the words
// under the preview.
type Hit = { href: string; name: string; label: string; current: boolean; home: string; section: string }
type HitGroup = { value: string; items: Hit[] }

// The same groups and rows as the search dialog: the section pages, then
// every piece, block, foundation and Motion page. A row's label carries its
// section ("Pricing block"), so typing "block" finds the blocks.
function groupsOf(index: SearchIndex, sections: SiteSection[], current?: string): HitGroup[] {
  const nameOf = (href: string) => sections.find((section) => section.href === href)?.name ?? ""
  return [
    {
      value: "Pages",
      items: searchPages.map(({ href, name }) => ({ href, name, label: name, current: false, home: href, section: "Section" })),
    },
    ...searchSections.map(({ key, heading, path, suffix }) => ({
      value: heading,
      items: index[key].map(({ slug, name }) => ({
        href: `${path}/${slug}`,
        name,
        label: `${name}${suffix}`,
        current: key === "pieces" && slug === current,
        home: path,
        section: nameOf(path),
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

// The preview column: the highlighted row's picture on a muted tile, as its
// index tile shows it (Foundations and Motion drawings come drawn from the
// server; pieces and blocks load with the first search), or its section's
// icon; under it the name and the section. Empty when nothing matches.
function Preview({ hit, art }: { hit?: Hit; art: Record<string, ReactNode> }) {
  if (!hit) return null
  const Icon = sectionIcons[hit.home]
  const icon = Icon ? (
    <TileIcon>
      <Icon />
    </TileIcon>
  ) : null
  return (
    <>
      <div className="flex h-(--size-tile) items-center justify-center overflow-hidden rounded-md border border-border bg-muted">
        {art[hit.href] ?? (
          <Suspense fallback={icon}>
            <SearchPicture href={hit.href} fallback={icon} />
          </Suspense>
        )}
      </div>
      <div className="flex flex-col gap-0.5 px-0.5">
        <p className="truncate text-sm font-medium">{hit.name}</p>
        <p className="text-xs text-muted-foreground">{hit.section}</p>
      </div>
    </>
  )
}

// The top row's Search, from 768: typed in place, like a desktop
// spotlight. The results open right under the bar, centred on it, 640 wide
// and never wider than the panel less its padding (Combobox, anchored to
// the bar): the list at the left, a preview of the highlighted row at the
// right. Cmd+K (Ctrl+K) puts the
// caret in the bar and opens them; the arrows move, Enter opens the row,
// Cmd+Enter opens it in a new tab; Esc closes and gives focus back to where
// it was; a click outside closes. onOpenChange tells the shell, which dims
// the page behind. Below 768 the shell's icon opens the search dialog.
function TopSearch({
  index,
  sections,
  art,
  current,
  onOpenChange,
}: {
  index: SearchIndex
  sections: SiteSection[]
  art: Record<string, ReactNode>
  current?: string
  onOpenChange: (open: boolean) => void
}) {
  const router = useRouter()
  const anchor = useRef<HTMLDivElement>(null)
  const field = useRef<HTMLInputElement>(null)
  const back = useRef<Element | null>(null)
  const highlighted = useRef<Hit | undefined>(undefined)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [active, setActive] = useState<Hit | undefined>(undefined)
  const groups = useMemo(() => groupsOf(index, sections, current), [index, sections, current])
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
  // first row is lit and the preview shows it there too.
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
    <div ref={anchor} data-slot="search-input" className="max-md:hidden">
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
          if (hit) setActive(hit)
        }}
        itemToStringLabel={(hit) => hit.label}
        itemToStringValue={(hit) => hit.href}
        autoHighlight
      >
        <ComboboxInput
          ref={field}
          showTrigger={false}
          placeholder="Search"
          aria-label="Search pages"
          className="w-full"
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
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          {!query && (
            <InputGroupAddon align="inline-end">
              <Kbd>⌘K</Kbd>
            </InputGroupAddon>
          )}
        </ComboboxInput>
        {/* The panel is the window less 12 each side, the sidebar (28 as a
            rail, 256 expanded), the 24 gap and its border; less its 40 padding
            each side, that is the room the results may take. */}
        <ComboboxContent
          anchor={anchor}
          align="center"
          className="w-160 max-w-[min(var(--available-width),calc(100vw-var(--spacing)*39.5))] lg:max-w-[min(var(--available-width),calc(100vw-var(--spacing)*96.5))] lg:in-data-[site-nav=collapsed]:max-w-[min(var(--available-width),calc(100vw-var(--spacing)*39.5))]"
        >
          {/* The list's scroll box shows about ten rows (384), never more than
              the room under the bar down to the panel's padding: the room
              Combobox gives (to 5 above the window's foot) less the window's
              12, the panel's border and 40 padding, and the results' borders,
              50 in all. */}
          <div className="flex">
            <div className="min-w-0 flex-1 *:has-data-[slot=combobox-list]:max-h-[min(--spacing(96),calc(var(--available-height)---spacing(12.5)))]">
              <ComboboxEmpty>Nothing matches that.</ComboboxEmpty>
              <ComboboxList>
                {(group: HitGroup) => (
                  <ComboboxGroup key={group.value} items={group.items}>
                    <ComboboxLabel>{group.value}</ComboboxLabel>
                    <ComboboxCollection>
                      {(hit: Hit) => (
                        <ComboboxItem key={hit.href} value={hit} data-href={hit.href} data-change-row>
                          <span className="truncate">
                            <Marked name={hit.name} query={query} />
                          </span>
                          <ChangeTag page={hit.href} />
                          {hit.current && <span className="ml-auto shrink-0 text-xs text-muted-foreground">This page</span>}
                        </ComboboxItem>
                      )}
                    </ComboboxCollection>
                  </ComboboxGroup>
                )}
              </ComboboxList>
            </div>
            <Separator orientation="vertical" />
            <div data-slot="search-preview" className="flex w-62 shrink-0 flex-col gap-2.5 p-3">
              <Preview hit={shown.length > 0 ? active : undefined} art={art} />
            </div>
          </div>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

export { TopSearch }
