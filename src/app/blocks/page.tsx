import type { Metadata } from "next"

import { PageScrollProgress } from "@/components/ui/scroll-progress"
import { PageTransition } from "@/app/page-transition"

import { blocks } from "./blocks"
import { BlocksGrid } from "./overview"

export const metadata: Metadata = {
  title: "Blocks",
  description: "Ready-made screens built only from António pieces.",
}

// The overview layout: title, the rule in one line, then a tile per block
// with its miniature. No filter yet.
export default function Blocks() {
  const items = blocks.map(({ slug, name, added, updated }) => ({ slug, name, added, updated }))
  return (
    <PageTransition>
      <main data-page-content className="mx-auto w-full max-w-[calc(1280px+3rem)] px-6 pt-10 pb-24">
        <h1 className="text-sm font-medium">Blocks</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Ready-made screens made only from António pieces and tokens, following four habits, so an improved piece flows into every block on its own.
        </p>
        <div className="mt-10">
          <BlocksGrid items={items} />
        </div>
        <PageScrollProgress />
      </main>
    </PageTransition>
  )
}
