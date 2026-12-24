"use client"

import Link from "next/link"
import { useState, useSyncExternalStore, type ReactNode } from "react"
import { cn } from "cn"

import { BlockMiniature } from "@/app/blocks/overview"
import { combinationPictures } from "@/app/library/demos/combinations"
import { PieceMini } from "@/app/library/miniatures"
import { ChevronDownIcon, ChevronsUpDownIcon, ChevronUpIcon, GridViewIcon, ListViewIcon } from "@/components/icons"

import { Steps, type Neighbour } from "./detail"
import { focus, iconButton } from "./example"
import { Fit } from "./fit"
import { navIcons } from "./nav-icons"
import { Tool, Tools } from "./tools"

// A card: a thin edge around its picture and its name.
const card = "relative rounded-xl p-1 pb-0 inset-ring inset-ring-border"

// Its picture is the piece or the screen it is about, what it is given, or
// its own icon. An empty state sits in the middle of its screen, so it shows
// the whole of it.
type Card = { href: string; name: string; kind: string; slug: string; state?: string; picture?: ReactNode }

function Picture({ href, kind, slug, state, picture }: Card) {
  const Icon = navIcons[href]
  if (kind === "block") return <BlockMiniature cover={slug !== "empty-states"} fit={slug === "empty-states"} slug={slug} state={state} />
  const Combination = kind === "combination" ? combinationPictures[slug] : undefined
  if (Combination) return <Fit><Combination /></Fit>
  if (kind === "piece" || picture) return <Fit>{picture ?? <PieceMini slug={slug} />}</Fit>
  return <div className="flex size-full items-center justify-center">{Icon && <Icon className="size-6" />}</div>
}

// A tile: an icon over a name, on one plain surface. The thing itself takes the whole tile while it is pointed at, and only then.
function Tile({ each }: { each: Card }) {
  const { href, name } = each
  const [awake, setAwake] = useState(false)
  const Icon = navIcons[href]
  return (
    <li data-awake={awake || undefined} className="group/tile relative h-44 overflow-hidden rounded-xl bg-muted" onPointerEnter={(event) => event.pointerType === "mouse" && setAwake(true)} onPointerLeave={() => setAwake(false)}>
      {Icon && <Icon className="absolute top-4 left-4 size-5 text-muted-foreground transition-opacity duration-quick ease-even group-data-awake/tile:opacity-0" />}
      {awake && (
        <div inert className="absolute inset-0 animate-in duration-quick fade-in-0">
          <Picture {...each} />
        </div>
      )}
      <p className="absolute inset-x-4 bottom-4 truncate site-sm font-strong transition-opacity duration-quick ease-even group-data-awake/tile:opacity-0">{name}</p>
      <Link href={href} aria-label={name} className={cn("absolute inset-0 rounded-[inherit] -outline-offset-2", focus)} />
    </li>
  )
}

// The same thing as a row: its icon and its name.
function Line({ href, name }: Card) {
  const Icon = navIcons[href]
  return (
    <li>
      <Link href={href} className={cn("group/line -mx-2 flex h-11 items-center gap-2 rounded-md px-2 site-sm font-strong transition-colors duration-quick ease-even hover:bg-muted lg:h-9", focus)}>
        {Icon && <Icon className="size-4 shrink-0 text-muted-foreground transition-colors duration-quick ease-even group-hover/line:text-foreground" />}
        <span className="truncate">{name}</span>
      </Link>
    </li>
  )
}

const columns = "grid gap-x-3 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"

// A group's things, as tiles or as rows, in the same columns.
function Things({ cards, view = "grid", className }: { cards: Card[]; view?: View; className?: string }) {
  if (view === "list")
    return (
      <ul className={cn(columns, "gap-y-0.5", className)}>
        {cards.map((each) => (
          <Line key={each.href} {...each} />
        ))}
      </ul>
    )
  return (
    <ul className={cn(columns, "grid-cols-2 gap-y-3", className)}>
      {cards.map((each) => (
        <Tile key={each.href} each={each} />
      ))}
    </ul>
  )
}

// Tiles or rows, kept for the next visit.
type View = "grid" | "list"
const kept = "catalogue-view"
const watchers = new Set<() => void>()
let now: View | undefined
function readView(): View {
  if (now) return now
  try {
    now = localStorage.getItem(kept) === "list" ? "list" : "grid"
  } catch {
    now = "grid"
  }
  return now
}
function useView() {
  const view = useSyncExternalStore((run) => (watchers.add(run), () => void watchers.delete(run)), readView, (): View => "grid")
  const setView = (next: View) => {
    now = next
    try {
      localStorage.setItem(kept, next)
    } catch {}
    watchers.forEach((run) => run())
  }
  return [view, setView] as const
}

function ViewTools({ view, onView }: { view: View; onView: (view: View) => void }) {
  return (
    <>
      <Tool label="Grid" pressed={view === "grid"} onClick={() => onView("grid")}>
        <GridViewIcon />
      </Tool>
      <Tool label="List" pressed={view === "list"} onClick={() => onView("list")}>
        <ListViewIcon />
      </Tool>
    </>
  )
}

// A page of groups, each of them open or folded. The first heading stands
// level with the list's first row. A phone's bar has no room for the page's
// name, so there it stands at the head, unless the page is the Catalogue.
function Overview({ title, groups, previous, next }: { title: string; groups: { name: string; href: string; cards: Card[] }[]; previous?: Neighbour; next?: Neighbour }) {
  const [view, setView] = useView()
  const [shut, setShut] = useState<string[]>([])
  const none = shut.length === groups.length
  return (
    <div className="relative mx-auto -mt-11 max-w-376 2xl:-mt-15">
      <h1 className={title === "Catalogue" ? "sr-only" : "mb-6 site-md font-strong lg:sr-only"}>{title}</h1>
      <Tools>
        <Tool label={none ? "Open all" : "Close all"} onClick={() => setShut(none ? [] : groups.map(({ name }) => name))}>
          <ChevronsUpDownIcon />
        </Tool>
        <ViewTools view={view} onView={setView} />
      </Tools>
      {groups.map(({ name, href, cards }) => {
        const id = name.toLowerCase()
        const open = !shut.includes(name)
        return (
          <section key={name} aria-labelledby={id} className={cn("last-of-type:pb-0", open ? "pb-16" : "pb-4")}>
            <div className="flex h-6 items-center gap-1">
              <h2 id={id} className="scroll-mt-24 site-md font-strong">
                <Link href={href} className={cn("rounded-sm", focus)}>
                  {name}
                </Link>
              </h2>
              <button type="button" aria-expanded={open} aria-label={`${name}, contents`} onClick={() => setShut(open ? [...shut, name] : shut.filter((each) => each !== name))} className={cn(iconButton, "[&_svg]:size-3")}>
                {open ? <ChevronUpIcon /> : <ChevronDownIcon />}
              </button>
              {!open && <span className="site-sm text-muted-foreground tabular-nums">{cards.length}</span>}
            </div>
            {open && <Things cards={cards} view={view} className="mt-4" />}
          </section>
        )
      })}
      <Steps previous={previous} next={next} className="mt-16" />
    </div>
  )
}

// A page of one group: its tiles, level with the list's first row, and what
// comes under them.
function GroupPage({ title, cards, previous, next, children }: { title: string; cards: Card[]; previous?: Neighbour; next?: Neighbour; children?: ReactNode }) {
  const [view, setView] = useView()
  return (
    <div className="relative mx-auto -mt-11 max-w-376 lg:-mt-12 2xl:-mt-16">
      <h1 className="mb-4 site-md font-strong lg:sr-only">{title}</h1>
      <Tools>
        <ViewTools view={view} onView={setView} />
      </Tools>
      <Things cards={cards} view={view} />
      {children}
      <Steps previous={previous} next={next} className="mt-16" />
    </div>
  )
}

export { card, GroupPage, Overview, Picture, Things }
export type { Card }
