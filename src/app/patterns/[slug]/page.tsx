import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { add, siteUrl } from "@/app/get-started/install"
import { neighbours } from "@/app/system/places"
import { ScreenPage } from "@/app/system/screen"

import { getPattern, patterns, promptLines } from "../patterns"

export function generateStaticParams() {
  return patterns.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/patterns/[slug]">): Promise<Metadata> {
  const pattern = getPattern((await params).slug)
  return pattern ? { title: pattern.name, description: pattern.caption } : {}
}

// One pattern: its screen, running, with the prompt that builds it in the
// same box, then what it starts from.
export default async function PatternPage({ params }: PageProps<"/patterns/[slug]">) {
  const pattern = getPattern((await params).slug)
  if (!pattern) notFound()
  const { slug, name, stage, start } = pattern
  return (
    <ScreenPage
      key={slug}
      name={name}
      src={`/${stage.kind === "worked" ? "patterns" : "blocks"}/${stage.slug}/preview`}
      screens={[{ name, state: stage.kind === "block" ? stage.state : undefined, text: promptLines(pattern, siteUrl).join("\n") }]}
      other="Prompt"
      command={add([start])}
      {...neighbours(`/patterns/${slug}`)}
    />
  )
}
