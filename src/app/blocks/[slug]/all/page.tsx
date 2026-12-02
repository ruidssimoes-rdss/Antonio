import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { RightPanelsReview } from "./review"

// Only Right panels has a review page: /blocks/right-panels/all; any other slug is not found.
export function generateStaticParams() {
  return [{ slug: "right-panels" }]
}

// For review only: out of the nav, the site's Search and search engines.
export const metadata: Metadata = {
  title: "Right panels, every state",
  robots: { index: false, follow: false },
}

export default async function RightPanelsAll({ params }: PageProps<"/blocks/[slug]/all">) {
  if ((await params).slug !== "right-panels") notFound()
  return <RightPanelsReview />
}
