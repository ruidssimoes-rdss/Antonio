"use client"

import { lazy, Suspense, useMemo, useState } from "react"
import { cn } from "cn"

import { focus } from "@/app/system/example"
import { row } from "@/app/system/frame"
import type { Place, Thing } from "@/app/system/places"
import type { CatalogueRow } from "@/catalogue"
import { alike } from "@/catalogue/alike"
import { combinations } from "@/catalogue/combinations"
import { ChevronDownIcon, ChevronUpIcon, SearchIcon, TrashIcon } from "@/components/icons"
import { resolve } from "../../../packages/cli/bin/resolve.mjs"

import type { Saved } from "./model"
import { specs } from "./pieces"

// Finding a piece from inside Tinker: a line to describe it in, and the
// Catalogue as a list whose rows land on the page.

const Picture = lazy(() => import("@/app/system/overview").then((module) => ({ default: module.Picture })))

type Option = { thing: Thing; when?: string }
type Found = { options: Option[]; rest: Thing[] }
const keyOf = ({ kind, slug }: Thing) => `${kind}/${slug}`

// What an ask could mean, by the resolver Search uses, and every name that
// starts with what was typed.
function useFound(query: string, things: Thing[], rows: CatalogueRow[]): Found {
  const catalogue = useMemo(() => ({ items: rows, combinations, alike }), [rows])
  return useMemo(() => {
    const typed = query.trim().toLowerCase()
    if (!typed) return { options: [], rest: [] }
    const answer = typed.length >= 3 ? resolve(catalogue, typed) : null
    const options = (answer?.options ?? []).flatMap(({ kind, slug, when }) => {
      const thing = things.find((each) => each.kind === kind && each.slug === slug)
      return thing ? [{ thing, when }] : []
    })
    const named = things.filter(({ name }) => name.toLowerCase().split(" ").some((word) => word.startsWith(typed)) || name.toLowerCase().startsWith(typed))
    return { options, rest: named.filter((thing) => !options.some((option) => option.thing === thing)) }
  }, [query, things, catalogue])
}

function Ask({ value, onValue, onEnter, label, className, autoFocus }: { value: string; onValue: (value: string) => void; onEnter: () => void; label: string; className?: string; autoFocus?: boolean }) {
  return (
    <div className={cn("relative", className)}>
      <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-quiet-foreground" />
      <input
        type="text"
        aria-label={label}
        placeholder={label}
        autoComplete="off"
        spellCheck={false}
        autoFocus={autoFocus}
        value={value}
        onChange={(event) => onValue(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") onEnter()
          if (event.key === "Escape") onValue("")
        }}
        className={cn("h-11 w-full rounded-lg bg-background pr-3 pl-9 site-md text-foreground inset-ring inset-ring-control-edge placeholder:text-muted-foreground lg:h-9 lg:site-sm", focus)}
      />
    </div>
  )
}

// A piece as a picture to click, with when to use it.
function Choice({ thing, when, onPick }: Option & { onPick: (use: string) => void }) {
  return (
    <button type="button" onClick={() => onPick(keyOf(thing))} className={cn("group/choice flex w-full min-w-0 flex-col gap-2 rounded-xl p-1.5 text-left transition-colors duration-quick ease-even hover:bg-muted", focus)}>
      <span aria-hidden="true" className="relative block h-32 w-full overflow-hidden rounded-lg border border-border bg-background">
        <Suspense>
          <span inert className="absolute inset-0 block">
            <Picture {...thing} />
          </span>
        </Suspense>
      </span>
      <span className="flex flex-col gap-0.5 px-1 pb-1 site-sm">
        <span className="font-strong">{thing.name}</span>
        {when && <span className="text-muted-foreground">{when}</span>}
      </span>
    </button>
  )
}

function Line({ thing, onPick, onPeek }: { thing: Thing; onPick: (use: string) => void; onPeek: (peek: Peek | null) => void }) {
  return (
    <li>
      <button
        type="button"
        onClick={() => onPick(keyOf(thing))}
        onPointerEnter={(event) => event.pointerType === "mouse" && onPeek({ thing, top: event.currentTarget.getBoundingClientRect().top })}
        onPointerLeave={() => onPeek(null)}
        className={row}
      >
        <span className="truncate">{thing.name}</span>
      </button>
    </li>
  )
}

type Peek = { thing: Thing; top: number }

function Fold({ name, open, onFold }: { name: string; open: boolean; onFold: () => void }) {
  const Chevron = open ? ChevronUpIcon : ChevronDownIcon
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-label={name}
      onClick={onFold}
      className={cn("absolute top-0 right-0 flex h-full w-11 items-center justify-end rounded-md text-quiet-foreground transition-colors duration-quick ease-even hover:text-foreground lg:w-7", focus)}
    >
      <Chevron className="size-3" />
    </button>
  )
}

function Group({ name, open, onOpen, children }: { name: string; open: boolean; onOpen: () => void; children: React.ReactNode }) {
  return (
    <li>
      <div className="relative">
        <button type="button" tabIndex={-1} onClick={onOpen} className={cn(row, "pr-11 lg:pr-8")}>
          <span className="truncate">{name}</span>
        </button>
        <Fold name={`${name}, contents`} open={open} onFold={onOpen} />
      </div>
      {open && <ul className="mb-2 pl-4">{children}</ul>}
    </li>
  )
}

// The list down the left: what was saved, the pieces with settings, then the
// rest of the Catalogue by its groups. Pointing at a row shows its picture.
function Shelf({ groups, rows, saved, onPick, onSaved, onForget }: { groups: Place[]; rows: CatalogueRow[]; saved: Saved[]; onPick: (use: string) => void; onSaved: (saved: Saved) => void; onForget: (saved: Saved) => void }) {
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState<string | null>("With settings")
  const [peek, setPeek] = useState<Peek | null>(null)
  const things = useMemo(() => groups.flatMap((group) => group.things), [groups])
  const { options, rest } = useFound(query, things, rows)
  const ready = useMemo(() => specs.flatMap(({ use }) => things.find((thing) => keyOf(thing) === use) ?? []).toSorted((a, b) => a.name.localeCompare(b.name)), [things])
  const fold = (name: string) => setOpen(open === name ? null : name)
  const pick = (use: string) => {
    setPeek(null)
    onPick(use)
  }
  return (
    <>
      <div className="px-4 pt-4 pb-3 lg:pr-(--size-site-side-end) lg:pl-(--size-site-side-start)">
        <Ask label="Describe it" value={query} onValue={setQuery} onEnter={() => (options[0] ?? rest[0]) && pick(keyOf(options[0]?.thing ?? rest[0]))} />
      </div>
      <div className="site-side min-h-0 flex-1 px-4 pb-12 lg:pr-(--size-site-side-end) lg:pl-(--size-site-side-start)">
        {query.trim() ? (
          <div className="flex flex-col gap-1">
            {options.map((option) => (
              <Choice key={option.thing.href} {...option} onPick={pick} />
            ))}
            <ul>
              {rest.map((thing) => (
                <Line key={thing.href} thing={thing} onPick={pick} onPeek={setPeek} />
              ))}
            </ul>
            {!options.length && !rest.length && <p className="px-2 py-1.5 site-sm text-muted-foreground">Nothing like that in António.</p>}
          </div>
        ) : (
          <ul>
            {saved.length > 0 && (
              <Group name="Saved" open={open === "Saved"} onOpen={() => fold("Saved")}>
                {saved.map((each) => (
                  <li key={each.name} className="relative">
                    <button type="button" onClick={() => onSaved(each)} className={cn(row, "pr-11 lg:pr-8")}>
                      <span className="truncate">{each.name}</span>
                    </button>
                    <button type="button" aria-label={`Delete ${each.name}`} onClick={() => onForget(each)} className={cn("absolute top-0 right-0 flex h-full w-11 items-center justify-center rounded-md text-quiet-foreground hover:text-foreground lg:w-7", focus)}>
                      <TrashIcon className="size-3.5" />
                    </button>
                  </li>
                ))}
              </Group>
            )}
            {[{ name: "With settings", things: ready }, ...groups].map(({ name, things }) => (
              <Group key={name} name={name} open={open === name} onOpen={() => fold(name)}>
                {things.map((thing) => (
                  <Line key={thing.href} thing={thing} onPick={pick} onPeek={setPeek} />
                ))}
              </Group>
            ))}
          </ul>
        )}
      </div>
      {peek && (
        <div aria-hidden="true" inert style={{ top: `clamp(72px, ${peek.top - 56}px, calc(100dvh - 176px))` }} className="fixed left-(--size-site-side) z-50 ml-2 h-40 w-64 overflow-hidden rounded-xl bg-popover shadow-paper duration-quick animate-in fade-in-0 max-lg:hidden">
          <Suspense>
            <Picture key={peek.thing.href} {...peek.thing} />
          </Suspense>
        </div>
      )}
    </>
  )
}

export { Ask, Choice, Shelf, useFound, keyOf }
