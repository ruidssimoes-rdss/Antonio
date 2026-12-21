import type { Metadata } from "next"
import Link from "next/link"

import { ChangeTag } from "@/components/change-tag"
import { BlockMiniature } from "@/app/blocks/overview"
import { Tile, tileGrid } from "@/components/tile"
import { SectionHead, PageIntro } from "@/app/page-intro"
import { PageTransition } from "@/app/page-transition"
import { FoundationsList, FoundationsViewSwitch } from "@/app/foundations/overview-list"

import { patternGroupLines, patternGroups, patterns, rules } from "./patterns"

// The card shows the real screen the pattern's page plays, at rest. A
// worked example has no block of its own, so its card shows the starter
// it is built from.
const worked: Record<string, string> = { "heavy-list": "starter-list", "heavy-record": "starter-detail" }
function coverOf(stage: (typeof patterns)[number]["stage"]) {
  return stage.kind === "block" ? { slug: stage.slug, state: stage.state } : { slug: worked[stage.slug] ?? "starter-list" }
}

export const metadata: Metadata = {
  title: "Patterns",
  description: "How to arrange a block so it holds up: the block, the rules behind it, and a prompt for your agent.",
}

// The index on the page skeleton (rule 13), laid out as Blocks': the quiet
// line, then 40 under it List or Grid. Grid: the groups (Screens, States,
// Flows) 40 apart, each a tile per pattern with a schematic of its screen.
const listGroups = patternGroups.map((group) => ({
  name: group,
  pages: patterns.filter((pattern) => pattern.group === group).map(({ slug, name }) => ({ slug, name })),
}))

export default function Patterns() {
  return (
    <PageTransition>
      <div data-page-content className="w-full max-w-(--size-page)">
        <PageIntro title="Patterns">
          How to arrange a block so it holds up: the block, the rules behind it and a prompt, pinned to{" "}
          <Link href="/patterns/rules" className="text-foreground underline-offset-4 hover:underline">
            the {rules.length} rules
          </Link>
          .
        </PageIntro>
        <FoundationsViewSwitch />
        <div>
          <FoundationsList groups={listGroups} base="/patterns" />
          <div className="flex flex-col gap-16 in-data-[library-view=list]:hidden">
        {patternGroups.map((group) => (
          <section key={group} aria-labelledby={`patterns-${group}`} className="flex flex-col gap-6">
            <SectionHead id={`patterns-${group}`} title={group} count={patterns.filter((pattern) => pattern.group === group).length} line={patternGroupLines[group]} />
            <ul className={tileGrid}>
              {patterns
                .filter((pattern) => pattern.group === group)
                .map((pattern) => (
                  <li key={pattern.slug} className="min-w-0">
                    <Tile
                      href={`/patterns/${pattern.slug}`}
                      name={pattern.name}
                      caption={pattern.caption}
                      tag={<ChangeTag page={`/patterns/${pattern.slug}`} />}
                    >
                      <BlockMiniature {...coverOf(pattern.stage)} />
                    </Tile>
                  </li>
                ))}
            </ul>
          </section>
        ))}
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
