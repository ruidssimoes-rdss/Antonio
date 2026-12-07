import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { getBlock } from "@/app/blocks/blocks"
import { add, siteUrl } from "@/app/get-started/install"
import { pieces } from "@/app/library/pieces"
import { PageActions } from "@/app/site-shell"
import { neighbours } from "@/lib/neighbours"

import { getPattern, patternPrompt, patterns } from "../patterns"
import { PatternView } from "../view"

export function generateStaticParams() {
  return patterns.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/patterns/[slug]">): Promise<Metadata> {
  const pattern = getPattern((await params).slug)
  return pattern ? { title: pattern.name, description: pattern.caption } : {}
}

// One pattern. Install (the block it starts from) sits in the top row; the
// prompt for an agent sits on the page, beside the notes.
export default async function PatternPage({ params }: PageProps<"/patterns/[slug]">) {
  const pattern = getPattern((await params).slug)
  if (!pattern) notFound()
  const { prev, next } = neighbours(patterns, pattern, "/patterns")
  const startName = getBlock(pattern.start)?.name ?? pattern.start
  return (
    <>
      <PageActions install={add([pattern.start])} />
      <PatternView
        slug={pattern.slug}
        name={pattern.name}
        caption={pattern.caption}
        stage={pattern.stage}
        notes={pattern.notes}
        start={pattern.start}
        startName={startName}
        pieces={pattern.pieces.map((slug) => ({ slug, name: pieces.find((piece) => piece.slug === slug)?.name ?? slug }))}
        test={pattern.test}
        prompt={patternPrompt(pattern, siteUrl, startName)}
        prev={prev}
        next={next}
      />
    </>
  )
}
