import type { Metadata } from "next"

import { Detail, Part } from "@/app/system/detail"
import { neighbours } from "@/app/system/places"
import { Table } from "@/app/system/table"

import { Inline } from "../inline"
import { checklist, legacyNumbers, ruleAnchor, rules } from "../patterns"
import { tasteRules } from "../taste"

export const metadata: Metadata = {
  title: "Rules",
  description: "How much a screen can carry, where each piece goes, and how it is set.",
}

// The rules, by the numbers the patterns and prompts cite. A link to a rule's
// anchor opens on it, and so does an old #rule-<n> link, on the rule it meant.
const old = (number: number) => Object.entries(legacyNumbers).flatMap(([before, now]) => (now === number ? [`rule-${before}`] : []))

export default function Rules() {
  return (
    <Detail name="Rules" {...neighbours("/patterns/rules")} parts={[{ id: "rules", name: "Rules" }, { id: "checklist", name: "Checklist" }]}>
      <h2 id="rules" className="sr-only">
        Rules
      </h2>
      <Table
        stack
        head={["Number", "Rule", "What it asks", "Check"]}
        widths={[8, 20, 42, 30]}
        rows={[...rules, ...tasteRules].map((rule) => ({
          key: ruleAnchor(rule),
          id: ruleAnchor(rule),
          cells: [
            <span key="number" className="tabular-nums">
              {rule.number <= rules.length && old(rule.number).map((id) => <span key={id} id={id} className="scroll-mt-24" />)}
              {rule.number}
            </span>,
            <span key="title" className="font-strong text-foreground">
              {rule.title}
            </span>,
            <Inline key="rule" text={rule.rule} />,
            <Inline key="check" text={rule.check} />,
          ],
        }))}
      />
      <Part name="Checklist">
        <Table stack head={["Step", "Do"]} widths={[8, 92]} rows={checklist.map((step, index) => ({ key: step, cells: [index + 1, <Inline key="step" text={step} />] }))} />
      </Part>
    </Detail>
  )
}
