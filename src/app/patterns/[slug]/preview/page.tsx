import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { workedScreens } from "../../patterns"
import { PatternFrame } from "../../stage"

export function generateStaticParams() {
  return workedScreens.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/patterns/[slug]/preview">): Promise<Metadata> {
  const { slug } = await params
  const found = workedScreens.find((each) => each.slug === slug)
  return found ? { title: `${found.name} preview`, description: found.job } : {}
}

// A worked screen alone, filling the window. The Patterns page shows it in
// a frame; the theme and version come from the frame's address and the
// page's messages.
export default async function PatternPreview({ params }: PageProps<"/patterns/[slug]/preview">) {
  const { slug } = await params
  if (!workedScreens.some((each) => each.slug === slug)) notFound()
  return <PatternFrame slug={slug} />
}
