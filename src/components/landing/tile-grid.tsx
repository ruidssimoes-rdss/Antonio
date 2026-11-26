"use client"

import * as React from "react"

import { Tile, type Mode } from "./tile"

const columns = 5
const tiles = Array.from({ length: 30 }, (_, i) => i)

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

const modes: Record<string, Mode> = { self: "active", near: "neighbour" }

// Rui's 30 generated tiles. Decorative: hover brings a tile to life and
// ripples to its neighbours, on devices that can hover only. From lg the
// column is a size container and every tile is the largest square that
// fits 5 across and 6 down, set at the top right.
function TileGrid() {
  const [hovered, setHovered] = React.useState<number | null>(null)

  function onEnter(i: number) {
    if (window.matchMedia("(hover: hover)").matches) setHovered(i)
  }

  return (
    <div aria-hidden className="lg:min-w-0 lg:flex-1 lg:[container-type:size]">
      <div
        onPointerLeave={() => setHovered(null)}
        className="grid grid-cols-5 gap-3 lg:grid-cols-[repeat(5,var(--tile))] lg:auto-rows-[var(--tile)] lg:justify-end lg:gap-5 lg:[--tile:max(0px,min((100cqw_-_80px)/5,(100cqh_-_100px)/6))]"
      >
        {tiles.map((i) => {
          const state = lift(i, hovered)
          return (
            <div
              key={i}
              data-lift={state}
              onPointerEnter={() => onEnter(i)}
              className="group relative aspect-square overflow-hidden rounded-md border border-border bg-secondary transition-colors duration-200 ease-out data-[lift=self]:border-foreground dark:bg-muted"
            >
              <Tile index={i} mode={(state && modes[state]) || "rest"} />
            </div>
          )
        })}
      </div>
    </div>
  )
}

export { TileGrid }
