import type { Metadata } from "next"
import type { ReactNode } from "react"

import { PageTransition } from "@/app/page-transition"
import { SectionHead } from "@/app/page-intro"

import { Inline } from "../inline"
import { checklist, patternsFor, rules } from "../patterns"
import { RulesReader } from "../rules"

export const metadata: Metadata = {
  title: "Rules",
  description: "How much a screen can carry, and where each piece goes.",
}

// A section of the 600 column on the gutter: the site's section head, 12
// above the content.
function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex w-full max-w-150 flex-col gap-3">
      <SectionHead title={title} />
      {children}
    </section>
  )
}

// The rules: one 600 column on the gutter, as on the Changelog, the
// breadcrumb in the strip naming the page: the intro, the checklist (the same six lines as
// the agent skill), then the rules as a list and a reader, each with its
// check and the patterns that follow it.
export default function Rules() {
  const usedIn = Object.fromEntries(
    rules.map(({ number }) => [number, patternsFor(number).map(({ slug, name }) => ({ href: `/patterns/${slug}`, name }))])
  )
  return (
    <PageTransition>
      <main data-page-content className="flex w-full max-w-150 flex-col gap-10 pb-24">
        <h1 className="sr-only">Rules</h1>
        <p data-slot="page-intro" className="text-sm text-muted-foreground">
          Every piece works on its own. A screen breaks when it carries too many of them at the same weight. These rules set
          what a screen can carry and where each piece goes, each with a concrete check.
        </p>

        <Section title="Before you build a screen">
          <ol className="flex flex-col gap-0.5">
            {checklist.map((step) => (
              <li key={step} className="py-1.5 text-sm text-muted-foreground">
                <Inline text={step} />
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Rules">
          <RulesReader rules={rules} usedIn={usedIn} />
        </Section>
      </main>
    </PageTransition>
  )
}
