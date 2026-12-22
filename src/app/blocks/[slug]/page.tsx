import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { add } from "@/app/get-started/install"
import { sourceFiles } from "@/app/system/files"
import { neighbours } from "@/app/system/places"
import { ScreenPage } from "@/app/system/screen"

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
  const files = sourceFiles(slug)
  const component = /export (?:default )?function (\w+Block)\b|export \{[^}]*?\b(\w+Block)\b/.exec(files.map(({ content }) => content).join("\n"))
  const tag = component?.[1] ?? component?.[2]
  if (!tag) throw new Error(`blocks: no component in the files of ${slug}`)
  const usage = (state?: string) => `import { ${tag} } from "@/components/blocks/${slug}"\n\n<${tag}${state ? ` state="${state}"` : ""} />`
  return (
    <ScreenPage
      key={slug}
      name={name}
      src={`/blocks/${slug}/preview`}
      screens={states ? states.map(({ value, label }, index) => ({ name: label, state: value, text: usage(index ? value : undefined) })) : [{ name, text: usage() }]}
      command={add([slug])}
      files={files}
      {...neighbours(`/blocks/${slug}`)}
    />
  )
}
