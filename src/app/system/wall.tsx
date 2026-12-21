"use client"

import Link from "next/link"
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { cn } from "cn"

import { BlockMiniature } from "@/app/blocks/overview"
import { PieceMini } from "@/app/library/miniatures"

import { Fit } from "./fit"
import { InstallBar } from "./foot"
import { leaveWall, wallSpot } from "./wall-place"

// The wall: every piece at its real size, eight tiles across. A tile says
// its name under the pointer or on focus, and always on a touch screen.

type WallItem = { href: string; name: string; kind: string; slug: string }

// The pieces the wall opens with, picked to sit well side by side; the rest
// follow in turn from every group.
const first =
  "calendar stat-card switch chart message slider sidebar date-picker select course-outline badge data-table rating alert-dialog command avatar tabs activity-calendar button menu paged-reader stepper checkbox meter timeline input-otp flashcard radio-group toolbar swatch-picker notification-inbox prompt-box word-card tree-view progress kbd file-upload breadcrumb card carousel".split(
    " "
  )
// The last row is always full: this many of these take two tiles.
const wide = ["app-shell", "page-grid", "table", "split-layout", "density-strip", "screen-stage", "navigation-menu"]
const columns = 8

function arrange(items: WallItem[]) {
  const spare = (columns - (items.length % columns)) % columns
  const twos = new Set([...wide.filter((slug) => items.some((item) => item.slug === slug)), ...items.map(({ slug }) => slug)].slice(0, spare))
  const rank = (slug: string) => {
    const at = first.indexOf(slug)
    return at < 0 ? first.length : at
  }
  return [...items].sort((a, b) => rank(a.slug) - rank(b.slug)).map((item) => ({ ...item, two: twos.has(item.slug) }))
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
    <div ref={box} inert className="absolute inset-0 pointer-coarse:bottom-5">
      {near && children}
    </div>
  )
}

function Wall({ name = "Catalogue", items, install }: { name?: string; items: WallItem[]; install?: string }) {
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
  return (
    <main className="flex-1 px-2.5 pb-2.5">
      <h1 className="sr-only">{name}</h1>
      {install && (
        <div className="grid gap-2.5 pb-2.5 md:grid-cols-4">
          <InstallBar line={install} />
        </div>
      )}
      <ul className={cn("grid grid-flow-dense grid-cols-2 gap-2.5 md:grid-cols-4 wide:grid-cols-8", install ? "wide:pt-(--size-site-pack)" : "md:pt-(--size-site-wall)")}>
        {arrange(items).map(({ href, name, kind, slug, two }) => (
          <li key={href} className={cn("group relative overflow-hidden rounded-md bg-tile transition-colors duration-quick ease-even has-[a:focus-visible]:bg-tile-on", two ? "col-span-2" : "aspect-square")}>
            <Near>{kind === "piece" ? <Fit><PieceMini slug={slug} /></Fit> : <BlockMiniature fit slug={slug} />}</Near>
            <span className="pointer-events-none absolute inset-x-0 bottom-0 truncate bg-linear-to-t from-tile from-50% to-transparent px-4 pt-5 pb-3 text-xs opacity-0 transition-opacity duration-quick ease-even group-hover:opacity-100 group-has-[a:focus-visible]:opacity-100 pointer-coarse:opacity-100">{name}</span>
            <Link
              href={href}
              aria-label={name}
              className="absolute inset-0 rounded-md outline-none focus-visible:outline-(length:--size-focus) focus-visible:-outline-offset-(--size-focus) focus-visible:outline-ring focus-visible:outline-solid"
            />
          </li>
        ))}
      </ul>
    </main>
  )
}

export { Wall }
export type { WallItem }
