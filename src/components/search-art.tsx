import type { ReactNode } from "react"

import { foundations } from "@/app/foundations/foundations"
import { behaviours } from "@/app/motion/motion"

// The Foundations and Motion index drawings, keyed by page, drawn on the
// server for the top row search's preview. They are still drawings, so
// they come as markup with no script of their own.
function searchArt(): Record<string, ReactNode> {
  return Object.fromEntries([
    ...foundations.map(({ slug, Art }) => [`/foundations/${slug}`, <Art key={slug} />]),
    ...behaviours.map(({ slug, Art }) => [`/motion/${slug}`, <Art key={slug} />]),
  ])
}

export { searchArt }
