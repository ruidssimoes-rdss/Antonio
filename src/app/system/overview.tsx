"use client"

import Link from "next/link"
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react"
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
// its own icon.
type Card = { href: string; name: string; kind: string; slug: string; state?: string; picture?: ReactNode }

// The pieces that frame a whole screen, and the ones that are a picture themselves.
const frames = new Set([
  "app-shell", "course-frame", "sidebar", "split-layout",
  "bay-window", "book-shelf", "coast-walk", "curved-wall", "drawn-squares", "dropped-prints", "falling-pictures", "feature-shows", "five-suns", "folder-stack", "hand-fan", "hanging-cloth", "lamp-table", "letter-name", "paper-swallow", "picture-ball", "picture-row", "radio-dial", "sand-words", "share-drip", "sky-hero", "soaked-quotes", "sticker-foot", "work-pile", "setup-view", "picture-questions", "opening-bar", "price-builder", "job-tree", "spending-limit", "call-card", "site-fill", "page-lines", "drop-note", "activity-strip", "quick-question",
])

// The pieces that never stop once they play. A tile holds them still.
const still = new Set(["attachment", "code-block", "glass-mark", "halftone-field", "input-otp", "marker", "narrator", "orb", "prompt-box", "pulse", "skeleton", "spinner"])

function Picture({ href, kind, slug, state, picture }: Card) {
  const Icon = navIcons[href]
  if (kind === "block") return <BlockMiniature slug={slug} state={state} />
  const Combination = kind === "combination" ? combinationPictures[slug] : undefined
  if (Combination) return <Fit><Combination /></Fit>
  if (kind === "piece" || picture) return <Fit wide={frames.has(slug)}>{picture ?? <PieceMini awake={!still.has(slug)} slug={slug} />}</Fit>
  return <div className="flex size-full items-center justify-center">{Icon && <Icon className="size-6" />}</div>
}

// True from when it first comes near the window, so a long page draws its
// pictures as they are reached.
function useNear() {
  const ref = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver((entries) => entries.some(({ isIntersecting }) => isIntersecting) && (setNear(true), observer.disconnect()), { rootMargin: "800px 0px" })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return [ref, near] as const
}

// A tile: the thing on a page of its own, and its name under it.
// Pointed at, the page steps back and View comes forward.
function Tile({ each }: { each: Card }) {
  const { href, name } = each
  const [ref, near] = useNear()
  return (
    <li className="group/tile relative">
      <div ref={ref} aria-hidden="true" inert className="relative aspect-264/317 rounded-md bg-foreground/6 transition-opacity duration-quick ease-even group-hover/tile:opacity-60">
        <div className={cn("absolute inset-x-[14%] inset-y-[11.7%] overflow-hidden rounded-md border border-foreground/6 bg-background", still.has(each.slug) && "[&_*]:[animation-play-state:paused]")}>{near && <Picture {...each} />}</div>
      </div>
      <p className="mt-2.5 flex justify-between gap-2 site-sm">
        <span className="truncate font-strong">{name}</span>
        <span aria-hidden="true" className="shrink-0 text-foreground/33 transition-colors duration-quick ease-even group-hover/tile:text-foreground group-has-focus-visible/tile:text-foreground max-sm:hidden">
          View ↗
        </span>
      </p>
      <Link href={href} aria-label={name} className={cn("absolute inset-0 rounded-md", focus)} />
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

// By the room the page has, not the window: the list beside it takes some.
const columns = "grid gap-x-4 @min-[640px]:gap-x-8 @min-[560px]:grid-cols-3 @min-[900px]:grid-cols-4 @min-[1360px]:grid-cols-5 @min-[1700px]:grid-cols-6 @min-[2040px]:grid-cols-7"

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
    <ul className={cn(columns, "grid-cols-2 gap-y-6", className)}>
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

// Every overview stands in the same place: 46 in from the list, 36 under the bar.
const page = "@container relative mx-auto -mt-11 max-w-529 lg:-mt-7.75 lg:px-3.5 2xl:-mt-11.75"

// A page of groups, each of them open or folded. A phone's bar has no room for
// the page's name, so there it stands at the head, unless the page is the
// Catalogue.
function Overview({ title, groups, previous, next }: { title: string; groups: { name: string; href: string; cards: Card[] }[]; previous?: Neighbour; next?: Neighbour }) {
  const [view, setView] = useView()
  const [shut, setShut] = useState<string[]>([])
  const none = shut.length === groups.length
  return (
    <div className={page}>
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

// A page of one group: its tiles, and what comes under them.
function GroupPage({ title, cards, previous, next, children }: { title: string; cards: Card[]; previous?: Neighbour; next?: Neighbour; children?: ReactNode }) {
  const [view, setView] = useView()
  return (
    <div className={page}>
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
