import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { rowStack } from "../../demos/row"
import { getPiece, pieces } from "../../pieces"

export function generateStaticParams() {
  return pieces.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/library/[slug]/preview">): Promise<Metadata> {
  const piece = getPiece((await params).slug)
  return piece ? { title: `${piece.name} preview`, description: piece.description } : {}
}

// The demo alone, centred on the page: no top bar, no sidebar.
export default async function PiecePreview({ params }: PageProps<"/library/[slug]/preview">) {
  const piece = getPiece((await params).slug)
  if (!piece) notFound()
  const { Demo } = piece

  return (
    <main className="flex min-h-dvh items-center justify-center bg-background p-10">
      <div className={`flex w-full max-w-[652px] flex-col gap-6 ${rowStack}`}>
        <Demo />
      </div>
    </main>
  )
}
