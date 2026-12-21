import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { add, siteUrl } from "@/app/get-started/install"
import { ScreenView } from "@/app/system/screen"

import { blocks, getBlock } from "../blocks"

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
  const { slug, name, states } = block
  const lines = [
    `Add António's ${name} screen to this app: ${add([slug])}`,
    `Read ${siteUrl.replace("https://www.", "")}/blocks/${slug}.md first.`,
    "Change the data and the words, not the pieces.",
    "Check it on a phone, and in Day and Night.",
  ]
  return <ScreenView key={slug} name={name} src={`/blocks/${slug}/preview`} states={states} view command={add([slug])} prompt={lines.join("\n")} lines={lines} />
}
