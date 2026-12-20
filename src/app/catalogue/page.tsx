import type { Metadata } from "next"
import { Suspense } from "react"

import { PageTransition } from "@/app/page-transition"
import { built, jobs, packs, row } from "@/catalogue"

import { catalogueIcons } from "./icons"
import { Showcase } from "./showcase"
import { CatalogueView } from "./view"

export const metadata: Metadata = {
  title: "Catalogue",
  description: "Every António piece and block, by job, pack and status.",
}

// The page skeleton (rule 13): the filters in the top row, five live
// pieces on cloth cards, then the A to Z index. The filters live in the address, read on the client.
export default function Catalogue() {
  return (
    <PageTransition>
      <div data-page-content className="mx-auto w-full max-w-(--size-page)">
        <Showcase />
        <Suspense>
          <CatalogueView
            rows={built.map(row)}
            jobs={jobs}
            packs={packs}
            icons={catalogueIcons()}
            title="Catalogue"
            line="Every António piece and block, by job, pack and status."
          />
        </Suspense>
      </div>
    </PageTransition>
  )
}
