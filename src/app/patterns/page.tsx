import type { Metadata } from "next"
import Link from "next/link"

import { ChangeTag } from "@/components/change-tag"
import { AiSparkleFilledIcon } from "@/components/icons"
import { Tile } from "@/components/tile"
import { SectionHead, PageIntro } from "@/app/page-intro"
import { PageTransition } from "@/app/page-transition"
import { FoundationsList, FoundationsViewSwitch } from "@/app/foundations/overview-list"

import { patternGroupLines, patternGroups, patterns, rules } from "./patterns"
import { Sketch } from "./sketch"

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
      <div data-page-content className="mx-auto w-full max-w-(--size-page)">
        <PageIntro title="Patterns">
          A block is a screen you install. A pattern is how to arrange one so it holds up: a block, the rules behind it,
          and a prompt for your agent. Screens, states and flows, each with its key choices pinned to{" "}
          <Link href="/patterns/rules" className="text-foreground underline-offset-4 hover:underline">
            the {rules.length} rules
          </Link>
          .
        </PageIntro>
        <p className="mt-2 max-w-150 text-sm text-muted-foreground">
          <AiSparkleFilledIcon aria-label="Sparkle" className="inline size-3 -translate-y-px text-cobalt" /> marks a
          new pattern; a <span aria-label="dot" role="img" className="inline-block size-1.5 -translate-y-0.5 rounded-full bg-cobalt" />{" "}
          marks one updated recently.
        </p>
        <FoundationsViewSwitch />
        <div className="mt-10">
          <FoundationsList groups={listGroups} base="/patterns" />
          <div className="flex flex-col gap-10 in-data-[library-view=list]:hidden">
        {patternGroups.map((group) => (
          <section key={group} aria-labelledby={`patterns-${group}`} className="flex flex-col gap-3">
            <SectionHead id={`patterns-${group}`} title={group} line={patternGroupLines[group]} />
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
                      <Sketch kind={pattern.sketch} className="max-w-64 scale-90" />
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
