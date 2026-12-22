import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { add, siteUrl } from "@/app/get-started/install"
import { ScreenView } from "@/app/system/screen"

import { getPattern, patterns, promptLines } from "../patterns"

export function generateStaticParams() {
  return patterns.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/patterns/[slug]">): Promise<Metadata> {
  const pattern = getPattern((await params).slug)
  return pattern ? { title: pattern.name, description: pattern.caption } : {}
}

// One pattern: its screen, running, then what it starts from and its prompt.
export default async function PatternPage({ params }: PageProps<"/patterns/[slug]">) {
  const pattern = getPattern((await params).slug)
  if (!pattern) notFound()
  const { slug, name, stage, start } = pattern
  const lines = promptLines(pattern, siteUrl)
  return (
    <ScreenView
      named
      key={slug}
      name={name}
      src={`/${stage.kind === "worked" ? "patterns" : "blocks"}/${stage.slug}/preview`}
      state={stage.kind === "block" ? stage.state : undefined}
      command={add([start])}
      prompt={lines.join("\n")}
      lines={lines}
    />
  )
}
