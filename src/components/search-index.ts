import { blocks } from "@/app/blocks/blocks"
import { foundations } from "@/app/foundations/foundations"
import { pieces } from "@/app/library/pieces"
import { behaviours } from "@/app/motion/motion"

// What both Cmd K palettes search: every piece, block, foundation and
// Motion page, names and slugs only. Read on the server, so the demos
// never come along to the browser.
type SearchPiece = { slug: string; name: string }
type SearchIndex = Record<"pieces" | "blocks" | "foundations" | "motion", SearchPiece[]>

const names = (list: SearchPiece[]) => list.map(({ slug, name }) => ({ slug, name }))

function searchIndex(): SearchIndex {
  return { pieces: names(pieces), blocks: names(blocks), foundations: names(foundations), motion: names(behaviours) }
}

export { searchIndex }
export type { SearchIndex, SearchPiece }
