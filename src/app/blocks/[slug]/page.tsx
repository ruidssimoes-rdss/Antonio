import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { blocks, getBlock } from "../blocks"
import { blockCode, buildBlockPrompt } from "../prompt"
import { BlockView } from "../stage"

export function generateStaticParams() {
  return blocks.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/blocks/[slug]">): Promise<Metadata> {
  const block = getBlock((await params).slug)
  return block ? { title: block.name, description: block.description } : {}
}

// The block before and after this one in the sidebar order, wrapping around.
function neighbour(index: number) {
  const { slug, name } = blocks[(index + blocks.length) % blocks.length]
  return { href: `/blocks/${slug}`, name }
}

export default async function BlockPage({ params }: PageProps<"/blocks/[slug]">) {
  const block = getBlock((await params).slug)
  if (!block) notFound()
  const index = blocks.indexOf(block)
  const code = blockCode(block)

  return (
    <BlockView
      slug={block.slug}
      name={block.name}
      description={block.description}
      file={block.file.replace(/^src\//, "")}
      code={code}
      prompt={buildBlockPrompt(block, code)}
      prev={neighbour(index - 1)}
      next={neighbour(index + 1)}
    />
  )
}
