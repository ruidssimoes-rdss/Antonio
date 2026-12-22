"use client"

import { useEffect, useState, type CSSProperties, type ReactNode } from "react"
import { cn } from "cn"

import { PageTransition } from "@/app/page-transition"
import { Drawer, DrawerContent, DrawerTitle } from "@/components/ui/drawer"

import { PageHead } from "./page-head"
import { Code, Panel, PanelPages, Values, type Fact, type Page } from "./panel"

// A board: a foundation as cards that fill the canvas to its foot. The one
// picked is ringed in the accent, and the panel shows its values and the code that uses it.
// With no room for the panel beside it nothing is picked: a tap opens the
// same values in a drawer, and a swipe puts them away.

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

// Under 1100px the panel has no room beside the board (the wide variant).
const narrow = () => !window.matchMedia("(width >= 68.75rem)").matches

// A see-through colour in the room a swatch has: its hex, a slash and how
// much of it there is.
function short(value: string) {
  const parts = /^\w+\((\d+) (\d+) (\d+) \/ ([\d.]+)%\)$/.exec(value)
  if (!parts) return value
  const hex = parts.slice(1, 4).map((part) => Number(part).toString(16).padStart(2, "0"))
  return `#${hex.every(([a, b]) => a === b) ? hex.map(([a]) => a).join("") : hex.join("")}/${parts[4]}`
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
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!hashes) return
    const read = () => {
      const key = hashes[window.location.hash.slice(1)]
      if (!key) return
      setPicked(key)
      setOpen(narrow())
    }
    read()
    window.addEventListener("hashchange", read)
    return () => window.removeEventListener("hashchange", read)
  }, [hashes])
  const pick = (key: string) => {
    setPicked(key)
    setOpen(narrow())
    if (hashes) window.history.replaceState(window.history.state, "", `#${key}`)
  }
  const tile = tiles.find(({ key }) => key === picked) ?? tiles[0]
  return (
    <>
      <PageHead name={name} named />
      <section aria-label={name} className="-m-1 min-w-0 wide:col-span-4 wide:min-h-0">
        <PageTransition key={name}>
          <div
            data-page-content
            className={cn(
              "grid gap-2.5 p-1 wide:h-full",
              small ? "site-scroll auto-rows-max grid-cols-4 content-start sm:grid-cols-6 md:grid-cols-8" : "auto-rows-[minmax(--spacing(30),auto)] grid-cols-2 md:grid-cols-4 wide:auto-rows-fr"
            )}
          >
            {tiles.map(({ key, name: label, note, w = 1, h = 1, body, swatch, facts }) => {
              const on = key === tile.key
              // A colour alone shows both of its values, Day beside Night.
              const split = swatch && !body
              return (
                <div
                  key={key}
                  style={swatch && !split ? ({ background: swatch.paint, "--ink-day": swatch.day, "--ink-night": swatch.night } as CSSProperties) : undefined}
                  className={cn(
                    "group relative min-h-0 min-w-0 overflow-hidden site-card transition-shadow duration-quick ease-even hover:shadow-(--site-shadow-up)",
                    spans[w],
                    h === 2 && "row-span-2",
                    small && "h-0 pb-[100%]", !small && swatch && !body && "min-h-36",
                    swatch && !split && "text-(--ink-day) dark:text-(--ink-night)"
                  )}
                >
                  {split && (
                    <span className="flex size-full flex-col">
                      <span aria-hidden="true" className="flex min-h-0 flex-1 border-b border-border">
                        {(["light", "dark"] as const).map((mode) => (
                          <span key={mode} className={cn(mode, "flex-1")} style={{ background: swatch.paint }} />
                        ))}
                      </span>
                      <span className="grid shrink-0 grid-cols-2 gap-x-2 px-4 pt-2.5 pb-3 text-xs">
                        <span className="col-span-2 truncate">{label}</span>
                        {facts?.slice(0, 2).map((fact) => (
                          <span key={fact.name} className="truncate font-mono text-faint">
                            {short(fact.value)}
                          </span>
                        ))}
                      </span>
                    </span>
                  )}
                  {body && <div className={cn("flex min-w-0 items-center justify-center", small ? "absolute inset-0" : "size-full px-4 pt-4 pb-9")}>{body}</div>}
                  {!small && !split && (
                    <span className={cn("pointer-events-none absolute inset-x-4 bottom-3 flex justify-between gap-3 text-xs", !swatch && !on && "text-faint", !swatch && on && "text-faint wide:text-foreground")}>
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
                      "absolute inset-0 rounded-[inherit] outline-none focus-visible:outline-(length:--size-focus) focus-visible:-outline-offset-(--size-focus) focus-visible:outline-ring focus-visible:outline-solid",
                      on && "wide:ring-2 wide:ring-cobalt wide:ring-inset"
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
        className="hidden wide:flex"
        pages={pagesOf(tile)}
      />
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerContent>
          <DrawerTitle className="px-5 pt-3">{tile.name}</DrawerTitle>
          <PanelPages start="values" pages={pagesOf(tile)} />
        </DrawerContent>
      </Drawer>
    </>
  )
}

export { Board }
export type { BoardTile }
