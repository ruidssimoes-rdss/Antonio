"use client"

import Link from "next/link"
import { useEffect, useRef, type ReactNode } from "react"
import { cn } from "cn"

import { ChevronLeftIcon } from "@/components/icons"

import type { Place } from "./places"
import { chip, Strip, Tabs } from "./strips"
import { returnToWall } from "./wall-place"

// The index of a long section, in two steps: its groups, then what is in the
// open one. It stays where it is from page to page. With no room for two
// columns the Catalogue's is the wall itself, one step back, and the other
// sections' is a strip of groups over a strip of pages.

const row =
  "flex h-8 shrink-0 items-center rounded-md px-3 text-sm text-faint outline-none transition-colors duration-quick ease-even hover:text-foreground focus-visible:outline-(length:--size-focus) focus-visible:-outline-offset-(--size-focus) focus-visible:outline-ring focus-visible:outline-solid aria-[current]:site-on"

function Column({ label, children }: { label: string; children: ReactNode }) {
  const list = useRef<HTMLElement>(null)
  // A page opened from elsewhere brings its row into view.
  useEffect(() => {
    list.current?.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest" })
  })
  return (
    <nav ref={list} aria-label={label} className="-m-1 flex min-w-0 flex-col site-scroll p-1 pt-2.5 pb-6">
      {children}
    </nav>
  )
}

function IndexColumns({ places, pathname, wall }: { places: Place[]; pathname: string; wall: boolean }) {
  const group = places.find(({ things }) => things.some(({ href }) => href === pathname)) ?? places[0]
  const groups = places.map(({ name, things }) => ({ name, href: things[0].href }))
  const screens = places.findIndex(({ things }) => things[0].kind === "block")
  return (
    <>
      {wall ? (
        <Link
          href="/"
          scroll={false}
          onClick={returnToWall}
          className="-mb-2 -ml-1.5 flex h-11 items-center gap-1 self-start rounded-md pr-3 text-sm text-faint outline-none focus-visible:outline-(length:--size-focus) focus-visible:outline-ring focus-visible:outline-solid wide:hidden"
        >
          <ChevronLeftIcon className="size-4" />
          Catalogue
        </Link>
      ) : (
        <div className="flex flex-col gap-1 pt-2 wide:hidden">
          <Strip label="Groups" at={group.name}>
            {groups.map(({ name, href }) => (
              <Link key={name} href={href} aria-current={name === group.name ? "true" : undefined} className={chip}>
                {name}
              </Link>
            ))}
          </Strip>
          <Tabs label={group.name} list={group.things} at={pathname} />
        </div>
      )}
      <div className="col-span-2 hidden min-h-0 grid-cols-2 gap-2.5 wide:grid">
        <Column label="Groups">
          {wall && (
            <Link href="/" scroll={false} onClick={returnToWall} className={row}>
              All
            </Link>
          )}
          {groups.map(({ name, href }, index) => (
            <Link key={name} href={href} aria-current={name === group.name ? "true" : undefined} className={cn(row, index === screens && "mt-6")}>
              {name}
            </Link>
          ))}
        </Column>
        <Column label={group.name}>
          {group.things.map(({ href, name }) => (
            <Link key={href} href={href} aria-current={href === pathname ? "page" : undefined} className={row}>
              <span className="truncate">{name}</span>
            </Link>
          ))}
        </Column>
      </div>
    </>
  )
}

// The documents' index: one short column that stays put while the page scrolls.
function DocsIndex({ places, pathname }: { places: Place[]; pathname: string }) {
  const list = (places.find(({ name }) => name === "Docs")?.things ?? []).filter(({ href }) => href !== "/canvas")
  return (
    <>
      <div className="pt-2 wide:hidden">
        <Tabs label="Docs" list={list} at={pathname} />
      </div>
      <nav aria-label="Docs" className="sticky top-(--size-site-head) col-span-2 hidden flex-col self-start pt-1.5 wide:flex">
        {list.map(({ href, name }) => (
          <Link key={href} href={href} aria-current={href === pathname ? "page" : undefined} className={cn(row, "w-1/2")}>
            {name}
          </Link>
        ))}
      </nav>
    </>
  )
}

export { DocsIndex, IndexColumns }
