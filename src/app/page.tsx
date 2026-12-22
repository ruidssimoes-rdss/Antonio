import type { Metadata } from "next"

import { places } from "@/app/system/places"
import { Wall } from "@/app/system/wall"
import { built } from "@/catalogue"

export const metadata: Metadata = { alternates: { canonical: "/" } }

// Every group's own order, so the wall shows a group as the index lists it.
const kinds = new Map(built.map((item) => [item.path, item.kind]))
const items = places
  .filter(({ section }) => section === "catalogue")
  .flatMap(({ name: group, things }) => things.filter(({ href }) => kinds.has(href)).map(({ href, name, kind, slug }) => ({ href, name, kind, slug, group })))
const packs = places.find(({ name }) => name === "Packs")?.things[0].href ?? "/"

// Home is the wall: every piece, at its real size.
export default function Home() {
  return <Wall items={items} packs={packs} />
}
