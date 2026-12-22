import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { Board } from "@/app/system/board"
import { OverviewPage } from "@/app/system/overview-page"
import { neighbours, places } from "@/app/system/places"

import { boardAt } from "../boards"
import { foundations, getFoundation } from "../foundations"

// A group's own page: Colour, over Surfaces, Text and the rest.
const groupOf = (slug: string) => places.find(({ href }) => href === `/foundations/${slug}`)

export function generateStaticParams() {
  const groups = places.flatMap(({ href }) => (href.startsWith("/foundations/") ? [href.split("/")[2]] : []))
  return [...new Set([...groups, ...foundations.map(({ slug }) => slug)])].map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/foundations/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const foundation = getFoundation(slug)
  const group = groupOf(slug)
  if (group) return { title: group.name, description: foundation?.why }
  return foundation ? { title: foundation.name, description: foundation.why } : {}
}

export default async function FoundationPage({ params }: PageProps<"/foundations/[slug]">) {
  const { slug } = await params
  if (groupOf(slug)) return <OverviewPage key={slug} href={`/foundations/${slug}`} />
  const board = boardAt(slug)
  if (!board) notFound()
  return <Board key={slug} {...board} {...neighbours(`/foundations/${slug}`)} />
}
