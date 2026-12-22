import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { Board } from "@/app/system/board"
import { neighbours } from "@/app/system/places"

import { boardAt } from "../boards"
import { foundations, getFoundation } from "../foundations"

export function generateStaticParams() {
  return foundations.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/foundations/[slug]">): Promise<Metadata> {
  const foundation = getFoundation((await params).slug)
  return foundation ? { title: foundation.name, description: foundation.why } : {}
}

export default async function FoundationPage({ params }: PageProps<"/foundations/[slug]">) {
  const { slug } = await params
  const board = boardAt(slug)
  if (!board) notFound()
  return <Board key={slug} {...board} {...neighbours(`/foundations/${slug}`)} />
}
