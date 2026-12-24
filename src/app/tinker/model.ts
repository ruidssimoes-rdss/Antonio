// What is on the table in Tinker: rows of pieces in one mood, and the moves
// that change it. Plain data, so it can be kept in the browser, put in an
// address and written out as code.

type Mood = "app" | "form" | "reading" | "site"
type Value = string | boolean | string[]
// Properties of its own that António has no say in. A piece with any of them
// stays marked, and cannot be saved in a combination.
type Off = { fill?: string; ink?: string; corners?: string; padding?: string; width?: string; shadow?: boolean }
type Node = {
  id: string
  // What it is, as the catalogue names it: "piece/button".
  use: string
  values: Record<string, Value>
  // Pushed to the end of its row, with what follows it.
  end?: boolean
  off?: Off
  // What stands inside it, for a piece that holds others.
  rows?: Node[][]
}
type Board = { mood: Mood; rows: Node[][] }
// Where a piece lands: in which holder (null is the page), at which row, and
// at which place in it; with no place it takes a row of its own there.
type Spot = { holder: string | null; row: number; place?: number }

let count = 0
const newId = () => `t${Date.now().toString(36)}${(count++).toString(36)}`

const all = (rows: Node[][]): Node[] => rows.flat().flatMap((node) => [node, ...all(node.rows ?? [])])
const find = (rows: Node[][], id: string | null) => all(rows).find((node) => node.id === id)

// The rows of a holder, changed. null is the page itself.
function within(rows: Node[][], holder: string | null, change: (rows: Node[][]) => Node[][]): Node[][] {
  if (holder === null) return change(rows)
  return rows.map((row) => row.map((node) => (node.id === holder ? { ...node, rows: change(node.rows ?? []) } : node.rows ? { ...node, rows: within(node.rows, holder, change) } : node)))
}

const update = (rows: Node[][], id: string, change: (node: Node) => Node): Node[][] =>
  rows.map((row) => row.map((node) => (node.id === id ? change(node) : node.rows ? { ...node, rows: update(node.rows, id, change) } : node)))

const remove = (rows: Node[][], id: string): Node[][] =>
  rows.map((row) => row.filter((node) => node.id !== id).map((node) => (node.rows ? { ...node, rows: remove(node.rows, id) } : node))).filter((row) => row.length > 0)

// Where a piece is now.
function where(rows: Node[][], id: string, holder: string | null = null): Required<Spot> | null {
  for (const [row, nodes] of rows.entries())
    for (const [place, node] of nodes.entries()) {
      if (node.id === id) return { holder, row, place }
      const inside = node.rows && where(node.rows, id, node.id)
      if (inside) return inside
    }
  return null
}

const insert = (rows: Node[][], node: Node, { holder, row, place }: Spot): Node[][] =>
  within(rows, holder, (list) => (place === undefined || !list[row] ? list.toSpliced(row, 0, [node]) : list.with(row, list[row].toSpliced(place, 0, node))))

// A piece moved to another spot. The spot is counted before the piece leaves,
// so a place holder stands in for it until it has landed.
function move(rows: Node[][], id: string, spot: Spot): Node[][] {
  const node = find(rows, id)
  if (!node || (spot.holder && (spot.holder === id || find(node.rows ?? [], spot.holder)))) return rows
  const gone = { ...node, id: "gone" }
  return remove(insert(update(rows, id, () => gone), node, spot), "gone")
}

// One step back or on: along its row, then into a row of its own, then the
// row beside it.
function nudge(rows: Node[][], id: string, step: -1 | 1): Node[][] {
  const at = where(rows, id)
  if (!at) return rows
  const list = at.holder === null ? rows : (find(rows, at.holder)?.rows ?? [])
  const next = at.place + step
  if (next >= 0 && next < list[at.row].length) return move(rows, id, { ...at, place: step > 0 ? next + 1 : next })
  if (list[at.row].length > 1) return move(rows, id, { holder: at.holder, row: step > 0 ? at.row + 1 : at.row })
  const beside = at.row + step
  if (beside < 0 || beside >= list.length) return rows
  return move(rows, id, { holder: at.holder, row: step > 0 ? beside + 1 : beside })
}

// A copy with names of its own all the way down.
const fresh = (node: Node): Node => ({ ...node, id: newId(), ...(node.rows && { rows: node.rows.map((row) => row.map(fresh)) }) })

type History = { past: Board[]; now: Board; next: Board[]; tag?: string }
type Step = { type: "set"; board: Board; tag?: string } | { type: "undo" } | { type: "redo" }

// Changes with the same tag (typing in one field) are one step back.
function step(history: History, action: Step): History {
  const { past, now, next } = history
  if (action.type === "undo") return past.length ? { past: past.slice(0, -1), now: past[past.length - 1], next: [now, ...next] } : history
  if (action.type === "redo") return next.length ? { past: [...past, now], now: next[0], next: next.slice(1) } : history
  if (action.board === now) return history
  if (action.tag && action.tag === history.tag) return { ...history, now: action.board, next: [] }
  return { past: [...past, now].slice(-100), now: action.board, next: [], tag: action.tag }
}

const empty: Board = { mood: "app", rows: [] }
const keys = { board: "tinker-board", saved: "tinker-saved" }
type Saved = { name: string; board: Board }

function read<Kept>(key: string, fallback: Kept): Kept {
  try {
    return (JSON.parse(localStorage.getItem(key) ?? "null") as Kept | null) ?? fallback
  } catch {
    return fallback
  }
}
function keep(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {}
}

export { all, empty, find, fresh, insert, keep, keys, move, newId, nudge, read, remove, step, update, where, within }
export type { Board, Mood, Node, Off, Saved, Spot, Value }
