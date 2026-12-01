import type { Metadata } from "next"

import { Tile } from "@/components/tile"
import { PageTransition } from "@/app/page-transition"

import { foundations } from "./foundations"

export const metadata: Metadata = {
  title: "Foundations",
  description: "Colour, type, size and shape in António.",
}

// The index: eleven plates, four columns (three below 1024, two below 640),
// in the Library overview's shell. The plate is inert; one link covers the
// whole tile, so hover and keyboard focus work as on the Library grid.
export default function Foundations() {
  return (
    <PageTransition>
      <div data-page-content className="mx-auto w-full max-w-(--size-page)">
        <h1 className="sr-only">Foundations</h1>
        <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {foundations.map(({ slug, name, why, Art }) => (
            <li key={slug} className="min-w-0">
              <Tile href={`/foundations/${slug}`} name={name} caption={why}>
                <Art />
              </Tile>
            </li>
          ))}
        </ul>
      </div>
    </PageTransition>
  )
}
