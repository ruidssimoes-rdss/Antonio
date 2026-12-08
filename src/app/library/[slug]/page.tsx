import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { add, addCommand, pieceItem } from "@/app/get-started/install"
import { buildPrompt } from "@/app/library/prompt"
import { PhoneLab } from "../phone-lab"
import { PieceHead, PieceProps } from "../piece-reference"
import { PieceView } from "../piece-view"
import { getPiece, pieces } from "../pieces"
import { neighbours } from "@/lib/neighbours"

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
export default async function PiecePage({ params }: PageProps<"/library/[slug]">) {
  const piece = getPiece((await params).slug)
  if (!piece) notFound()
  const { slug, name, Demo, code, use, description } = piece
  const { prev, next } = neighbours(pieces, piece, "/library")
  const command = add([pieceItem(piece)])

  return (
    <PieceView
      previewHref={`/library/${slug}/preview`}
      file={`${slug}.tsx`}
      name={name}
      code={code}
      prompt={buildPrompt({ name, use, code })}
      install={command}
      head={<PieceHead name={name} description={description} use={use} install={addCommand(code)} code={code} />}
      reference={<PieceProps code={code} />}
      prev={prev}
      next={next}
      intro={piece.description}
      foot={slug === "app-shell" ? <PhoneLab /> : undefined}
      defaultWidth={slug === "app-shell" ? "wide" : undefined}
    >
      <Demo />
    </PieceView>
  )
}
