import type { Metadata } from "next"

import { Tile } from "@/components/tile"
import { PageScrollProgress } from "@/components/ui/scroll-progress"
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
      <main data-page-content className="mx-auto w-full max-w-(--size-page-gutters) px-6 pt-10 pb-24">
        <h1 className="text-sm font-medium">Foundations</h1>
        <ul className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {foundations.map(({ slug, name, why, Art }) => (
            <li key={slug} className="min-w-0">
              <Tile href={`/foundations/${slug}`} name={name} caption={why}>
                <Art />
              </Tile>
            </li>
          ))}
        </ul>
        <PageScrollProgress />
      </main>
    </PageTransition>
  )
}
