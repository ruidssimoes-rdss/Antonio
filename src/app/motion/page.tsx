import type { Metadata } from "next"

import { Tile } from "@/components/tile"
import { PageScrollProgress } from "@/components/ui/scroll-progress"
import { PageTransition } from "@/app/page-transition"

import { behaviours } from "./motion"

export const metadata: Metadata = {
  title: "Motion",
  description: "Curves, springs and timings in António.",
}

// The index, in the Foundations overview's layout: a plate per page, four
// columns (three below 1024, two below 640), each a still drawing. Nothing
// moves on load or hover. One link covers the whole tile.
export default function Motion() {
  return (
    <PageTransition>
      <main data-page-content className="mx-auto w-full max-w-(--size-page-gutters) px-6 pt-10 pb-24">
        <h1 className="text-sm font-medium">Motion</h1>
        <ul className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {behaviours.map(({ slug, name, why, Art }) => (
            <li key={slug} className="min-w-0">
              <Tile href={`/motion/${slug}`} name={name} caption={why}>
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
