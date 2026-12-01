"use client"

import type { ReactNode } from "react"

import { BlockMiniature } from "@/app/blocks/overview"
import { PieceMiniature } from "@/app/library/miniatures"

// The search preview's pictures that need the browser: a piece's Library
// tile miniature, a block's index frame. The top row loads this file only
// when search first opens, so the miniatures never weigh on a page's first
// load. Anything else gets the fallback.
function SearchPicture({ href, fallback }: { href: string; fallback: ReactNode }) {
  const [, section, slug] = href.split("/")
  if (section === "library" && slug) return <PieceMiniature key={slug} slug={slug} fallback={fallback} />
  if (section === "blocks" && slug) return <BlockMiniature key={slug} slug={slug} />
  return fallback
}

export { SearchPicture }
