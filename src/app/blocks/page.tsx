import type { Metadata } from "next"
import Link from "next/link"

import { PageTransition } from "@/app/page-transition"

import { blockGroups, blocks } from "./blocks"
import { BlocksGrid } from "./overview"

export const metadata: Metadata = {
  title: "Blocks",
  description: "Ready-made screens built only from António pieces.",
}

// What each group holds, in one line under its name.
const groupLines = {
  Starters: "Bare screens to start a new app from.",
  App: "Screens inside a product.",
  Workflows: "Steps that check, confirm or approve work.",
  Site: "The parts of a product's site.",
} as const

// The overview layout: title, the rule in one line, then the groups
// (Starters, App, Workflows, Site), each a tile per block with its miniature. No filter yet.
export default function Blocks() {
  return (
    <PageTransition>
      <div data-page-content className="mx-auto w-full max-w-(--size-page)">
        <h1 className="sr-only">Blocks</h1>
        <p className="text-sm text-muted-foreground">
          Ready-made screens built only from António pieces and tokens. Improve a piece and every block picks it up.{" "}
          <Link href="/patterns" className="text-foreground underline-offset-4 hover:underline">
            Patterns
          </Link>{" "}
          show how to arrange them so they hold up.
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
      </div>
    </PageTransition>
  )
}
