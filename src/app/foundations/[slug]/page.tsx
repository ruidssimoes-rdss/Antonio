import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { addCommand } from "@/app/get-started/install"
import { buildPrompt } from "@/app/library/prompt"
import { PageTransition } from "@/app/page-transition"
import { DetailHead } from "@/app/page-intro"
import { PageActions } from "@/app/site-shell"

import { foundations, getFoundation } from "../foundations"
import { NeighbourKeys, PageFoot } from "../page-foot"
import { specColumn } from "../spec-list"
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

// One Foundations page: the centred reading column, the page's specimen
// lists (spec-list.tsx), Previous and Next at the foot. Copy prompt and
// Install stay in the top row.
export default async function FoundationRoute({ params }: PageProps<"/foundations/[slug]">) {
  const foundation = getFoundation((await params).slug)
  if (!foundation) notFound()
  const { name, why, Page, code } = foundation
  const { prev, next } = neighbours(foundations, foundation, "/foundations")

  return (
    <PageTransition key={name}>
      <div data-page-content className="flex w-full max-w-(--size-page) flex-col gap-10">
        <DetailHead title={name} className="mb-0">{why}</DetailHead>
        <PageActions prompt={buildPrompt({ name, use: [why], code })} install={addCommand(code)} />
        <NeighbourKeys prev={prev.href} next={next.href} />
        <div className={specColumn}>
          <Page />
          <PageFoot prev={prev} next={next} />
        </div>
      </div>
    </PageTransition>
  )
}
