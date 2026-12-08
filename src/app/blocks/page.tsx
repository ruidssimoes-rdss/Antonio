import type { Metadata } from "next"
import Link from "next/link"

import { SectionHead, PageIntro } from "@/app/page-intro"
import { PageTransition } from "@/app/page-transition"
import { FoundationsList, FoundationsViewSwitch } from "@/app/foundations/overview-list"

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

// The index on the page skeleton (rule 13): the quiet line, then 40 under it
// List or Grid. Grid: the groups (Starters, App, Workflows, Site) 40 apart,
// each a tile per block with its miniature and its line.
const listGroups = blockGroups.map((group) => ({
  name: group,
  pages: blocks.filter((block) => block.group === group).map(({ slug, name }) => ({ slug, name })),
}))

export default function Blocks() {
  return (
    <PageTransition>
      <div data-page-content className="mx-auto w-full max-w-(--size-page)">
        <PageIntro title="Blocks">
          Ready-made screens built only from António pieces and tokens. Improve a piece and every block picks it up.{" "}
          <Link href="/patterns" className="text-foreground underline-offset-4 hover:underline">
            Patterns
          </Link>{" "}
          show how to arrange them so they hold up.
        </PageIntro>
        <FoundationsViewSwitch />
        <div className="mt-10">
          <FoundationsList groups={listGroups} base="/blocks" />
          <div className="flex flex-col gap-10 in-data-[library-view=list]:hidden">
            {blockGroups.map((group) => (
              <section key={group} aria-labelledby={`blocks-${group}`} className="flex flex-col gap-3">
                <SectionHead id={`blocks-${group}`} title={group} line={groupLines[group]} />
                <BlocksGrid
                  items={blocks
                    .filter((block) => block.group === group)
                    .map(({ slug, name, description }) => ({ slug, name, description }))}
                />
              </section>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
