import type { ReactNode } from "react"

import { blocks } from "@/app/blocks/blocks"
import { pieces } from "@/app/library/pieces"

// Each piece's and block's icon, drawn on the server for the tiles that have
// no live miniature.
function catalogueIcons(): Record<string, ReactNode> {
  return Object.fromEntries([
    ...pieces.map(({ slug, icon: Icon }) => [`piece/${slug}`, <Icon key={slug} />]),
    ...blocks.map(({ slug, icon: Icon }) => [`block/${slug}`, <Icon key={slug} />]),
  ])
}

export { catalogueIcons }
