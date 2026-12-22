import type { ReactNode } from "react"

import { boardAt } from "@/app/foundations/boards"
import { getBehaviour } from "@/app/motion/motion"
import { MotionStill } from "@/app/motion/stage"
import { getPattern } from "@/app/patterns/patterns"
import { built } from "@/catalogue"

import type { BoardPage } from "./board"
import { Detail, Part } from "./detail"
import { Cards, type Card } from "./overview"
import { neighbours, places, type Thing } from "./places"

// A group's own page: a card for everything in it, the Catalogue's cards.
// What a card shows is the thing itself: the first values of a foundation,
// a behaviour's first example, a pattern's screen, the first piece of a pack.

// The intervals, not the 13 steps, which would be too small to read.
const leads: Record<string, number> = { "/foundations/spacing": 1 }

function stillOf(href: string, { parts }: BoardPage): ReactNode {
  const part = parts[0]
  if (!part) return undefined
  const { across } = part
  const tiles = part.tiles.slice(leads[href] ?? 0)
  if (tiles.every(({ paint, body }) => paint && !body))
    return (
      <div className="grid grid-cols-4 gap-2">
        {tiles.slice(0, 8).map(({ key, paint }) => (
          <span key={key} style={{ background: paint?.on }} className="size-10 rounded-md inset-ring inset-ring-border" />
        ))}
      </div>
    )
  if (across === "icons")
    return (
      <div className="grid grid-cols-6 gap-5">
        {tiles.slice(0, 18).map(({ key, body }) => (
          <span key={key}>{body}</span>
        ))}
      </div>
    )
  if (across === 1 || across === 2)
    return (
      <div className="flex w-max min-w-80 flex-col gap-4 whitespace-nowrap">
        {tiles.slice(0, 3).map(({ key, body }) => (
          <span key={key} className="flex">
            {body}
          </span>
        ))}
      </div>
    )
  return (
    <div className="grid w-80 grid-cols-2 items-center gap-4">
      {tiles.slice(0, 4).map(({ key, body }) => (
        <span key={key} className="flex min-w-0 justify-center">
          {body}
        </span>
      ))}
    </div>
  )
}

function cardOf({ href, name, kind, slug }: Thing): Card {
  const card = { href, name, kind, slug }
  if (kind === "pattern") {
    const pattern = getPattern(slug)
    if (pattern) return { ...card, kind: "block", slug: pattern.stage.kind === "block" ? pattern.stage.slug : pattern.start, state: pattern.stage.kind === "block" ? pattern.stage.state : undefined }
  }
  if (kind === "pack") {
    const lead = built.find((item) => item.pack === slug && item.kind === "piece") ?? built.find((item) => item.pack === slug && item.kind === "block")
    if (lead) return { ...card, kind: lead.kind, slug: lead.slug }
  }
  const board = boardAt(href.replace(/^\/(foundations|motion)\//, ""))
  if (board) return { ...card, picture: stillOf(href, board) }
  if (kind === "motion") {
    const { Stage, demos } = getBehaviour(slug) ?? {}
    if (Stage)
      return {
        ...card,
        picture: (
          <MotionStill demos={demos}>
            <Stage />
          </MotionStill>
        ),
      }
  }
  return card
}

function OverviewPage({ href }: { href: string }) {
  if (href === "/foundations") {
    const groups = places.filter(({ section }) => section === "foundations")
    return (
      <Detail name="Foundations" parts={groups.map(({ name }) => ({ id: name.toLowerCase(), name }))} {...neighbours(href)}>
        {groups.map(({ name, things }, index) => (
          <Part key={name} name={name} first={index === 0}>
            <Cards cards={things.map(cardOf)} />
          </Part>
        ))}
      </Detail>
    )
  }
  const place = places.find((each) => each.href === href)
  if (!place) return null
  return (
    <Detail name={place.name} {...neighbours(href)}>
      <Cards cards={place.things.map(cardOf)} />
    </Detail>
  )
}

export { OverviewPage }
