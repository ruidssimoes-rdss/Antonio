"use client"

import { useEffect, useState, type CSSProperties, type ReactNode } from "react"
import { cn } from "cn"

import { PageTransition } from "@/app/page-transition"

import { Code, Panel, Values, type Fact, type Page } from "./panel"

// A board: a foundation as tiles that fill the canvas to its foot. The one
// picked fills in, and the panel shows its values and the code that uses it.

type BoardTile = {
  key: string
  name: string
  note?: string
  // Tiles wide and rows tall.
  w?: 1 | 2 | 4
  h?: 1 | 2
  body?: ReactNode
  // A swatch: its paint, and the words' colour on it in Day and in Night.
  swatch?: { paint: string; day: string; night: string }
  facts?: Fact[]
  code?: string
  // What the panel shows instead of its values and code.
  pages?: Page[]
}

function pagesOf({ name, facts = [], code, pages }: BoardTile): Page[] {
  if (pages) return pages
  return [
    ...(code ? [{ value: "snippet", label: "Code", copy: code, body: <Code>{code}</Code> }] : []),
    { value: "values", label: "Values", copy: facts.map((fact) => `${fact.name}: ${fact.value}`).join("\n"), body: <Values facts={[{ name: "Name", value: name }, ...facts]} /> },
  ]
}

const spans = { 1: "", 2: "col-span-2", 4: "col-span-2 md:col-span-4" }

function Board({
  name,
  tiles,
  small = false,
  hashes,
}: {
  name: string
  tiles: BoardTile[]
  small?: boolean
  // The address names the tile picked: every hash that opens one, and which.
  hashes?: Record<string, string>
}) {
  const [picked, setPicked] = useState(tiles[0].key)
  useEffect(() => {
    if (!hashes) return
    const read = () => {
      const key = hashes[window.location.hash.slice(1)]
      if (key) setPicked(key)
    }
    read()
    window.addEventListener("hashchange", read)
    return () => window.removeEventListener("hashchange", read)
  }, [hashes])
  const pick = (key: string) => {
    setPicked(key)
    if (hashes) window.history.replaceState(window.history.state, "", `#${key}`)
  }
  const tile = tiles.find(({ key }) => key === picked) ?? tiles[0]
  return (
    <>
      <section aria-label={name} className="min-w-0 wide:col-span-4 wide:min-h-0">
        <h1 className="sr-only">{name}</h1>
        <PageTransition key={name}>
          <div
            data-page-content
            className={cn(
              "grid gap-2.5 wide:h-full",
              small ? "site-scroll auto-rows-max grid-cols-4 content-start sm:grid-cols-6 md:grid-cols-8" : "auto-rows-[minmax(--spacing(40),1fr)] grid-cols-2 md:grid-cols-4 wide:auto-rows-fr"
            )}
          >
            {tiles.map(({ key, name: label, note, w = 1, h = 1, body, swatch }) => {
              const on = key === tile.key
              return (
                <div
                  key={key}
                  style={swatch && ({ background: swatch.paint, "--ink-day": swatch.day, "--ink-night": swatch.night } as CSSProperties)}
                  className={cn(
                    "relative min-h-0 min-w-0 overflow-hidden rounded-md transition-colors duration-quick ease-even",
                    spans[w],
                    h === 2 && "row-span-2",
                    small && "h-0 pb-[100%]",
                    swatch ? "text-(--ink-day) ring-1 ring-border ring-inset dark:text-(--ink-night)" : on ? "bg-tile-on" : "bg-tile"
                  )}
                >
                  {body && <div className={cn("flex min-w-0 items-center justify-center", small ? "absolute inset-0" : "size-full px-4 pt-4 pb-9")}>{body}</div>}
                  {!small && (
                    <span className="pointer-events-none absolute inset-x-4 bottom-3 flex justify-between gap-3 text-xs">
                      <span className={note ? "truncate" : "text-pretty"}>{label}</span>
                      {note && <span className={cn("shrink-0 tabular-nums", !swatch && "text-faint")}>{note}</span>}
                    </span>
                  )}
                  <button
                    type="button"
                    aria-pressed={on}
                    aria-label={label}
                    title={small ? label : undefined}
                    onClick={() => pick(key)}
                    className={cn(
                      "absolute inset-0 rounded-md outline-none focus-visible:outline-(length:--size-focus) focus-visible:-outline-offset-(--size-focus) focus-visible:outline-ring focus-visible:outline-solid",
                      swatch && on && "ring-2 ring-current ring-inset"
                    )}
                  />
                </div>
              )
            })}
          </div>
        </PageTransition>
      </section>
      <Panel
        label={`${tile.name}, values`}
        start="values"
        className="sticky bottom-2.5 z-10 max-h-[36dvh] shadow-paper wide:static wide:max-h-none wide:shadow-none"
        pages={pagesOf(tile)}
      />
    </>
  )
}

export { Board }
export type { BoardTile }
