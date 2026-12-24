"use client"

import { combinationPictures } from "@/app/library/demos/combinations"
import { PieceMini } from "@/app/library/miniatures"

// A piece Tinker has no settings for, as its own example from the Catalogue.
function Whole({ use }: { use: string }) {
  const [kind, slug] = use.split("/")
  const Combination = kind === "combination" ? combinationPictures[slug] : undefined
  return Combination ? <Combination /> : <PieceMini slug={slug} />
}

export { Whole }
