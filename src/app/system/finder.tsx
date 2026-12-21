"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { useEffect, useRef, type ReactNode, type RefObject } from "react"
import { cn } from "cn"

import { ArrowRightIcon } from "@/components/icons"

import type { Place, Thing } from "./places"

// The miniatures and screens are the heaviest thing on the site, and nobody
// needs them until the Finder opens. They load once the page is quiet, so the
// first opening already has something to play.
const load = () => import("./preview")
const Preview = dynamic(() => load().then((module) => module.Preview), { ssr: false })

type Found = Thing & { place: string }

// The drawings the server made, by address.
type Drawings = Record<string, ReactNode>

// The Finder's body, over the bar's own row (which is its search field):
// places, the things in one place, and the chosen thing playing beside them.
// With something typed the places step aside and every match shows with the
// place it lives in. On a phone: the list, and the places as a row that
// scrolls sideways, right above the field and the thumb.
function FinderBody({
  id,
  places,
  drawings,
  place,
  onPlace,
  things,
  searching,
  at,
  onAt,
  onOpen,
}: {
  id: string
  places: Place[]
  drawings: Drawings
  place: Place
  onPlace: (slug: string) => void
  things: Found[]
  searching: boolean
  at: number
  onAt: (index: number) => void
  onOpen: (thing: Thing) => void
}) {
  const list = useRef<HTMLDivElement>(null)
  const chosen: Found | undefined = things[at]
  useKeepInView(list, `[data-at="${at}"]`, [at, place.slug, searching])

  // A pointer passing over rows on its way to the stage does not change what
  // plays; one that rests on a row for a moment does.
  const rest = useRef<number>(undefined)
  useEffect(() => () => window.clearTimeout(rest.current), [])

  return (
    <div className="flex h-full min-h-0 flex-col md:flex-row md:gap-2 md:p-2 md:pb-0">
      <PlaceList places={places} place={place} onPlace={onPlace} hidden={searching} />

      <div
        ref={list}
        id={id}
        role="listbox"
        aria-label={searching ? "Matches" : place.name}
        onPointerLeave={() => window.clearTimeout(rest.current)}
        className={cn(
          "order-1 min-h-0 flex-1 overflow-y-auto overscroll-contain p-2 [scrollbar-width:none] md:flex-none md:px-0 md:py-1",
          searching ? "md:w-100" : "md:w-56"
        )}
      >
        {things.map((thing, index) => (
          <Link
            key={thing.href}
            id={`${id}-${index}`}
            href={thing.href}
            role="option"
            aria-selected={index === at}
            data-at={index}
            tabIndex={-1}
            onPointerMove={(event) => {
              if (event.pointerType === "touch" || index === at) return
              window.clearTimeout(rest.current)
              rest.current = window.setTimeout(() => onAt(index), 60)
            }}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey) return
              event.preventDefault()
              onOpen(thing)
            }}
            className={cn(
              "flex h-11 items-center justify-between gap-3 rounded-md px-3 text-sm outline-none max-md:text-touch md:h-8 md:px-2.5",
              index === at && "md:bg-selected"
            )}
          >
            <span className="truncate">{thing.name}</span>
            {searching && <span className="shrink-0 text-xs text-muted-foreground">{thing.place}</span>}
          </Link>
        ))}
        {things.length === 0 && <p className="px-2.5 py-2 text-sm text-muted-foreground">Nothing found</p>}
      </div>

      <div className="group/stage relative order-3 hidden min-w-0 flex-1 overflow-hidden system-stage md:block">
        {chosen && (
          <>
            <div key={chosen.href} inert className="size-full animate-in duration-quick fade-in-0 motion-reduce:animate-none">
              <Preview thing={chosen} art={drawings[chosen.href]} />
            </div>
            <button
              type="button"
              tabIndex={-1}
              aria-label={`Open ${chosen.name}`}
              onClick={() => onOpen(chosen)}
              className="absolute inset-0 flex items-end justify-end p-3 outline-none"
            >
              <span className="flex h-7 items-center gap-1.5 rounded-md bg-primary px-2.5 text-sm text-primary-foreground group-hover/stage:bg-primary-hover">
                Open
                <ArrowRightIcon className="size-3.5" />
              </span>
            </button>
          </>
        )}
      </div>
    </div>
  )
}

function PlaceList({ places, place, onPlace, hidden }: { places: Place[]; place: Place; onPlace: (slug: string) => void; hidden: boolean }) {
  const list = useRef<HTMLDivElement>(null)
  useKeepInView(list, `[data-place="${place.slug}"]`, [place.slug, hidden])
  return (
    <div
      ref={list}
      role="group"
      aria-label="Places"
      className={cn(
        "order-2 flex shrink-0 gap-1 overflow-auto overscroll-contain border-t border-border p-2 [scrollbar-width:none] md:order-0 md:w-40 md:flex-col md:gap-0 md:border-0 md:px-0 md:py-1",
        hidden && "hidden"
      )}
    >
      {places.map(({ slug, name, group }, index) => (
        <div key={slug} className="shrink-0">
          {group !== (places[index - 1]?.group ?? "") && (
            <div className="hidden h-8 items-end px-2.5 pb-1 text-xs text-muted-foreground md:flex">{group}</div>
          )}
          <button
            type="button"
            tabIndex={-1}
            data-place={slug}
            aria-pressed={slug === place.slug}
            onClick={() => onPlace(slug)}
            className={cn(
              "flex h-9 w-full items-center rounded-md px-3 text-sm whitespace-nowrap outline-none md:h-7 md:px-2.5",
              slug === place.slug ? "bg-muted" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {name}
          </button>
        </div>
      ))}
    </div>
  )
}

// Keeps the chosen row in sight, moving only its own list.
function useKeepInView(list: RefObject<HTMLElement | null>, row: string, on: unknown[]) {
  useEffect(() => {
    const box = list.current
    const target = box?.querySelector<HTMLElement>(row)
    if (!box || !target) return
    const a = box.getBoundingClientRect()
    const b = target.getBoundingClientRect()
    const past = (from: number, to: number) => Math.min(0, from - 8) || Math.max(0, to + 8)
    box.scrollBy({
      top: past(b.top - a.top, b.bottom - a.bottom),
      left: past(b.left - a.left, b.right - a.right),
      behavior: "instant",
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, on)
}

export { FinderBody, load as loadPreview }
export type { Drawings, Found }
