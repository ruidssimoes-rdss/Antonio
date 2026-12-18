import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { add } from "@/app/get-started/install"
import { PageActions } from "@/app/site-shell"
import { ArrowRightIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"

import { blocks, getBlock } from "../blocks"
import { blockCode, buildBlockPrompt } from "../prompt"
import { BlockView } from "../stage"
import { neighbours } from "@/lib/neighbours"

export function generateStaticParams() {
  return blocks.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/blocks/[slug]">): Promise<Metadata> {
  const block = getBlock((await params).slug)
  return block ? { title: block.name, description: block.description } : {}
}

// The block before and after this one in the sidebar order, wrapping around.
export default async function BlockPage({ params }: PageProps<"/blocks/[slug]">) {
  const block = getBlock((await params).slug)
  if (!block) notFound()
  const { prev, next } = neighbours(blocks, block, "/blocks")
  const code = blockCode(block)

  // Install sits in the top row; Copy prompt stays in the block's own code
  // header, and the stage stays as it was.
  const prompt = buildBlockPrompt(block, code)
  return (
    <>
      <PageActions install={add([block.slug])} />
      <BlockView
      slug={block.slug}
      name={block.name}
      description={block.description}
      file={block.file.replace(/^src\//, "")}
      code={code}
      prompt={prompt}
      prev={prev}
      next={next}
      action={
        block.slug === "editorial-page" ? (
          <Button variant="secondary" asChild>
            <Link href="/blocks/editorial-page/compose">
              Compose your own page
              <ArrowRightIcon data-icon="inline-end" />
            </Link>
          </Button>
        ) : undefined
      }
    />
    </>
  )
}
