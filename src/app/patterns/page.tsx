import type { Metadata } from "next";
import { Fragment, type ReactNode } from "react";

import { PageTransition } from "@/app/page-transition";

import { Inline } from "./inline";
import { checklist, rules, workedScreens } from "./patterns";
import { RulesReader } from "./rules";
import { PatternStage } from "./stage";

export const metadata: Metadata = {
  title: "Patterns",
  description: "How much a screen can carry, and where each piece goes.",
};

// A section of the 600 column: a 13 heading in the text colour, 24 above
// the content. Text in the column sits 10 in, on the sidebar row's inset.
function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex w-full max-w-150 flex-col gap-6">
      <h2 className="px-2.5 py-1.5 text-sm leading-4">{title}</h2>
      {children}
    </section>
  );
}

// A fact or a rule, on a framed chip: 24 tall, 12 text.
const chip =
  "inline-flex h-6 shrink-0 items-center gap-2 rounded-md border border-border px-2 text-xs text-secondary-foreground";

// Rule numbers as one chip, each number a link that picks its rule.
function RuleChip({ numbers }: { numbers: number[] }) {
  return (
    <span className={chip}>
      <span>
        {numbers.length > 1 ? "Rules " : "Rule "}
        {numbers.map((number, index) => (
          <Fragment key={number}>
            {index > 0 && ", "}
            <a
              href={`#rule-${number}`}
              className="rounded-sm hover:text-foreground"
            >
              {number}
            </a>
          </Fragment>
        ))}
      </span>
    </span>
  );
}

// Patterns: the layer between a piece and a screen. One 600 column, as on
// the Changelog, the breadcrumb in the strip naming the page: the intro and
// two fact chips, the checklist (the same five lines as the agent skill),
// the rules as a list and a reader, then the two heavy screens, each a stage
// the width of the panel and its changes back in the column.
export default function Patterns() {
  return (
    <PageTransition>
      <main
        data-page-content
        className="mx-auto flex w-full max-w-(--size-page) flex-col items-center gap-12 pb-24"
      >
        <h1 className="sr-only">Patterns</h1>

        <div className="flex w-full max-w-150 flex-col gap-6">
          <p className="px-2.5 py-1.5 text-sm leading-4 text-muted-foreground">
            Every piece works on its own. A screen breaks when it carries too
            many of them at the same weight. These rules set how much a screen
            can carry and where each piece goes, with a check you can answer for
            every rule.
          </p>
          <div className="flex flex-wrap gap-1.5 px-2.5">
            <span className={chip}>
              Rules <span className="tabular-nums">{rules.length}</span>
            </span>
            <span className={chip}>
              Worked screens{" "}
              <span className="tabular-nums">{workedScreens.length}</span>
            </span>
          </div>
        </div>

        <Section title="Before you build a screen">
          <ol className="flex flex-col gap-0.5">
            {checklist.map((step) => (
              <li
                key={step}
                className="px-2.5 py-1.5 text-sm leading-4 text-muted-foreground"
              >
                <Inline text={step} />
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Rules">
          <RulesReader rules={rules} />
        </Section>

        {workedScreens.map(({ slug, name, job, before, changes }) => (
          <Fragment key={slug}>
            <Section title={name}>
              <div className="flex flex-col gap-0.5 text-sm text-muted-foreground">
                <p className="px-2.5 py-1.5 leading-4">The job: {job}</p>
                <p className="px-2.5 py-1.5 leading-5">
                  Before: {before} After: the same data and pieces, with the
                  rules applied.
                </p>
              </div>
            </Section>
            <div className="w-full">
              <PatternStage slug={slug} name={name} />
            </div>
            <ol
              aria-label={`${name}: what changed`}
              className="flex w-full max-w-150 flex-col"
            >
              {changes.map(({ rules: numbers, text }, index) => (
                <li
                  key={text}
                  className="flex items-start gap-3 px-2.5 py-3 text-sm leading-5"
                >
                  <span className="w-5 shrink-0 font-mono text-xs leading-5 text-quiet-foreground">
                    {String.fromCharCode(97 + index)}
                  </span>
                  <span className="min-w-0 flex-1">{text}</span>
                  <RuleChip numbers={numbers} />
                </li>
              ))}
            </ol>
          </Fragment>
        ))}
      </main>
    </PageTransition>
  );
}
