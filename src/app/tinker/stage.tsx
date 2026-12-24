"use client"

import { lazy, Suspense, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react"
import { cn } from "cn"

import { TriangleAlertIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { FocusedColumn, PageActions, PageRow, PageSection, PageSections, ReadingColumn } from "@/components/ui/page-column"
import { SiteColumn } from "@/components/ui/site-column"

import { rowKind, styleOf } from "./code"
import { beside } from "./make"
import { all, find, type Board, type Mood, type Node, type Spot } from "./model"
import { specOf, type Tag } from "./pieces"
import type { Break } from "./rules"

// The page the pieces stand on. They are the real ones in the frame of their
// mood, with nothing wrapped round them, so they look and behave as they do
// in an app. What is drawn over them (which one is chosen, what breaks a
// rule, where a dragged one will land) lies on a layer of its own.

const Whole = lazy(() => import("./whole").then((module) => ({ default: module.Whole })))

function Piece({ node, alone }: { node: Node; alone: boolean }) {
  const tag: Tag = { "data-tinker": node.id, className: node.end ? "ml-auto" : undefined, style: node.off ? styleOf(node) : undefined }
  const spec = specOf.get(node.use)
  if (!spec)
    return (
      <div {...tag} className={cn("w-fit max-w-full", tag.className)}>
        <Suspense>
          <Whole use={node.use} />
        </Suspense>
      </div>
    )
  return spec.draw({
    values: node.values,
    tag,
    alone,
    children: spec.holds && (node.rows?.length ? <Rows rows={node.rows} /> : <div className="h-12 rounded-lg border border-dashed border-control-edge" />),
  })
}

function Rows({ rows }: { rows: Node[][] }) {
  return rows.map((row) => {
    const kind = rowKind(row)
    const pieces = row.map((node) => <Piece key={node.id} node={node} alone={kind === "alone"} />)
    const key = row[0].id
    return kind === "columns" ? <PageRow key={key}>{pieces}</PageRow> : kind === "line" ? <PageActions key={key}>{pieces}</PageActions> : pieces
  })
}

const moods: Record<Mood, (children: ReactNode) => ReactNode> = {
  app: (children) => (
    <div className="flex min-h-full bg-sidebar p-3 md:p-4">
      <div data-surface="panel" className="min-w-0 flex-1 rounded-2xl border border-(--panel-edge) bg-sheet p-6 shadow-(--panel-shadow)">
        {children}
      </div>
    </div>
  ),
  form: (children) => <FocusedColumn>{children}</FocusedColumn>,
  reading: (children) => <ReadingColumn>{children}</ReadingColumn>,
  site: (children) => (
    <SiteColumn grow={false}>
      <PageSections>{children}</PageSections>
    </SiteColumn>
  ),
}

type Box = { left: number; top: number; width: number; height: number }
type Drag = { id: string; x: number; y: number; line: Box | null }
const same = (a: Record<string, Box>, b: Record<string, Box>) => JSON.stringify(a) === JSON.stringify(b)

// A table is measured by its frame, a search by its whole field.
const drawn = (ground: Element, id: string) => {
  const piece = ground.querySelector(`[data-tinker="${id}"]`)
  return piece?.closest("[data-slot=table-container], [data-slot=search-input]") ?? piece
}

function Stage({ board, chosen, broken, onChoose, onMove, onFix }: { board: Board; chosen: string | null; broken: Break[]; onChoose: (id: string | null) => void; onMove: (id: string, spot: Spot) => void; onFix: (one: Break) => void }) {
  const ground = useRef<HTMLDivElement>(null)
  const [boxes, setBoxes] = useState<Record<string, Box>>({})
  const [over, setOver] = useState<string | null>(null)
  const [drag, setDrag] = useState<Drag | null>(null)
  const { mood, rows } = board
  const nodes = all(rows)

  // Where every piece is, again whenever one of them moves or grows.
  useEffect(() => {
    const page = ground.current
    if (!page) return
    let frame = 0
    const measure = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const origin = page.getBoundingClientRect()
        const next: Record<string, Box> = {}
        for (const { id } of all(rows)) {
          const box = drawn(page, id)?.getBoundingClientRect()
          if (box) next[id] = { left: box.left - origin.left, top: box.top - origin.top, width: box.width, height: box.height }
        }
        setBoxes((was) => (same(was, next) ? was : next))
      })
    }
    const sizes = new ResizeObserver(measure)
    sizes.observe(page)
    const watch = () => page.querySelectorAll("[data-tinker]").forEach((each) => sizes.observe(each))
    watch()
    // Pieces that load later, and ones that open or change by themselves.
    const parts = new MutationObserver(() => {
      watch()
      measure()
    })
    parts.observe(page, { childList: true, subtree: true })
    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      parts.disconnect()
    }
  }, [rows, mood])

  // Where a piece would land under the pointer, and the line that shows it.
  function landing(id: string, x: number, y: number): { spot: Spot; line: Box } | null {
    const page = ground.current
    const node = find(rows, id)
    if (!page || !node) return null
    const origin = page.getBoundingClientRect()
    const own = page.querySelector(`[data-tinker="${id}"]`)
    const inside = [...page.querySelectorAll<HTMLElement>("[data-holds]")].filter((each) => {
      const box = each.getBoundingClientRect()
      return !own?.contains(each) && x >= box.left && x <= box.right && y >= box.top - 8 && y <= box.bottom + 8
    })
    const holder = inside.at(-1)
    const holderId = holder?.dataset.holds ?? null
    const lines = holderId ? (find(rows, holderId)?.rows ?? []) : rows
    const field = (holder ?? page).getBoundingClientRect()
    const rects = lines.map((line) => line.flatMap((each) => drawn(page, each.id)?.getBoundingClientRect() ?? []))
    const edges = rects.map((line) => ({ top: Math.min(...line.map((box) => box.top)), bottom: Math.max(...line.map((box) => box.bottom)), left: Math.min(...line.map((box) => box.left)), right: Math.max(...line.map((box) => box.right)) }))
    const wide = edges.length ? { left: Math.min(...edges.map((edge) => edge.left)), right: Math.max(...edges.map((edge) => edge.right)) } : field
    const across = (at: number): Box => {
      const before = edges[at - 1]?.bottom
      const after = edges[at]?.top
      const height = before !== undefined && after !== undefined ? (before + after) / 2 : (after ?? (before ?? field.top) + 16) - 8
      return { left: wide.left - origin.left, top: height - origin.top - 1, width: Math.max(wide.right - wide.left, 48), height: 2 }
    }
    for (const [row, edge] of edges.entries()) {
      if (y > edge.bottom) continue
      const rim = Math.min(10, (edge.bottom - edge.top) / 4)
      const others = lines[row].filter((each) => each.id !== id)
      if (y >= edge.top + rim && y <= edge.bottom - rim && others.length && others.every((each) => beside(each, node))) {
        const at = rects[row].findIndex((box) => x < box.left + box.width / 2)
        const place = at < 0 ? lines[row].length : at
        const box = rects[row][Math.min(place, rects[row].length - 1)]
        const side = place === rects[row].length ? box.right + 4 : box.left - 6
        return { spot: { holder: holderId, row, place }, line: { left: side - origin.left, top: edge.top - origin.top, width: 2, height: edge.bottom - edge.top } }
      }
      const at = y < (edge.top + edge.bottom) / 2 ? row : row + 1
      return { spot: { holder: holderId, row: at }, line: across(at) }
    }
    return { spot: { holder: holderId, row: lines.length }, line: across(lines.length) }
  }

  // A press chooses a piece and leaves it working. A press that travels
  // moves it instead, but for the ones that are dragged themselves.
  function onPress(event: ReactPointerEvent) {
    const target = event.target as Element
    if (!ground.current?.contains(target) || target.closest("[data-over]")) return
    const id = target.closest<HTMLElement>("[data-tinker], [data-name-of]")
    const own = id?.dataset.tinker ?? id?.dataset.nameOf ?? null
    onChoose(own)
    if (!own || event.button !== 0 || event.pointerType === "touch" || target.closest("input, textarea, [role=slider], [role=switch], [contenteditable]")) return
    const start = { x: event.clientX, y: event.clientY }
    let spot: Spot | null = null
    let moving = false
    const travel = (move: PointerEvent) => {
      if (!moving && Math.hypot(move.clientX - start.x, move.clientY - start.y) < 6) return
      moving = true
      getSelection()?.removeAllRanges()
      const next = landing(own, move.clientX, move.clientY)
      spot = next?.spot ?? null
      const origin = ground.current?.getBoundingClientRect()
      if (origin) setDrag({ id: own, x: move.clientX - origin.left, y: move.clientY - origin.top, line: next?.line ?? null })
    }
    const stop = () => {
      window.removeEventListener("pointermove", travel)
      window.removeEventListener("pointerup", drop)
      window.removeEventListener("pointercancel", stop)
      window.removeEventListener("keydown", quit, true)
      setDrag(null)
    }
    const quit = (key: KeyboardEvent) => {
      if (key.key !== "Escape") return
      key.stopPropagation()
      spot = null
      stop()
    }
    const drop = () => {
      stop()
      if (!moving) return
      // The press that ends a move is not a click on what it moved.
      const swallow = (click: MouseEvent) => {
        click.preventDefault()
        click.stopPropagation()
      }
      window.addEventListener("click", swallow, { capture: true, once: true })
      setTimeout(() => window.removeEventListener("click", swallow, { capture: true }), 0)
      if (spot) onMove(own, spot)
    }
    window.addEventListener("pointermove", travel)
    window.addEventListener("pointerup", drop)
    window.addEventListener("pointercancel", stop)
    window.addEventListener("keydown", quit, true)
  }

  const nameOf = (id: string) => {
    const node = nodes.find((each) => each.id === id)
    return node ? (specOf.get(node.use)?.name ?? node.use.split("/")[1].replaceAll("-", " ")) : ""
  }
  // The name stands over its piece, where it hides no other: at the start, at
  // the end, or under it.
  const nameAt = (id: string, wide: number) => {
    const box = boxes[id]
    const own = nodes.find((each) => each.id === id)
    const others = nodes.filter((each) => each.id !== id && !all(own?.rows ?? []).includes(each) && !all(each.rows ?? []).some((held) => held.id === id)).flatMap((each) => boxes[each.id] ?? [])
    const above = Math.max(0, box.top - 26)
    const spots = [
      { left: box.left - 5, top: above },
      { left: box.left + box.width + 5 - wide, top: above },
      { left: box.left - 5, top: box.top + box.height + 5 },
    ]
    const free = ({ left, top }: { left: number; top: number }) => left >= 0 && !others.some((other) => left < other.left + other.width && left + wide > other.left && top < other.top + other.height && top + 21 > other.top)
    return spots.slice(0, broken.some((one) => one.id === id) ? 2 : 3).find(free) ?? spots[0]
  }
  const outlined = [...new Set([over, chosen])].filter((id): id is string => id !== null && id in boxes && !drag)
  return (
    <div
      ref={ground}
      onPointerDownCapture={onPress}
      onPointerMove={(event) => {
        const at = event.pointerType === "mouse" && event.target instanceof Element && ground.current?.contains(event.target) ? event.target.closest<HTMLElement>("[data-tinker], [data-name-of]") : null
        setOver(at?.dataset.tinker ?? at?.dataset.nameOf ?? null)
      }}
      onPointerLeave={() => setOver(null)}
      onFocusCapture={(event) => {
        const own = ground.current?.contains(event.target) && !event.target.closest("[data-over]") && event.target.closest<HTMLElement>("[data-tinker]")
        if (own && own.dataset.tinker && event.target.matches(":focus-visible")) onChoose(own.dataset.tinker)
      }}
      onDragStart={(event) => event.preventDefault()}
      onClickCapture={(event) => {
        if (event.target instanceof Element && event.target.closest("a[href='#']")) event.preventDefault()
      }}
      className={cn("relative min-h-full", mood === "app" && "flex flex-col *:first:flex-1", drag && "select-none")}
    >
      {moods[mood](
        <PageSection>
          <Rows rows={rows} />
        </PageSection>
      )}
      <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden site-xs">
        {nodes.map(({ id, off }) => off && boxes[id] && !drag && <div key={id} style={boxes[id]} className="absolute rounded-md outline outline-offset-4 outline-warning outline-dashed" />)}
        {outlined.map((id) => {
          const box = boxes[id]
          const off = nodes.find((each) => each.id === id)?.off
          return (
            <div key={id}>
              <div style={box} className={cn("absolute rounded-md outline-offset-4", id === chosen ? "outline-2 outline-cobalt" : "outline outline-cobalt/50")} />
              <div data-name-of={id} style={nameAt(id, nameOf(id).length * 7 + (off ? 100 : 14))} className={cn("pointer-events-auto absolute flex h-5.5 cursor-grab touch-none items-center gap-1 pb-0.5 font-strong", id !== chosen && "opacity-80")}>
                <span className="rounded-sm bg-foreground px-1.5 py-px text-background capitalize">{nameOf(id)}</span>
                {off && <span className="rounded-sm bg-warning-subtle px-1.5 py-px text-warning-ink">Not António</span>}
              </div>
            </div>
          )
        })}
        {!drag &&
          broken.map((one) => {
            const box = boxes[one.id]
            if (!box) return null
            return (
              <div key={one.id} data-over="" className="pointer-events-auto absolute" style={{ left: box.left - 4, top: box.top + box.height + 10 }}>
                {one.id === chosen || one.id === over ? (
                  <div className="flex w-72 max-w-[60vw] flex-col items-start gap-2 rounded-lg bg-popover p-3 text-popover-foreground shadow-paper">
                    <p className="site-sm">{one.why}</p>
                    <Button size="sm" variant="secondary" onClick={() => onFix(one)}>
                      {one.fix}
                    </Button>
                  </div>
                ) : (
                  <button type="button" aria-label={one.why} onClick={() => onChoose(one.id)} className="flex size-5.5 items-center justify-center rounded-full bg-warning-subtle text-warning-ink">
                    <TriangleAlertIcon className="size-3.5" />
                  </button>
                )}
              </div>
            )
          })}
        {drag?.line && <div style={drag.line} className="absolute rounded-full bg-cobalt" />}
        {drag && (
          <span style={{ left: drag.x + 12, top: drag.y + 12 }} className="absolute rounded-sm bg-foreground px-1.5 py-px font-strong text-background capitalize">
            {nameOf(drag.id)}
          </span>
        )}
      </div>
      {drag && <style>{`[data-tinker="${drag.id}"] { opacity: 0.35 }`}</style>}
    </div>
  )
}

export { Stage }
