"use client"

import * as React from "react"
import { cn } from "cn"

import { CloseIcon, SearchIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"

// Shelf Search: a search field for a shop or a school that opens onto its
// shelves, each with a picture and how much is on it, so someone who does not
// know the word can still find the place. Typing quiets the shelves that do
// not fit. Command is for actions and pages; this is for things.
// The arrow keys walk the shelves that fit and Enter picks one.

type Shelf = { id: string; name: string; picture: string; count?: number }

const shelfSearchLabels = { search: "Search the school", close: "Close", none: "Nothing called “{text}”" }

function ShelfSearch({
  shelves,
  onPick,
  onSearch,
  labels: given,
  className,
  ...props
}: Omit<React.ComponentProps<"search">, "children"> & {
  shelves: Shelf[]
  onPick: (shelf: Shelf) => void
  // Enter with no shelf chosen: search for the words themselves.
  onSearch?: (text: string) => void
  labels?: Partial<typeof shelfSearchLabels>
}) {
  const labels = { ...shelfSearchLabels, ...given }
  const id = React.useId()
  const [open, setOpen] = React.useState(false)
  const [text, setText] = React.useState("")
  const field = React.useRef<HTMLInputElement>(null)
  const list = React.useRef<HTMLDivElement>(null)
  const fits = (shelf: Shelf) => shelf.name.toLowerCase().includes(text.trim().toLowerCase())
  const none = !shelves.some(fits)
  const close = () => {
    setOpen(false)
    setText("")
  }
  const walk = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      field.current?.focus()
      return close()
    }
    const by = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key]
    const inField = event.target === field.current
    if (!by || (inField && event.key !== "ArrowDown")) return
    event.preventDefault()
    const stops = [...(list.current?.querySelectorAll<HTMLElement>("button:not([disabled])") ?? [])]
    const at = stops.indexOf(document.activeElement as HTMLElement)
    if (at + by < 0) field.current?.focus()
    else stops[Math.min(stops.length - 1, at + by)]?.focus()
  }
  return (
    <search
      data-slot="shelf-search"
      onKeyDown={walk}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && event.relatedTarget && setOpen(false)}
      className={cn("block w-full overflow-hidden rounded-2xl bg-card ring-1 ring-(--raised-edge)", className)}
      {...props}
    >
      <form
        onSubmit={(event) => {
          event.preventDefault()
          if (text.trim()) onSearch?.(text.trim())
        }}
        className="flex h-12 items-center gap-3 pr-2 pl-4"
      >
        <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
        <input
          ref={field}
          type="text"
          enterKeyHint="search"
          aria-label={labels.search}
          placeholder={labels.search}
          aria-expanded={open}
          role="combobox"
          aria-controls={id}
          value={text}
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            setText(event.target.value)
            setOpen(true)
          }}
          className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground md:text-body"
        />
        {open && (
          <Button type="button" size="icon" variant="ghost" aria-label={labels.close} onClick={close}>
            <CloseIcon />
          </Button>
        )}
      </form>
      <div inert={!open} className={cn("grid transition-[grid-template-rows] duration-move ease-drum motion-reduce:transition-none", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="min-h-0 overflow-hidden">
          <div ref={list} id={id} className="grid grid-cols-2 gap-1 border-t p-2 sm:grid-cols-4">
            {shelves.map((shelf) => (
              <button
                key={shelf.id}
                type="button"
                disabled={!fits(shelf)}
                onClick={() => {
                  onPick(shelf)
                  close()
                }}
                className="flex items-center gap-3 rounded-lg p-1.5 text-left text-sm outline-none transition-opacity duration-quick hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-25 sm:flex-col sm:items-stretch sm:gap-2"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={shelf.picture} alt="" loading="lazy" className="size-11 shrink-0 rounded-md object-cover sm:h-16 sm:w-full" />
                <span className="min-w-0">
                  <span className="block truncate">{shelf.name}</span>
                  {shelf.count !== undefined && <span className="block text-muted-foreground tabular-nums">{shelf.count}</span>}
                </span>
              </button>
            ))}
          </div>
          {none && (
            <p role="status" className="pb-4 text-center text-sm text-muted-foreground">
              {labels.none.replace("{text}", text)}
            </p>
          )}
        </div>
      </div>
    </search>
  )
}

export { ShelfSearch, shelfSearchLabels }
export type { Shelf }
