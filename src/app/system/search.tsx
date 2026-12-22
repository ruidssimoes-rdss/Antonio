"use client"

import { usePathname, useRouter } from "next/navigation"
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react"
import { cn } from "cn"

import { SearchIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import type { CatalogueRow } from "@/catalogue"
import { resolve } from "../../../packages/cli/bin/resolve.mjs"

import type { Place, Thing } from "./places"

// Search: the icon at the end of the first bar, or Cmd K. It drops under its
// bar in the menus' own paper: the field, then what it found, each with
// the group it lives in.

type Found = Thing & { place: string; leads: boolean }

// Every typed word starts a word of the name, or of the words people use for
// it. A name that starts with what was typed comes first.
function score(thing: Found, typed: string[]) {
  const starts = (text: string) => {
    const words = text.toLowerCase().split(/[^a-z0-9à-ú]+/)
    return typed.every((word) => words.some((each) => each.startsWith(word)))
  }
  const name = thing.name.toLowerCase()
  if (name === typed.join(" ")) return 4
  // A group's own name ("colour") opens its first page.
  if (thing.place.toLowerCase() === typed.join(" ")) return thing.leads ? 3.5 : 1
  if (name.startsWith(typed.join(" "))) return 3
  if (starts(thing.name)) return 2
  if (thing.synonyms.some((word) => word.toLowerCase() === typed.join(" "))) return 2
  return starts(thing.synonyms.join(" ")) ? 1 : 0
}

function Search({ places, rows, open, onOpenChange, triggerClass }: { places: Place[]; rows: CatalogueRow[]; open: boolean; onOpenChange: (open: boolean) => void; triggerClass?: string }) {
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey) || event.shiftKey || event.altKey) return
      event.preventDefault()
      onOpenChange(!open)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open, onOpenChange])
  return (
    <>
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              ref={trigger}
              variant="ghost"
              size="icon"
              aria-label="Search"
              aria-haspopup="dialog"
              aria-expanded={open}
              data-search-trigger=""
              className={cn(triggerClass, "aria-expanded:bg-transparent")}
              onClick={() => onOpenChange(!open)}
            />
          }
        >
          <SearchIcon />
        </TooltipTrigger>
        <TooltipContent>Search</TooltipContent>
      </Tooltip>
      {open && (
        <Drop
          places={places}
          rows={rows}
          onClose={(refocus) => {
            onOpenChange(false)
            if (refocus) trigger.current?.focus({ preventScroll: true })
          }}
        />
      )}
    </>
  )
}

function Drop({ places, rows, onClose, className = "absolute inset-x-2.5 top-full mt-2 wide:inset-x-0" }: { places: Place[]; rows: CatalogueRow[]; onClose: (refocus: boolean) => void; className?: string }) {
  const id = useId()
  const router = useRouter()
  const pathname = usePathname()
  const box = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState("")
  const [at, setAt] = useState(0)

  const everything = useMemo<Found[]>(() => places.flatMap(({ name, things }) => things.map((thing, index) => ({ ...thing, place: name, leads: index === 0 }))), [places])
  const found = useMemo<Found[]>(() => {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    if (!words.length) return []
    const matches = everything
      .map((thing) => ({ thing, rank: score(thing, words) }))
      .filter(({ rank }) => rank > 0)
      .sort((a, b) => b.rank - a.rank)
    // An ask in plain words ("pick a date range") puts the piece that
    // answers it first, by the same resolver the installer uses.
    if ((matches[0]?.rank ?? 0) < 3 && query.trim().length >= 3) {
      const answer = resolve({ items: rows }, query)
      const href = answer && new URL(answer.piece.page).pathname
      const best = everything.find((thing) => thing.href === href)
      if (best) return [best, ...matches.map(({ thing }) => thing).filter((thing) => thing !== best)].slice(0, 40)
    }
    return matches.map(({ thing }) => thing).slice(0, 40)
  }, [query, everything, rows])

  useEffect(() => {
    input.current?.focus({ preventScroll: true })
    function onPointerDown(event: PointerEvent) {
      const target = event.target
      if (target instanceof Element && !box.current?.contains(target) && !target.closest("[data-search-trigger]")) onClose(false)
    }
    window.addEventListener("pointerdown", onPointerDown)
    return () => window.removeEventListener("pointerdown", onPointerDown)
  }, [onClose])

  useEffect(() => {
    document.getElementById(`${id}-${at}`)?.scrollIntoView({ block: "nearest" })
  }, [id, at])

  function go(thing: Found) {
    onClose(false)
    if (thing.href !== pathname) router.push(thing.href)
  }

  function onKeys(event: ReactKeyboardEvent) {
    const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0
    if (step) {
      event.preventDefault()
      if (found.length) setAt((at + step + found.length) % found.length)
    } else if (event.key === "Enter" && found[at]) {
      event.preventDefault()
      go(found[at])
    } else if (event.key === "Escape") {
      event.preventDefault()
      if (query) setQuery("")
      else onClose(true)
    } else if (event.key === "Tab") {
      onClose(true)
    }
  }

  return (
    <div
      ref={box}
      role="dialog"
      aria-label="Search"
      onKeyDown={onKeys}
      className={cn("z-50 flex max-h-[min(--spacing(140),70dvh)] flex-col overflow-hidden site-menu bg-popover text-sm text-popover-foreground shadow-paper duration-quick ease-drum animate-in fade-in-0 slide-in-from-top-1 motion-reduce:animate-none", className)}
    >
      <input
        ref={input}
        role="combobox"
        aria-expanded={found.length > 0}
        aria-controls={id}
        aria-activedescendant={found[at] ? `${id}-${at}` : undefined}
        aria-label="Search António"
        placeholder="Search"
        autoComplete="off"
        spellCheck={false}
        value={query}
        onChange={(event) => {
          setQuery(event.target.value)
          setAt(0)
        }}
        className="h-12 w-full shrink-0 bg-transparent px-4 text-base outline-none placeholder:text-faint md:text-sm"
      />
      <ul id={id} role="listbox" aria-label="Results" className={cn("site-scroll", found.length > 0 && "border-t border-border p-1.5")}>
        {found.map((thing, index) => (
          <li
            key={thing.href}
            id={`${id}-${index}`}
            role="option"
            aria-selected={index === at}
            onPointerMove={() => setAt(index)}
            onClick={() => go(thing)}
            className={cn("flex h-11 cursor-default items-center justify-between gap-4 rounded-sm px-2.5 wide:h-8", index === at && "bg-popover-accent")}
          >
            <span className="truncate">{thing.name}</span>
            <span className="shrink-0 text-faint">{thing.place}</span>
          </li>
        ))}
      </ul>
      {query.trim() && found.length === 0 && <p className="border-t border-border px-4 py-4 text-faint">No match</p>}
    </div>
  )
}

// Cmd K opens it from anywhere, and closes it again.
function useSearchKey(setOpen: (change: (open: boolean) => boolean) => void) {
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey) || event.shiftKey || event.altKey) return
      event.preventDefault()
      setOpen((open) => !open)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [setOpen])
}

// Search over the page, in the middle of the window.
function SearchPanel(props: { places: Place[]; rows: CatalogueRow[]; onClose: () => void }) {
  return <Drop {...props} className="fixed inset-x-4 top-4 mx-auto max-w-140 md:top-24" />
}

export { Search, SearchPanel, useSearchKey }
