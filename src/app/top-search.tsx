"use client"

import { useRouter } from "next/navigation"
import { useEffect, useMemo, useRef, useState } from "react"

import { ChangeTag } from "@/components/change-tag"
import { SearchIcon } from "@/components/icons"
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
// section ("Pricing block"), so typing "block" finds the blocks.
function groupsOf(index: SearchIndex, current?: string): HitGroup[] {
  return [
    { value: "Pages", items: searchPages.map(({ href, name }) => ({ href, name, label: name, current: false })) },
    ...searchSections.map(({ key, heading, path, suffix }) => ({
      value: heading,
      items: index[key].map(({ slug, name }) => ({
        href: `${path}/${slug}`,
        name,
        label: `${name}${suffix}`,
        current: key === "pieces" && slug === current,
      })),
    })),
  ]
}

// The top row's Search, from 768: typed in place, like a desktop
// spotlight. The results open right under the bar, centred on it and at
// least as wide (Combobox, anchored to the bar). Cmd+K (Ctrl+K) puts the
// caret in the bar and opens them; the arrows move, Enter opens the row,
// Cmd+Enter opens it in a new tab; Esc closes and gives focus back to where
// it was; a click outside closes. onOpenChange tells the shell, which dims
// the page behind. Below 768 the shell's icon opens the search dialog.
function TopSearch({
  index,
  current,
  onOpenChange,
}: {
  index: SearchIndex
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
  const groups = useMemo(() => groupsOf(index, current), [index, current])

  function show(next: boolean) {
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
        <ComboboxContent anchor={anchor} align="center" className="w-[max(var(--anchor-width),--spacing(100))]">
          <ComboboxEmpty>Nothing matches that.</ComboboxEmpty>
          <ComboboxList>
            {(group: HitGroup) => (
              <ComboboxGroup key={group.value} items={group.items}>
                <ComboboxLabel>{group.value}</ComboboxLabel>
                <ComboboxCollection>
                  {(hit: Hit) => (
                    <ComboboxItem key={hit.href} value={hit} data-href={hit.href} data-change-row>
                      {hit.name}
                      <ChangeTag page={hit.href} />
                      {hit.current && <span className="ml-auto text-xs text-muted-foreground">This page</span>}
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
