import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { buildPrompt } from "@/app/library/prompt"
import { CardLab } from "../card-lab"
import { PhoneLab } from "../phone-lab"
import { PieceView } from "../piece-view"
import { getPiece, pieces } from "../pieces"

export function generateStaticParams() {
  return pieces.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/library/[slug]">): Promise<Metadata> {
  const piece = getPiece((await params).slug)
  return piece ? { title: piece.name, description: piece.description } : {}
}

// The piece before and after this one in the sidebar order, wrapping around.
function neighbour(index: number) {
  const { slug, name } = pieces[(index + pieces.length) % pieces.length]
  return { href: `/library/${slug}`, name }
}

export default async function PiecePage({ params }: PageProps<"/library/[slug]">) {
  const piece = getPiece((await params).slug)
  if (!piece) notFound()
  const { slug, name, description, Demo, code, use } = piece
  const index = pieces.indexOf(piece)

  return (
    <PieceView
      previewHref={`/library/${slug}/preview`}
      name={name}
      description={description}
      code={code}
      prompt={buildPrompt({ name, use, code })}
      prev={neighbour(index - 1)}
      next={neighbour(index + 1)}
      foot={slug === "card" ? <CardLab /> : slug === "app-shell" ? <PhoneLab /> : undefined}
    >
      <Demo />
    </PieceView>
  )
}
