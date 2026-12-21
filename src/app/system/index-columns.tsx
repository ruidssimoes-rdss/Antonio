"use client"

import Link from "next/link"
import { useEffect, useRef, type ReactNode } from "react"
import { cn } from "cn"

import { BarMenu } from "./bars"
import type { Place } from "./places"
import { returnToWall } from "./wall-place"

// The index of a long section, in two steps: its groups, then what is in the
// open one. It stays where it is from page to page. With no room for two
// columns it is two bars, each with a menu.

const row =
  "flex h-8 shrink-0 items-center rounded-md px-5 text-sm text-faint outline-none hover:text-foreground focus-visible:outline-(length:--size-focus) focus-visible:-outline-offset-(--size-focus) focus-visible:outline-ring focus-visible:outline-solid aria-[current]:bg-bar aria-[current]:text-foreground"

function Column({ label, children }: { label: string; children: ReactNode }) {
  const list = useRef<HTMLElement>(null)
  // A page opened from elsewhere brings its row into view.
  useEffect(() => {
    list.current?.querySelector("[aria-current]")?.scrollIntoView({ block: "nearest" })
  })
  return (
    <nav ref={list} aria-label={label} className="flex min-w-0 flex-col site-scroll">
      {children}
    </nav>
  )
}

function IndexColumns({ places, pathname, wall }: { places: Place[]; pathname: string; wall: boolean }) {
  const group = places.find(({ things }) => things.some(({ href }) => href === pathname)) ?? places[0]
  const thing = group.things.find(({ href }) => href === pathname)
  const groups = places.map(({ name, things }) => ({ name, href: things[0].href }))
  const screens = places.findIndex(({ things }) => things[0].kind === "block")
  return (
    <>
      <div className="grid grid-cols-2 gap-2.5 wide:hidden">
        <BarMenu label={`Group: ${group.name}`} list={[...(wall ? [{ name: "All", href: "/" }] : []), ...groups]} at={group.things[0].href}>
          <span className="mr-auto truncate">{group.name}</span>
        </BarMenu>
        <BarMenu label={`Page: ${thing?.name ?? ""}`} list={group.things} at={pathname}>
          <span className="mr-auto truncate">{thing?.name}</span>
        </BarMenu>
      </div>
      <div className="col-span-2 hidden min-h-0 grid-cols-2 gap-2.5 wide:grid">
        <Column label="Groups">
          {wall && (
            <Link href="/" scroll={false} onClick={returnToWall} className={row}>
              All
            </Link>
          )}
          {groups.map(({ name, href }, index) => (
            <Link key={name} href={href} aria-current={name === group.name ? "true" : undefined} className={cn(row, index === screens && "mt-8")}>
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

export { IndexColumns }
