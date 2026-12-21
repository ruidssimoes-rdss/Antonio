import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { add, pieceItem } from "@/app/get-started/install"
import { buildPrompt } from "@/app/library/prompt"
import { related, sourceFiles } from "@/app/system/files"
import { PieceObject } from "@/app/system/piece-object"

import { getPiece, pieces } from "../pieces"
import { importedComponents } from "../props"

export function generateStaticParams() {
  return pieces.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/library/[slug]">): Promise<Metadata> {
  const piece = getPiece((await params).slug)
  return piece ? { title: piece.name, description: piece.description } : {}
}

export default async function PiecePage({ params }: PageProps<"/library/[slug]">) {
  const piece = getPiece((await params).slug)
  if (!piece) notFound()
  const { slug, name, Demo, code, use } = piece
  const item = pieceItem(piece)
  return (
    <PieceObject
      key={slug}
      slug={slug}
      name={name}
      code={code}
      files={sourceFiles(item)}
      command={add([item])}
      prompt={buildPrompt({ name, use, code })}
      components={importedComponents(code)
        .filter(({ file }) => file === item)
        .map(({ component }) => component)}
      related={related("piece", slug)}
    >
      <Demo />
    </PieceObject>
  )
}
