import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { addCommand } from "@/app/get-started/install"
import { buildPrompt } from "@/app/library/prompt"
import { PageTransition } from "@/app/page-transition"
import { PageActions } from "@/app/site-shell"

import { foundations, getFoundation } from "../foundations"
import { FoundationPage, PageFoot, PageHead } from "../page-parts"
import { NeighbourKeys } from "../page-marks"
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

// One Foundations page (Batch 34): the page's column from the top of the
// panel, no stage and no tiles. A rebuilt page (Page) draws its own head and
// sections with the parts in page-parts.tsx; a page not rebuilt yet shows
// its title and line over the old specimen. Previous and Next at the foot.
// Copy prompt and Install stay in the top row. The 16 on top puts the title
// where the frames draw it, 138 down at 1440.
export default async function FoundationRoute({ params }: PageProps<"/foundations/[slug]">) {
  const foundation = getFoundation((await params).slug)
  if (!foundation) notFound()
  const { name, why, Page, Specimen, code } = foundation
  const { prev, next } = neighbours(foundations, foundation, "/foundations")

  return (
    <PageTransition key={name}>
      <div data-page-content className="mx-auto flex w-full max-w-(--size-page) flex-col gap-10 pt-4">
        <PageActions prompt={buildPrompt({ name, use: [why], code })} install={addCommand(code)} />
        <NeighbourKeys prev={prev.href} next={next.href} />
        {Page ? (
          <Page />
        ) : (
          <FoundationPage>
            <PageHead title={name} intro={why} />
            <Specimen />
          </FoundationPage>
        )}
        <PageFoot prev={prev} next={next} />
      </div>
    </PageTransition>
  )
}
