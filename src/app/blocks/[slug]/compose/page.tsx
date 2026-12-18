import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { Composer } from "./composer"

// Only the Editorial page is put together from named sections.
const slug = "editorial-page"

export function generateStaticParams() {
  return [{ slug }]
}

export const metadata: Metadata = {
  title: "Compose an Editorial page",
  description: "Pick the sections a site needs, put them in order, see the page and take its code.",
}

export default async function ComposePage({ params }: PageProps<"/blocks/[slug]/compose">) {
  if ((await params).slug !== slug) notFound()
  return <Composer />
}
