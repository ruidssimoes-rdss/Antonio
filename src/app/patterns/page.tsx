import type { Metadata } from "next"
import { Fragment, type ReactNode } from "react"
import { cn } from "cn"

import { PageTransition } from "@/app/page-transition"
import { Lead, PageHead, Section } from "@/app/foundations/page-parts"

import { checklist, rules, workedScreens } from "./patterns"
import { PatternStage } from "./stage"

export const metadata: Metadata = {
  title: "Patterns",
  description: "How much a screen can carry, and where each piece goes.",
}

// Text with `code` in it: the backticked parts in mono.
function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split("`").map((part, index) =>
        index % 2 === 1 ? (
          <code key={index} className="font-mono text-xs">
            {part}
          </code>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        )
      )}
    </>
  )
}

// A numbered row, as on the Foundations pages: a rule on top of the list and
// under each row, a mono 12 quiet number in a 24 column, the text beside it.
function Row({ mark, id, pair = false, children }: { mark: string; id?: string; pair?: boolean; children: ReactNode }) {
  return (
    <li id={id} className={cn("grid scroll-mt-16 grid-cols-[--spacing(6)_minmax(0,1fr)] items-baseline gap-x-2 border-b border-border py-3 first:border-t", pair && "md:nth-2:border-t")}>
      <span className="font-mono text-xs text-muted-foreground">{mark}</span>
      <div className="flex min-w-0 flex-col gap-1 text-sm leading-5">{children}</div>
    </li>
  )
}

// Rule numbers as links to their rule.
function RuleLinks({ numbers }: { numbers: number[] }) {
  return (
    <span className="text-muted-foreground">
      {numbers.length > 1 ? "Rules " : "Rule "}
      {numbers.map((number, index) => (
        <Fragment key={number}>
          {index > 0 && (index === numbers.length - 1 ? " and " : ", ")}
          <a href={`#rule-${number}`} className="rounded-sm underline decoration-border underline-offset-2 hover:text-foreground">
            {number}
          </a>
        </Fragment>
      ))}
    </span>
  )
}

// Patterns: the layer between a piece and a screen. Piece pages say how one
// thing looks; this page says how many things a screen can carry and where
// each goes. The checklist first (the same five lines as the agent skill),
// then the rules, each with its check, then two heavy screens built twice
// from the same data and pieces, before and after the rules, each change
// pointing at its rule.
export default function Patterns() {
  return (
    <PageTransition>
      <div data-page-content className="mx-auto flex w-full max-w-(--size-page) flex-col gap-10 pt-4">
        <PageHead
          title="Patterns"
          intro="Every piece works on its own. A screen breaks when it carries too many of them at the same weight. These rules set how much a screen can carry and where each piece goes, with a check you can answer for every rule."
          facts={[
            { label: "Rules", value: rules.length },
            { label: "Worked screens", value: workedScreens.length },
          ]}
        />

        <Section title="Before you build a screen" caption="The same five steps the agent skill follows.">
          <ol className="flex flex-col">
            {checklist.map((step, index) => (
              <Row key={step} mark={String(index + 1)}>
                <span>
                  <Inline text={step} />
                </span>
              </Row>
            ))}
          </ol>
        </Section>

        <Section title="Rules" caption="Each rule has a check: a number, or a yes or no.">
          <ol className="grid gap-x-6 md:grid-cols-2">
            {rules.map(({ number, title, rule, check }) => (
              <Row key={number} id={`rule-${number}`} mark={String(number)} pair>
                <span className="font-medium">{title}</span>
                <span className="text-muted-foreground">
                  <Inline text={rule} />
                </span>
                <span>
                  <span className="text-muted-foreground">Check: </span>
                  {check}
                </span>
              </Row>
            ))}
          </ol>
        </Section>

        {workedScreens.map(({ slug, name, job, before, changes }) => (
          <Section key={slug} title={name} caption={`The job: ${job}`}>
            <Lead>Before: {before} After: the same data and pieces, with the rules applied.</Lead>
            <PatternStage slug={slug} name={name} />
            <ol className="grid gap-x-6 md:grid-cols-2">
              {changes.map(({ rules: numbers, text }, index) => (
                <Row key={text} mark={String.fromCharCode(97 + index)} pair>
                  <span>{text}</span>
                  <RuleLinks numbers={numbers} />
                </Row>
              ))}
            </ol>
          </Section>
        ))}
      </div>
    </PageTransition>
  )
}
