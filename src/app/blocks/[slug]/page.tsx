import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { add } from "@/app/get-started/install"
import { related } from "@/app/system/files"
import { ScreenObject } from "@/app/system/screen-object"

import { blocks, getBlock } from "../blocks"
import { blockCode, buildBlockPrompt } from "../prompt"

export function generateStaticParams() {
  return blocks.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/blocks/[slug]">): Promise<Metadata> {
  const block = getBlock((await params).slug)
  return block ? { title: block.name, description: block.description } : {}
}

export default async function BlockPage({ params }: PageProps<"/blocks/[slug]">) {
  const block = getBlock((await params).slug)
  if (!block) notFound()
  const code = blockCode(block)
  return (
    <ScreenObject
      key={block.slug}
      slug={block.slug}
      name={block.name}
      states={block.states}
      files={[{ path: block.file.replace(/^src\//, ""), content: code }]}
      command={add([block.slug])}
      prompt={buildBlockPrompt(block, code)}
      related={related("block", block.slug)}
    />
  )
}
