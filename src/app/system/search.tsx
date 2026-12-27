"use client"

import { usePathname, useRouter } from "next/navigation"
import { lazy, Suspense, useDeferredValue, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react"
import { cn } from "cn"

import type { CatalogueRow } from "@/catalogue"
import { alike } from "@/catalogue/alike"
import { combinations } from "@/catalogue/combinations"
import { resolve } from "../../../packages/cli/bin/resolve.mjs"

import { GridViewIcon } from "@/components/icons"

import { navIcons } from "./nav-icons"
import type { Place, Thing } from "./places"

// Search: the icon beside the name, or Cmd K. A name finds the thing. A few
// words about what is wanted find up to three things that could be it, each
// drawn, with when to use it; then every other match, with its icon and the
// group it lives in.

// The pictures bring the pieces with them, so they load when one is asked for.
const Picture = lazy(() => import("./overview").then((module) => ({ default: module.Picture })))

type Found = Thing & { place: string }

// Every typed word starts a word of the name, or of the words people use for
// it. A name that starts with what was typed comes first.
function score(thing: Found, typed: string[]) {
  const starts = (text: string) => {
    const words = text.toLowerCase().split(/[^a-z0-9à-ú]+/)
    return typed.every((word) => words.some((each) => each.startsWith(word)))
  }
  const name = thing.name.toLowerCase()
  if (name === typed.join(" ")) return 4
  if (thing.place.toLowerCase() === typed.join(" ")) return 1
  // Of two names that start with it, the page people mean by the word itself.
  if (name.startsWith(typed.join(" "))) return thing.synonyms.some((word) => word.toLowerCase() === typed.join(" ")) ? 3.5 : 3
  if (starts(thing.name)) return 2
  if (thing.synonyms.some((word) => word.toLowerCase() === typed.join(" "))) return 2
  return starts(thing.synonyms.join(" ")) ? 1 : 0
}

// Search over the page, in the middle of the window.
function SearchPanel({ heads, places, overviews, rows, onClose }: { heads: Thing[]; places: Place[]; overviews: Thing[]; rows: CatalogueRow[]; onClose: () => void }) {
  const id = useId()
  const router = useRouter()
  const pathname = usePathname()
  const box = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState("")
  const [at, setAt] = useState(0)

  // A group comes before what is in it, under the group it sits in itself.
  const everything = useMemo<Found[]>(() => {
    const parent = (href: string) => (/^\/(foundations\/|motion$)/.test(href) ? "Foundations" : href.startsWith("/catalogue/") ? "Catalogue" : "")
    return [...[...heads, ...overviews].map((thing) => ({ ...thing, place: parent(thing.href) })), ...places.flatMap(({ name, things }) => things.map((thing) => ({ ...thing, place: name })))]
  }, [heads, places, overviews])
  const catalogue = useMemo(() => ({ items: rows, combinations, alike }), [rows])
  const { found, options } = useMemo<{ found: Found[]; options: (Found & { when: string })[] }>(() => {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    if (!words.length) return { found: [], options: [] }
    const matches = everything
      .map((thing) => ({ thing, rank: score(thing, words) }))
      .filter(({ rank }) => rank > 0)
      .sort((a, b) => b.rank - a.rank)
    // The same resolver the installer uses. A name typed in full stays a
    // name, unless other things are easily taken for it. Another word for a
    // page that is no piece ("color") means that page.
    const answer = query.trim().length >= 3 ? resolve(catalogue, query) : null
    const page = matches[0]?.thing
    const named = (matches[0]?.rank ?? 0) >= 3 || (page && !rows.some(({ slug }) => slug === page.slug) && page.synonyms.some((word) => word.toLowerCase() === words.join(" ")))
    const options = (answer && (!named || (answer.options.length > 1 && matches[0].rank === 4)) ? answer.options : []).flatMap(({ page, when }) => {
      const thing = everything.find(({ href }) => href === new URL(page).pathname)
      return thing ? [{ ...thing, when }] : []
    })
    const rest = matches.map(({ thing }) => thing).filter(({ href }) => !options.some((each) => each.href === href))
    return { options, found: [...options, ...rest].slice(0, 40) }
  }, [query, everything, catalogue, rows])
  // The pictures follow a moment behind the typing.
  const drawn = useDeferredValue(options)

  useEffect(() => {
    input.current?.focus({ preventScroll: true })
    function onPointerDown(event: PointerEvent) {
      const target = event.target
      if (target instanceof Element && !box.current?.contains(target) && !target.closest("[data-search-trigger]")) onClose()
    }
    window.addEventListener("pointerdown", onPointerDown)
    return () => window.removeEventListener("pointerdown", onPointerDown)
  }, [onClose])

  useEffect(() => {
    document.getElementById(`${id}-${at}`)?.scrollIntoView({ block: "nearest" })
  }, [id, at])

  function go(thing: Found) {
    onClose()
    if (thing.href !== pathname) router.push(thing.href)
  }

  function onKeys(event: ReactKeyboardEvent) {
    // Among the pictures the side arrows move too, once past the text's end.
    const pictured = at < options.length && input.current?.selectionEnd === query.length
    const step = event.key === "ArrowDown" || (event.key === "ArrowRight" && pictured) ? 1 : event.key === "ArrowUp" || (event.key === "ArrowLeft" && pictured && at > 0) ? -1 : 0
    if (step) {
      event.preventDefault()
      if (found.length) setAt((at + step + found.length) % found.length)
    } else if (event.key === "Enter" && found[at]) {
      event.preventDefault()
      go(found[at])
    } else if (event.key === "Escape") {
      event.preventDefault()
      if (query) setQuery("")
      else onClose()
    } else if (event.key === "Tab") {
      onClose()
    }
  }

  return (
    <div
      ref={box}
      role="dialog"
      aria-label="Search"
      onKeyDown={onKeys}
      className="fixed inset-x-4 top-4 z-50 mx-auto flex max-h-[min(--spacing(140),70dvh)] max-w-180 flex-col overflow-hidden rounded-xl bg-popover site-sm text-popover-foreground shadow-paper duration-quick ease-drum animate-in fade-in-0 slide-in-from-top-1 motion-reduce:animate-none md:top-24"
    >
      <input
        ref={input}
        role="combobox"
        aria-expanded={found.length > 0}
        aria-controls={id}
        aria-activedescendant={found[at] ? `${id}-${at}` : undefined}
        aria-label="Search António"
        placeholder="What are you making?"
        autoComplete="off"
        spellCheck={false}
        value={query}
        onChange={(event) => {
          setQuery(event.target.value)
          setAt(0)
        }}
        className="h-12 w-full shrink-0 bg-transparent px-4 site-md outline-none placeholder:text-muted-foreground md:site-sm"
      />
      <ul id={id} role="listbox" aria-label="Results" className={cn("site-scroll", found.length > 0 && "border-t border-border p-1.5", options.length > 0 && "grid gap-x-1.5 md:grid-cols-3")}>
        {options.map((thing, index) => (
          <li
            key={thing.href}
            id={`${id}-${index}`}
            role="option"
            aria-selected={index === at}
            onPointerMove={() => setAt(index)}
            onClick={() => go(thing)}
            className={cn("flex cursor-default gap-3 rounded-xl p-1.5 max-md:items-center md:mb-1.5 md:flex-col", index === at && "bg-popover-accent")}
          >
            <span aria-hidden="true" className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg border border-border bg-background md:h-32 md:w-full">
              <Suspense>
                {drawn.some(({ href }) => href === thing.href) && (
                  <span inert className="absolute inset-0 block">
                    <Picture {...thing} />
                  </span>
                )}
              </Suspense>
            </span>
            <span className="flex min-w-0 flex-col gap-0.5 md:px-1 md:pb-1">
              <span className="font-strong">{thing.name}</span>
              <span className="text-muted-foreground">{thing.when}</span>
            </span>
          </li>
        ))}
        {found.slice(options.length).map((thing, place) => {
          const index = place + options.length
          const Icon = navIcons[thing.href] ?? GridViewIcon
          return (
            <li
              key={thing.href}
              id={`${id}-${index}`}
              role="option"
              aria-selected={index === at}
              onPointerMove={() => setAt(index)}
              onClick={() => go(thing)}
              className={cn("flex h-11 cursor-default items-center gap-2 rounded-md px-2.5 md:h-9", options.length > 0 && "md:col-span-3", index === at && "bg-popover-accent")}
            >
              <Icon className={cn("size-4 shrink-0", index === at ? "text-foreground" : "text-quiet-foreground")} />
              <span className="flex-1 truncate font-strong">{thing.name}</span>
              <span className="shrink-0 text-muted-foreground">{thing.place}</span>
            </li>
          )
        })}
      </ul>
      {query.trim() && found.length === 0 && <p className="border-t border-border px-4 py-4 text-muted-foreground">No match</p>}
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

export { SearchPanel, useSearchKey }
