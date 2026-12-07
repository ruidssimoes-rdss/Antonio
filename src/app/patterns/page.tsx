import type { Metadata } from "next"
import Link from "next/link"

import { ChangeTag } from "@/components/change-tag"
import { AiSparkleFilledIcon } from "@/components/icons"
import { Tile } from "@/components/tile"
import { PageTransition } from "@/app/page-transition"

import { patternGroupLines, patternGroups, patterns, rules } from "./patterns"
import { Sketch } from "./sketch"

export const metadata: Metadata = {
  title: "Patterns",
  description: "How to arrange a block so it holds up: the block, the rules behind it, and a prompt for your agent.",
}

// The overview, laid out as Blocks': the line, then the groups (Screens,
// States, Flows), each a tile per pattern with a schematic of its screen.
export default function Patterns() {
  return (
    <PageTransition>
      <div data-page-content className="mx-auto w-full max-w-(--size-page)">
        <h1 className="sr-only">Patterns</h1>
        <p className="text-sm text-muted-foreground">
          A block is a screen you install. A pattern is how to arrange one so it holds up: a block, the rules behind it,
          and a prompt for your agent. Screens, states and flows, each with its key choices pinned to{" "}
          <Link href="/patterns/rules" className="text-foreground underline-offset-4 hover:underline">
            the {rules.length} rules
          </Link>
          .
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          <AiSparkleFilledIcon aria-label="Sparkle" className="inline size-3 -translate-y-px text-cobalt" /> marks a
          new pattern; a <span aria-label="dot" role="img" className="inline-block size-1.5 -translate-y-0.5 rounded-full bg-cobalt" />{" "}
          marks one updated recently.
        </p>
        {patternGroups.map((group) => (
          <section key={group} aria-labelledby={`patterns-${group}`} className="mt-10">
            <h2 id={`patterns-${group}`} className="text-sm font-medium">
              {group}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{patternGroupLines[group]}</p>
            <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {patterns
                .filter((pattern) => pattern.group === group)
                .map((pattern) => (
                  <li key={pattern.slug} className="min-w-0">
                    <Tile
                      href={`/patterns/${pattern.slug}`}
                      name={pattern.name}
                      caption={pattern.caption}
                      tag={<ChangeTag page={`/patterns/${pattern.slug}`} />}
                      large
                    >
                      <Sketch kind={pattern.sketch} className="max-w-64 scale-90" />
                    </Tile>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </PageTransition>
  )
}
