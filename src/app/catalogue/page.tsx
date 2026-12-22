import type { Metadata } from "next"

import { Overview } from "@/app/system/overview"
import { places } from "@/app/system/places"

export const metadata: Metadata = { title: "Catalogue", alternates: { canonical: "/catalogue" } }

const groups = places
  .filter(({ section }) => section === "catalogue")
  .map(({ name, things }) => ({ name, cards: things.map(({ href, name: title, kind, slug }) => ({ href, name: title, kind, slug })) }))

export default function CataloguePage() {
  return <Overview groups={groups} />
}
