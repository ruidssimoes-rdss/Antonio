import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { buildPrompt } from "@/app/library/prompt"
import { PieceView } from "@/app/library/piece-view"

import { foundations, getFoundation } from "../foundations"

export function generateStaticParams() {
  return foundations.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/foundations/[slug]">): Promise<Metadata> {
  const foundation = getFoundation((await params).slug)
  return foundation ? { title: foundation.name, description: foundation.why } : {}
}

// The foundation before and after this one in the sidebar order, wrapping around.
function neighbour(index: number) {
  const { slug, name } = foundations[(index + foundations.length) % foundations.length]
  return { href: `/foundations/${slug}`, name }
}

export default async function FoundationPage({ params }: PageProps<"/foundations/[slug]">) {
  const foundation = getFoundation((await params).slug)
  if (!foundation) notFound()
  const { name, why, Specimen, code } = foundation
  const index = foundations.indexOf(foundation)

  return (
    <PieceView
      previewHref={null}
      name={name}
      description={why}
      code={code}
      prompt={buildPrompt({ name, use: [why], code })}
      prev={neighbour(index - 1)}
      next={neighbour(index + 1)}
    >
      <Specimen />
    </PieceView>
  )
}
