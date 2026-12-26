import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { add, pieceItem } from "@/app/get-started/install"
import { sourceFiles } from "@/app/system/files"
import { Example } from "@/app/system/example"
import { PiecePage } from "@/app/system/piece-page"
import { neighbours } from "@/app/system/places"
import { itemOf } from "@/catalogue/item-files"

import examplesData from "../examples.json"
import { getPiece, pieces } from "../pieces"
import { importedComponents } from "../props"

type Examples = Record<string, { known: boolean; examples: { name: string; code: string }[] }>
const examples = examplesData as Examples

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
  const { slug, name, Demo, code } = piece
  const item = pieceItem(piece)
  return (
    <PiecePage
      key={slug}
      slug={slug}
      name={name}
      code={code}
      files={sourceFiles(item)}
      command={add([item])}
      examples={examples[slug]?.examples ?? [{ name: "", code }]}
      components={importedComponents(code)
        .filter(({ file }) => itemOf(file) === item)
        .map(({ component }) => component)}
      {...neighbours(`/library/${slug}`)}
    >
      {examples[slug] ? <Demo /> : <Example><Demo /></Example>}
    </PiecePage>
  )
}
