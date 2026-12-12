import type { Metadata } from "next"

import { ChangeTag } from "@/components/change-tag"
import { Tile } from "@/components/tile"
import { PageIntro } from "@/app/page-intro"
import { PageTransition } from "@/app/page-transition"

import { foundationGroups, foundations } from "./foundations"
import { FoundationsList, FoundationsViewSwitch } from "./overview-list"

export const metadata: Metadata = {
  title: "Foundations",
  description: "Colour, type, size and shape in António.",
}

// The index, in the Library overview's shell, with its Grid or List switch.
// Grid: twelve plates, four columns (three below 1024, two below 640); the
// plate is inert and one link covers the whole tile. List: the pages by
// layer, Visual, Geometry and Interaction.
export default function Foundations() {
  const groups = foundationGroups.map((name) => ({
    name,
    pages: foundations.filter(({ group }) => group === name).map(({ slug, name: page }) => ({ slug, name: page })),
  }))
  return (
    <PageTransition>
      <div data-page-content className="mx-auto w-full max-w-(--size-page)">
        <PageIntro title="Foundations">The tokens every piece is drawn from: colour, type, size, shape and how they behave.</PageIntro>
        <FoundationsViewSwitch />
        <div>
          <FoundationsList groups={groups} />
          <ul className="grid grid-cols-2 gap-5 in-data-[library-view=list]:hidden sm:grid-cols-3 lg:grid-cols-4">
            {foundations.map(({ slug, name, why, Art }) => (
              <li key={slug} className="min-w-0">
                <Tile href={`/foundations/${slug}`} name={name} caption={why} tag={<ChangeTag page={`/foundations/${slug}`} />}>
                  <Art />
                </Tile>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </PageTransition>
  )
}
