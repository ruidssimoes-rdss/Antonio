import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { Board } from "@/app/system/board"
import { neighbours } from "@/app/system/places"

import { boardAt, parts } from "../../boards"
import { getFoundation } from "../../foundations"

export function generateStaticParams() {
  return parts
}

export async function generateMetadata({ params }: PageProps<"/foundations/[slug]/[part]">): Promise<Metadata> {
  const { slug, part } = await params
  const board = boardAt(`${slug}/${part}`)
  const foundation = getFoundation(slug)
  return board && foundation ? { title: `${board.name}, ${foundation.name}`, description: foundation.why } : {}
}

// A part of a foundation: Status, inside Colour.
export default async function FoundationPartPage({ params }: PageProps<"/foundations/[slug]/[part]">) {
  const { slug, part } = await params
  const board = boardAt(`${slug}/${part}`)
  if (!board) notFound()
  return <Board key={`${slug}/${part}`} {...board} {...neighbours(`/foundations/${slug}/${part}`)} />
}
