import { find, fresh, newId, where, type Node, type Spot } from "./model"
import { specOf } from "./pieces"

// What lands when something is clicked in the Catalogue, and where.

const piece = (name: string, values: Node["values"] = {}, more: Partial<Node> = {}): Node => {
  const use = `piece/${name}`
  const spec = specOf.get(use)
  return { id: newId(), use, values: { ...spec?.start, ...values }, ...(spec?.holds && { rows: [] }), ...more }
}

// The combinations that come apart into pieces with settings. The others land
// whole, as their own example.
const apart: Record<string, () => Node[][]> = {
  "combination/top-bar": () => [[piece("navigation-menu"), piece("toolbar", {}, { end: true }), piece("menu", { label: "Account", options: ["Settings", "Sign out"], look: "ghost", icon: "user" })]],
  "combination/list-controls": () => [[piece("search-input"), piece("segmented-control"), piece("button", { icon: "plus" }, { end: true })]],
  "combination/page-tabs": () => [[piece("page-header", { title: "Ericeira", action: "New lesson" })], [piece("tabs")]],
  "combination/form-window": () => [[piece("dialog", {}, { rows: [[piece("input")], [piece("select")]] })]],
}

const make = (use: string): Node[][] => apart[use]?.() ?? [[piece(use.split("/")[1], {}, { use })]]

const flow = (node: Node) => specOf.get(node.use)?.flow ?? "block"
const both = (a: Node, b: Node, kinds: string[]) => kinds.includes(flow(a)) && kinds.includes(flow(b))
// Whether two pieces can stand side by side.
const beside = (a: Node, b: Node) => both(a, b, ["inline", "loose"]) || both(a, b, ["pairs"])
// Whether one joins the other's row without being put there.
const joins = (a: Node, b: Node) => both(a, b, ["inline"]) || (both(a, b, ["pairs"]) && a.use === b.use)

// Where something new goes: into the chosen piece when it holds others, else
// right after it, on its row when both are small; with none chosen, last.
function spotFor(rows: Node[][], node: Node, chosen: string | null): Spot {
  // A window opens over the page, never inside something on it.
  if (node.use === "piece/dialog") return { holder: null, row: rows.length }
  const near = chosen ? find(rows, chosen) : undefined
  if (near?.rows && !(near.use === node.use && flow(node) === "pairs")) {
    const last = near.rows[near.rows.length - 1]
    return last?.every((each) => joins(each, node)) ? { holder: near.id, row: near.rows.length - 1, place: last.length } : { holder: near.id, row: near.rows.length }
  }
  const at = near && where(rows, near.id)
  if (at) {
    const row = (at.holder ? (find(rows, at.holder)?.rows ?? []) : rows)[at.row]
    return row.every((each) => joins(each, node)) ? { ...at, place: at.place + 1 } : { holder: at.holder, row: at.row + 1 }
  }
  const last = rows[rows.length - 1]
  return last?.every((each) => joins(each, node)) ? { holder: null, row: rows.length - 1, place: last.length } : { holder: null, row: rows.length }
}

// One piece put in another's place: what both have a word for stays.
function swap(node: Node, use: string): Node {
  const [[next]] = make(use)
  const kept = Object.fromEntries(
    Object.entries(node.values).flatMap(([key, value]) => {
      const setting = specOf.get(use)?.settings.find((each) => each.key === key)
      if (!setting || (setting.kind === "choice" && !(String(value) in setting.options))) return []
      return [[key, value]]
    })
  )
  // A label and a title are the same words on a different piece.
  const words = node.values.label || node.values.title
  const name = specOf.get(use)?.settings.find(({ key }) => key === "label" || key === "title")?.key
  return { ...next, id: node.id, end: node.end, values: { ...next.values, ...(name && typeof words === "string" && words && { [name]: words }), ...kept }, ...(next.rows && { rows: node.rows ?? [] }) }
}

export { beside, fresh, make, spotFor, swap }
