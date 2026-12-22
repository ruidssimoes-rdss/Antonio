"use client"

import type { ReactNode } from "react"
import { cn } from "cn"

import { CheckIcon, CopyIcon } from "@/components/icons"
import { useCopied } from "@/components/ui/copy-button"

import { Detail, Part, type Neighbour } from "./detail"
import { CodeBlock, CopyIt, focus } from "./example"
import { card } from "./overview"
import { Table } from "./table"

// A foundation's page: the Catalogue's cards, all of one size, each with a
// value drawn at its real size, and a press copies the code that uses it.
// Under them, every value in the site's table.

// A name and its value; a colour brings its swatch, in Day or in Night.
type Fact = { name: string; value: string; swatch?: string; night?: boolean }

type BoardTile = {
  key: string
  name: string
  note?: string
  body?: ReactNode
  // A colour, which fills its card, and the words' colour on it.
  paint?: { on: string; words?: string }
  facts?: Fact[]
  code: string
}

type BoardPart = {
  // Named where the page has more than one.
  name?: string
  // Cards to a row at full width. "icons" is the icon set's own small cards.
  across: 1 | 2 | 3 | 4 | "icons"
  tiles: BoardTile[]
}

type BoardPage = {
  name: string
  parts: BoardPart[]
  // Words, not values: each named, in the table.
  words?: { head: string[]; rows: { name: string; text: string }[] }
  code?: string
}

const grids = {
  1: "",
  2: "md:grid-cols-2",
  3: "sm:grid-cols-2 xl:grid-cols-3",
  4: "grid-cols-2 md:grid-cols-3 xl:grid-cols-4",
  icons: "grid-cols-3 sm:grid-cols-4 xl:grid-cols-6",
}
const wells = {
  1: "min-h-40 px-4 py-8 md:px-10",
  2: "min-h-56 px-4 py-10 md:px-8",
  3: "min-h-56 px-4 py-8",
  4: "aspect-48/25 px-3",
  icons: "aspect-48/25",
}

function Tile({ tile: { name, note, body, paint, code }, across }: { tile: BoardTile; across: BoardPart["across"] }) {
  const { copied, copy } = useCopied()
  const Icon = copied ? CheckIcon : CopyIcon
  return (
    <li className={cn(card, "group/tile min-w-0 transition-shadow duration-quick ease-even hover:inset-ring-control-edge")}>
      <div inert style={paint && { background: paint.on, color: paint.words }} className={cn("flex min-w-0 items-center justify-center overflow-hidden rounded-lg inset-ring inset-ring-border", !paint && "site-fabric", wells[across])}>
        {body}
      </div>
      <p className={cn("flex items-center justify-between gap-2 site-xs", across === "icons" ? "px-1.5 py-2" : "px-3 py-3")}>
        <span className={cn("min-w-0 font-strong", across === "icons" ? "wrap-break-word" : "truncate")}>{name}</span>
        <span className="relative flex shrink-0 items-center text-muted-foreground tabular-nums">
          {note && <span className={cn("transition-opacity duration-quick ease-even group-focus-within/tile:opacity-0 group-hover/tile:opacity-0", copied && "opacity-0")}>{note}</span>}
          <Icon aria-hidden="true" className={cn("absolute right-0 size-4 opacity-0 transition-opacity duration-quick ease-even group-focus-within/tile:opacity-100 group-hover/tile:opacity-100", across === "icons" && "rounded-xs bg-background", copied && "opacity-100")} />
        </span>
      </p>
      <button type="button" aria-label={`Copy ${name}`} onClick={() => void copy(code)} className={cn("absolute inset-0 rounded-[inherit]", focus)} />
      <span aria-live="polite" className="sr-only">
        {copied ? `${name} copied` : ""}
      </span>
    </li>
  )
}

function Value({ value, swatch, night }: Fact) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      {swatch && (
        <span aria-hidden="true" className={cn("shrink-0", night ? "dark" : "light")}>
          <span className="block rounded-sm bg-background">
            <span className="block size-4 rounded-sm inset-ring inset-ring-border" style={{ background: swatch }} />
          </span>
        </span>
      )}
      <span className="min-w-0 wrap-anywhere">{value}</span>
    </span>
  )
}

// The values of a part, a row each and a column for every fact they have.
function Facts({ tiles }: { tiles: BoardTile[] }) {
  const head = [...new Set(tiles.flatMap(({ facts = [] }) => facts.map(({ name }) => name)))]
  if (!head.length) return null
  return (
    <Table
      className="mt-6"
      head={["Name", ...head]}
      rows={tiles.map(({ key, name, facts = [] }) => ({
        key,
        cells: [
          name,
          ...head.map((column) => {
            const fact = facts.find((each) => each.name === column)
            return fact ? <Value key={column} {...fact} /> : "-"
          }),
        ],
      }))}
    />
  )
}

function Board({ name, parts, words, code, previous, next }: BoardPage & { previous?: Neighbour; next?: Neighbour }) {
  const body = ({ across, tiles }: BoardPart) => (
    <>
      <ul className={cn("grid gap-4", grids[across], across === "icons" && "gap-2")}>
        {tiles.map((tile) => (
          <Tile key={tile.key} tile={tile} across={across} />
        ))}
      </ul>
      {across !== "icons" && <Facts tiles={tiles} />}
    </>
  )
  return (
    <Detail name={name} previous={previous} next={next} parts={parts.flatMap((part) => (part.name ? [{ id: part.name.toLowerCase().replaceAll(" ", "-"), name: part.name }] : []))}>
      {parts.map((part, index) =>
        part.name ? (
          <Part key={part.name} name={part.name} first={index === 0}>
            {body(part)}
          </Part>
        ) : (
          <div key={index}>{body(part)}</div>
        )
      )}
      {words && <Table stack head={words.head} widths={[30, 70]} rows={words.rows.map((row) => ({ key: row.name, cells: [row.name, row.text] }))} />}
      {code && (
        <>
          <div className="mt-8 flex h-9 items-center justify-end">
            <CopyIt value={code} label="Copy the code" />
          </div>
          <CodeBlock className="mt-3">{code}</CodeBlock>
        </>
      )}
    </Detail>
  )
}

export { Board }
export type { BoardPage, BoardPart, BoardTile }
