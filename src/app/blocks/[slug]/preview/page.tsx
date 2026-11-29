import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { blocks, getBlock } from "../../blocks"
import { BlockFrame } from "../../stage"

export function generateStaticParams() {
  return blocks.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/blocks/[slug]/preview">): Promise<Metadata> {
  const block = getBlock((await params).slug)
  return block ? { title: `${block.name} preview`, description: block.description } : {}
}

// The block alone, filling the window: no top bar, no sidebar. The block
// page shows it in a frame; the theme and state come from the frame's
// address and the page's messages.
export default async function BlockPreview({ params }: PageProps<"/blocks/[slug]/preview">) {
  const block = getBlock((await params).slug)
  if (!block) notFound()
  return <BlockFrame slug={block.slug} />
}
