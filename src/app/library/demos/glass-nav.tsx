"use client"

import * as React from "react"

import { BookOpenIcon, HomeIcon, LibraryIcon, ListViewIcon, SearchIcon } from "@/components/icons"
import { GlassButton, GlassNav } from "@/components/ui/glass-nav"

import { Row } from "./row"

const places = [
  { label: "Today", href: "/today", icon: HomeIcon },
  { label: "Course", href: "/course", icon: ListViewIcon },
  { label: "Library", href: "/library", icon: LibraryIcon },
  { label: "Reader", href: "/reader", icon: BookOpenIcon },
]

// Stands in for the router: a press changes the place and leaves the page.
function useStay(go: (href: string) => void) {
  return React.useMemo(
    () =>
      function Stay({ onClick, ...props }: React.ComponentProps<"a">) {
        return (
          <a
            {...props}
            onClick={(event) => {
              event.preventDefault()
              onClick?.(event)
              go(props.href!)
            }}
          />
        )
      },
    [go]
  )
}

function Bar({ label }: { label: string }) {
  const [at, setAt] = React.useState("/today")
  return (
    <div className="flex items-center gap-2">
      <GlassNav label={label} link={useStay(setAt)} items={places.map((place) => ({ ...place, active: place.href === at }))} />
      <GlassButton label="Search" keys="/">
        <SearchIcon />
      </GlassButton>
    </div>
  )
}

function GlassNavDemo() {
  return (
    <div className="flex w-full flex-col items-center gap-10">
      <Row label="Over a picture">
        <div className="flex h-80 w-full max-w-160 items-end justify-center rounded-tile bg-cover bg-center p-3 sm:p-5" style={{ backgroundImage: "url(/landing/clouds.webp)" }}>
          <Bar label="Over a picture" />
        </div>
      </Row>
      <Row label="Over a page">
        <Bar label="Over a page" />
      </Row>
    </div>
  )
}

export { GlassNavDemo }
