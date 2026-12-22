import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { add, pieceItem } from "@/app/get-started/install"
import { buildPrompt } from "@/app/library/prompt"
import { sourceFiles } from "@/app/system/files"
import { Example } from "@/app/system/example"
import { PiecePage } from "@/app/system/piece-page"
import { places } from "@/app/system/places"

import examplesData from "../examples.json"
import { getPiece, pieces } from "../pieces"
import { importedComponents } from "../props"

type Examples = Record<string, { known: boolean; examples: { name: string; code: string }[] }>
const examples = examplesData as Examples

// Every piece in the order the list has it.
const order = places.filter(({ section }) => section === "catalogue").flatMap(({ things }) => things.filter(({ kind }) => kind === "piece"))

export function generateStaticParams() {
  return pieces.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/library/[slug]">): Promise<Metadata> {
  const piece = getPiece((await params).slug)
  return piece ? { title: piece.name, description: piece.description } : {}
}

export default async function Page({ params }: PageProps<"/library/[slug]">) {
  const piece = getPiece((await params).slug)
  if (!piece) notFound()
  const { slug, name, Demo, code, use } = piece
  const item = pieceItem(piece)
  const at = order.findIndex((thing) => thing.slug === slug)
  return (
    <PiecePage
      key={slug}
      name={name}
      code={code}
      files={sourceFiles(item)}
      command={add([item])}
      prompt={buildPrompt({ name, use, code })}
      examples={examples[slug]?.examples ?? [{ name: "", code }]}
      components={importedComponents(code)
        .filter(({ file }) => file === item)
        .map(({ component }) => component)}
      previous={order[at - 1]}
      next={order[at + 1]}
    >
      {examples[slug] ? <Demo /> : <Example><Demo /></Example>}
    </PiecePage>
  )
}
