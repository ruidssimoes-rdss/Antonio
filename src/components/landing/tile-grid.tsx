"use client"

import * as React from "react"
import Image from "next/image"

const columns = 5
const tiles = Array.from({ length: 30 }, (_, i) => `/landing/tile-${String(i + 1).padStart(2, "0")}.png`)

// The hovered tile and the up to four tiles sharing an edge with it.
function lift(i: number, hovered: number | null) {
  if (hovered === null) return undefined
  if (i === hovered) return "self"
  const sameRow = Math.floor(i / columns) === Math.floor(hovered / columns)
  const sameColumn = i % columns === hovered % columns
  const near =
    (sameRow && Math.abs(i - hovered) === 1) || (sameColumn && Math.abs(i - hovered) === columns)
  return near ? "near" : undefined
}

// Rui's 30 tiles. Decorative: hover lifts a tile and its neighbours, on
// devices that can hover only.
function TileGrid() {
  const [hovered, setHovered] = React.useState<number | null>(null)

  function onEnter(i: number) {
    if (window.matchMedia("(hover: hover)").matches) setHovered(i)
  }

  return (
    <div
      aria-hidden
      onPointerLeave={() => setHovered(null)}
      className="grid grid-cols-5 gap-3 lg:flex-1 lg:grid-rows-6 lg:gap-5"
    >
      {tiles.map((src, i) => (
        <div
          key={src}
          data-lift={lift(i, hovered)}
          onPointerEnter={() => onEnter(i)}
          className="group relative aspect-square overflow-hidden rounded-md border border-border bg-secondary transition-colors duration-200 ease-out data-[lift=self]:border-foreground lg:aspect-auto dark:bg-muted"
        >
          <Image
            src={src}
            alt=""
            fill
            sizes="(min-width: 1024px) 10vw, 20vw"
            className="object-cover opacity-16 transition-opacity duration-200 ease-out group-data-[lift=near]:opacity-32 group-data-[lift=self]:opacity-100 dark:invert"
          />
        </div>
      ))}
    </div>
  )
}

export { TileGrid }
