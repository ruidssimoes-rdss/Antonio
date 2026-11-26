import { Clock, inkGround, int, random, type Program } from "./lib"

// Quadtree squares, light on ink, from quarter tiles down to specks.
// Alive: squares keep dividing into four and folding back together.
export default function quadtree(seed: number): Program {
  const r = random(seed)
  type Node = { x: number; y: number; s: number; on: boolean; kids: Node[] | null; born: number }
  // The starting squares are born in the past, so they show full size.
  let time = -10
  const clock = new Clock(0.09)
  const minSize = 1 / 64

  // Big squares are mostly light; the finest specks are mostly ink.
  function node(x: number, y: number, s: number): Node {
    const p = s >= 0.25 ? 0.55 : s >= 0.125 ? 0.6 : s >= 1 / 16 ? 0.5 : 0.36
    return { x, y, s, on: r() < p, kids: null, born: time }
  }

  function split(nd: Node) {
    const h = nd.s / 2
    nd.kids = [node(nd.x, nd.y, h), node(nd.x + h, nd.y, h), node(nd.x, nd.y + h, h), node(nd.x + h, nd.y + h, h)]
  }

  function grow(nd: Node, depth: number) {
    if (nd.s <= minSize) return
    // Always down to a 4 by 4 grid; half of those divide, and once a
    // square divides small, it tends to keep going into fine specks.
    const p = depth < 2 ? 1 : depth === 2 ? 0.55 : depth === 3 ? 0.45 : 0.72
    if (r() < p) {
      split(nd)
      for (const k of nd.kids ?? []) grow(k, depth + 1)
    }
  }

  const root = node(0, 0, 1)
  grow(root, 0)
  time = 0

  function leaves(nd: Node, out: Node[]) {
    if (nd.kids) for (const k of nd.kids) leaves(k, out)
    else out.push(nd)
    return out
  }

  // Keeps the count of squares near where it started.
  const limit = leaves(root, []).length + 40

  // Parents whose children are all leaves, below the fixed 4 by 4 level.
  function folds(nd: Node, out: Node[]) {
    if (!nd.kids) return out
    if (nd.s < 0.25 && nd.kids.every((k) => !k.kids)) out.push(nd)
    for (const k of nd.kids) folds(k, out)
    return out
  }

  return {
    step(dt) {
      time += dt
      for (let t = clock.ticks(dt); t > 0; t--) {
        const all = leaves(root, [])
        if (all.length < limit && r() < 0.6) {
          const options = all.filter((l) => l.s > minSize && l.on)
          if (options.length) {
            const l = options[int(r, options.length)]
            split(l)
            for (const k of l.kids ?? []) k.born = time
          }
        } else {
          const options = folds(root, [])
          if (options.length) {
            const f = options[int(r, options.length)]
            f.kids = null
            f.on = r() < 0.7
            f.born = time
          }
        }
      }
    },
    draw(ctx) {
      inkGround(ctx)
      ctx.beginPath()
      for (const l of leaves(root, [])) {
        if (!l.on) continue
        const grow = Math.min(1, (time - l.born) / 0.5)
        const e = grow * grow * (3 - 2 * grow)
        const gap = Math.max(0.0028, l.s * 0.04)
        const size = (l.s - gap * 2) * e
        if (size <= 0) continue
        ctx.rect(l.x + (l.s - size) / 2, l.y + (l.s - size) / 2, size, size)
      }
      ctx.fill()
    },
  }
}
