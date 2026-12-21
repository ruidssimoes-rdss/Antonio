import type { Metadata } from "next"

import { ChangeTag } from "@/components/change-tag"
import { Tile, tileGrid } from "@/components/tile"
import { PageIntro } from "@/app/page-intro"
import { PageTransition } from "@/app/page-transition"

import { FoundationsList, FoundationsViewSwitch } from "@/app/foundations/overview-list"

import { behaviours, motionGroups } from "./motion"
import { cn } from "cn"

export const metadata: Metadata = {
  title: "Motion",
  description: "Curves, springs and timings in António.",
}

// The index, as the Foundations overview, with its Grid or List switch.
// Grid: a plate per page, four columns (three below 1024, two below 640),
// each a still drawing; one link covers the whole tile. List: the pages by
// group, in the sidebar's order.
export default function Motion() {
  const groups = motionGroups.map((name) => ({
    name,
    pages: behaviours.filter(({ group }) => group === name).map(({ slug, name: page }) => ({ slug, name: page })),
  }))
  return (
    <PageTransition>
      <div data-page-content className="mx-auto w-full max-w-(--size-page)">
        <PageIntro title="Motion">How António moves: the curves, springs and timings every piece shares.</PageIntro>
        <FoundationsViewSwitch />
        <div>
          <FoundationsList groups={groups} base="/motion" />
          <ul className={cn(tileGrid, "in-data-[library-view=list]:hidden")}>
            {behaviours.map(({ slug, name, why, Art }) => (
              <li key={slug} className="min-w-0">
                <Tile href={`/motion/${slug}`} name={name} caption={why} tag={<ChangeTag page={`/motion/${slug}`} />}>
                  {/* The plates are drawn small; at 1.5 they fill the well. */}
                  <div className="scale-150">
                    <Art />
                  </div>
                </Tile>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </PageTransition>
  )
}
