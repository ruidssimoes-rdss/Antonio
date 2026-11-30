import type { Metadata } from "next"

import { PageScrollProgress } from "@/components/ui/scroll-progress"
import { PageTransition } from "@/app/page-transition"

import { blockGroups, blocks } from "./blocks"
import { BlocksGrid } from "./overview"

export const metadata: Metadata = {
  title: "Blocks",
  description: "Ready-made screens built only from António pieces.",
}

// What each group holds, in one line under its name.
const groupLines = {
  App: "Screens inside a product.",
  Site: "The parts of a product's site.",
} as const

// The overview layout: title, the rule in one line, then the groups (App,
// then Site), each a tile per block with its miniature. No filter yet.
export default function Blocks() {
  return (
    <PageTransition>
      <main data-page-content className="mx-auto w-full max-w-(--size-page-gutters) px-6 pt-10 pb-24">
        <h1 className="text-sm font-medium">Blocks</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Ready-made screens made only from António pieces and tokens, following four habits, so an improved piece flows into every block on its own.
        </p>
        {blockGroups.map((group) => (
          <section key={group} aria-labelledby={`blocks-${group}`} className="mt-10">
            <h2 id={`blocks-${group}`} className="text-sm font-medium">
              {group}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{groupLines[group]}</p>
            <div className="mt-5">
              <BlocksGrid items={blocks.filter((block) => block.group === group).map(({ slug, name }) => ({ slug, name }))} />
            </div>
          </section>
        ))}
        <PageScrollProgress />
      </main>
    </PageTransition>
  )
}
