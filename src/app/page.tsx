import type { Metadata } from "next"

import { Overview } from "@/app/system/overview"
import { places } from "@/app/system/places"

export const metadata: Metadata = { alternates: { canonical: "/" } }

const groups = places
  .filter(({ section }) => section === "catalogue")
  .map(({ name, things }) => ({ name, cards: things.map(({ href, name: title, kind, slug }) => ({ href, name: title, kind, slug })) }))

// Home is the Catalogue.
export default function Home() {
  return <Overview groups={groups} />
}
