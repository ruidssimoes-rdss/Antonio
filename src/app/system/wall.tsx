"use client"

import Link from "next/link"
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react"
import { cn } from "cn"

import { BlockMiniature } from "@/app/blocks/overview"
import { PieceMini } from "@/app/library/miniatures"

import { useSystem } from "./context"
import { Fit } from "./fit"
import { PageHead } from "./page-head"
import { chip, Strip } from "./strips"
import { placeAll } from "./wall-grid"
import { leaveWall, wallSpot } from "./wall-place"

// The wall: every piece at its real size, on a card with its name at the
// foot. The rich pieces lead at two by two and the small ones sit between.

type WallItem = { href: string; name: string; kind: string; slug: string; group?: string }

// The pieces the wall opens with, picked to sit well side by side; the rest
// follow in turn from every group.
const first =
  "calendar chart stat-card data-table switch button course-outline message slider sidebar radio-group kbd command alert-dialog activity-calendar paged-reader avatar badge select tabs timeline flashcard checkbox rating menu notification-inbox meter stepper word-tiles input-otp time-picker prompt-box tree-view date-picker toolbar card split-layout toggle status-dot file-upload word-card question rolling-counter pulse app-shell carousel swatch-picker progress intro-card number-field breadcrumb reader accordion inspector screen-stage".split(
    " "
  )

function sorted(items: WallItem[]) {
  const rank = (slug: string) => {
    const at = first.indexOf(slug)
    return at < 0 ? first.length : at
  }
  return [...items].sort((a, b) => rank(a.slug) - rank(b.slug))
}

// A tile's piece runs only near the window.
function Near({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = box.current
    if (!el || near) return
    const observer = new IntersectionObserver((entries) => entries.some(({ isIntersecting }) => isIntersecting) && setNear(true), { rootMargin: "600px 0px" })
    observer.observe(el)
    return () => observer.disconnect()
  }, [near])
  return (
    <div ref={box} inert className="absolute inset-x-0 top-0 bottom-9">
      {near && children}
    </div>
  )
}

// Goes back to the spot the wall was left at, and remembers it on leaving.
function useSpot() {
  useLayoutEffect(() => {
    const spot = wallSpot()
    if (spot !== null) window.scrollTo({ top: spot, behavior: "instant" })
    let at = window.scrollY
    const onScroll = () => {
      at = window.scrollY
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      leaveWall(at)
    }
  }, [])
}

function Tiles({ items }: { items: WallItem[] }) {
  const placed = useMemo(() => placeAll(items), [items])
  return (
    <div className="@container">
      <ul className="site-tiles">
        {items.map(({ href, name, kind, slug }, index) => (
          <li
            key={href}
            style={placed[index] as CSSProperties}
            className="group relative overflow-hidden site-card transition-shadow duration-quick ease-even hover:shadow-(--site-shadow-up) has-[a:focus-visible]:shadow-(--site-shadow-up)"
          >
            <Near>{kind === "piece" ? <Fit><PieceMini slug={slug} /></Fit> : <BlockMiniature cover slug={slug} />}</Near>
            <span className="pointer-events-none absolute inset-x-4 bottom-3 truncate text-xs text-faint transition-colors duration-quick ease-even group-hover:text-foreground">{name}</span>
            <Link
              href={href}
              aria-label={name}
              className="absolute inset-0 rounded-[inherit] outline-none focus-visible:outline-(length:--size-focus) focus-visible:-outline-offset-(--size-focus) focus-visible:outline-ring focus-visible:outline-solid"
            />
          </li>
        ))}
      </ul>
    </div>
  )
}

const page = "flex flex-1 flex-col px-4 pb-10 wide:px-2.5 wide:pb-2.5"

// The Catalogue: all of it, or one group at a time.
function Wall({ items, packs }: { items: WallItem[]; packs: string }) {
  const { group, setGroup } = useSystem()
  useSpot()
  const groups = [...new Set(items.map((item) => item.group ?? ""))]
  const shown = useMemo(() => (group ? items.filter((item) => item.group === group) : sorted(items.filter(({ kind }) => kind === "piece"))), [items, group])
  const show = (next: string) => {
    setGroup(next)
    window.scrollTo({ top: 0, behavior: "instant" })
  }
  return (
    <main className={page}>
      <PageHead name="Catalogue" className="pt-4 wide:pt-10" />
      <div className="sticky top-14 z-30 -mx-4 bg-ground px-4 pt-1 pb-3 wide:mx-0 wide:px-0 wide:pb-4">
        <Strip label="Show" at={group}>
          {["", ...groups].map((name) => (
            <button key={name} type="button" aria-pressed={name === group} onClick={() => show(name)} className={chip}>
              {name || "All"}
            </button>
          ))}
          <Link href={packs} className={chip}>
            Packs
          </Link>
        </Strip>
      </div>
      <Tiles key={group} items={shown} />
    </main>
  )
}

// A pack: the wall with only its own on it, and the command that adds it all.
function PackWall({ name, items, list, at, install }: { name: string; items: WallItem[]; list: { href: string; name: string }[]; at: string; install: ReactNode }) {
  useSpot()
  const { setGroup } = useSystem()
  return (
    <main className={page}>
      <PageHead name={name} className="flex-wrap gap-y-3 pt-4 wide:pt-10">
        {install}
      </PageHead>
      <div className="sticky top-14 z-30 -mx-4 bg-ground px-4 pt-1 pb-3 wide:mx-0 wide:px-0 wide:pb-4">
        <Strip label="Packs" at={at}>
          <Link href="/" onClick={() => setGroup("")} className={chip}>
            All
          </Link>
          {list.map((pack) => (
            <Link key={pack.href} href={pack.href} aria-current={pack.href === at ? "page" : undefined} className={cn(chip)}>
              {pack.name}
            </Link>
          ))}
        </Strip>
      </div>
      <Tiles items={items} />
    </main>
  )
}

export { PackWall, Wall }
export type { WallItem }
