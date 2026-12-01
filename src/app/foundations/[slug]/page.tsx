import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { addCommand } from "@/app/get-started/install"
import { buildPrompt, codeFile } from "@/app/library/prompt"
import { PieceView } from "@/app/library/piece-view"

import { foundations, getFoundation } from "../foundations"
import { neighbours } from "@/lib/neighbours"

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
export default async function FoundationPage({ params }: PageProps<"/foundations/[slug]">) {
  const foundation = getFoundation((await params).slug)
  if (!foundation) notFound()
  const { name, why, Specimen, code } = foundation
  const { prev, next } = neighbours(foundations, foundation, "/foundations")

  return (
    <PieceView
      previewHref={null}
      file={codeFile(foundation.slug, code)}
      name={name}
      code={code}
      prompt={buildPrompt({ name, use: [why], code })}
      install={addCommand(code)}
      prev={prev}
      next={next}
    >
      <Specimen />
    </PieceView>
  )
}
