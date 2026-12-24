import { all, insert, newId, remove, update, where, within, type Board, type Mood, type Node } from "./model"
import { list, specOf, text } from "./pieces"

// The combination rules, read from what is on the table as it changes. Each
// break names the piece it is about, says why in one line, and carries the
// change that puts it right. The numbers are the Rules page's own.

type Break = { id: string; why: string; fix: string; rows: Node[][] }

const is = (node: Node, name: string) => node.use === `piece/${name}`
const leads = (node: Node) => specOf.get(node.use)?.leads?.(node.values) ?? false
const set = (rows: Node[][], id: string, values: Node["values"]) => update(rows, id, (node) => ({ ...node, values: { ...node.values, ...values } }))

// The moods where a Card draws its box when it is left to say.
const boxed = (card: Node, mood: Mood, inside: boolean) => text(card.values.look) === "box" || (mood === "site" && !inside)

function breaks({ mood, rows }: Board): Break[] {
  const found: Break[] = []
  // A piece is marked once, for the first thing that is wrong with it.
  const mark = (node: Node, why: string, fix: string, next: Node[][]) => {
    if (!node.off && !found.some(({ id }) => id === node.id)) found.push({ id: node.id, why, fix, rows: next })
  }

  // One surface: the page, or what a window holds. A window counts its own.
  function surface(lines: Node[][], holder: Node | null, inside: boolean) {
    // Everything on this surface, cards included, windows left to themselves.
    const here = (level: Node[][]): Node[] => level.flat().flatMap((node) => [node, ...(is(node, "card") ? here(node.rows ?? []) : [])])
    const pieces = here(lines)
    const lead = holder && leads(holder) ? holder : pieces.find((node) => leads(node) && !is(node, "dialog"))
    for (const node of pieces) {
      if (!lead || node === lead || !leads(node) || is(node, "dialog")) continue
      if (is(node, "button")) mark(node, `One filled button leads. "${text(lead.values.label) || text(lead.values.action)}" already does.`, "Make it secondary", set(rows, node.id, { look: "secondary" }))
      else mark(node, "One filled button leads, and this adds a second.", "Take its action off", set(rows, node.id, { action: "" }))
    }
    const heads = pieces.filter((node) => is(node, "page-header"))
    for (const node of heads.slice(1)) mark(node, "A page has one title.", "Make it a heading", update(rows, node.id, () => ({ ...node, use: "piece/text", values: { text: node.values.title, look: "title" } })))
    const alerts = pieces.filter((node) => is(node, "alert"))
    const pressing = ({ values }: Node) => ["default", "warning", "destructive"].indexOf(text(values.look))
    const stays = alerts.toSorted((a, b) => pressing(b) - pressing(a))[0]
    for (const node of alerts) if (node !== stays) mark(node, "Two alerts compete. The more pressing one stays.", "Make it a line of text", update(rows, node.id, () => ({ ...node, use: "piece/text", values: { text: [text(node.values.title), text(node.values.text)].filter(Boolean).join(". "), look: "muted" } })))
    for (const node of pieces) if (is(node, "dialog")) surface(node.rows ?? [], node, true)
    level(lines, inside, false, inside)
  }

  // One set of rows, and those of the cards in it.
  function level(lines: Node[][], inside: boolean, box = false, held = false) {
    let tabs: Node | null = null
    for (const row of lines) {
      const buttons = row.filter((node) => is(node, "button"))
      if (buttons.length > 3) {
        const [, , ...rest] = buttons
        const at = where(rows, rest[0].id)
        const menu: Node = { id: newId(), use: "piece/menu", values: { label: "More", options: rest.map((node) => text(node.values.label)), look: "outline", icon: "more" } }
        if (at) mark(rest[rest.length - 1], "One main action and two others at most.", "Fold the rest in a menu", rest.reduce((left, node) => remove(left, node.id), insert(rows, menu, at)))
      }
      for (const node of row) {
        if (is(node, "tabs")) {
          if (tabs) mark(node, "Two sets of tabs in one place: nobody knows which leads.", "Make it a segmented control", update(rows, node.id, () => ({ ...node, use: "piece/segmented-control", values: { options: list(node.values.options), size: "default" } })))
          tabs ??= node
        }
        if (["input", "textarea", "select", "checkbox", "switch"].some((name) => is(node, name)) && !text(node.values.label).trim()) mark(node, "A field says what it is for.", "Name it", set(rows, node.id, { label: "Name" }))
        if (is(node, "card")) {
          const mine = boxed(node, mood, inside || box)
          if (box && mine) mark(node, "A box in a box. A section inside does the same job.", "Take the inner box off", set(rows, node.id, { look: "default" }))
          else if (box && mood === "site") {
            const at = where(rows, node.id)
            if (at?.holder) mark(node, "A card in a card. What is in it can stand in the outer one.", "Lift it out", within(rows, at.holder, (held) => held.flatMap((held) => (held.some(({ id }) => id === node.id) ? [...(held.length > 1 ? [held.filter(({ id }) => id !== node.id)] : []), ...(node.rows ?? [])] : [held]))))
          }
          level(node.rows ?? [], inside, box || mine, true)
        }
        if (is(node, "dialog") && held) {
          const at = where(rows, node.id)
          if (at) mark(node, "A window opens over the page, never inside something on it.", "Move it to the page", insert(remove(rows, node.id), node, { holder: null, row: remove(rows, node.id).length }))
        }
      }
    }
  }

  surface(rows, null, false)
  return found
}

// The pieces that have gone off the rules.
const strays = ({ rows }: Board) => all(rows).filter(({ off }) => off)

export { breaks, strays }
export type { Break }
