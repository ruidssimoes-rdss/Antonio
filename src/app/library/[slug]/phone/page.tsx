import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { PhoneFrame } from "../../phone-lab"

// Only App Shell has phone frames: the lab at the foot of its page.
export function generateStaticParams() {
  return [{ slug: "app-shell" }]
}

export const metadata: Metadata = { title: "App Shell phone layout" }

// One phone layout of the lab, filling its frame. The layout and theme come
// from the frame's address (?layout=drawer|tabs|switcher&theme=light|dark).
export default async function PhoneLayoutPage({ params }: PageProps<"/library/[slug]/phone">) {
  if ((await params).slug !== "app-shell") notFound()
  return <PhoneFrame />
}
