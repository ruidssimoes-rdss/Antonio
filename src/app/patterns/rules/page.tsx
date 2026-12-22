import type { Metadata } from "next"
import Link from "next/link"

import { Board, type BoardTile } from "@/app/system/board"

import { Inline } from "../inline"
import { checklist, legacyNumbers, patternsFor, ruleAnchor, rules } from "../patterns"
import { tasteRules } from "../taste"

export const metadata: Metadata = {
  title: "Rules",
  description: "How much a screen can carry, where each piece goes, and how it is set.",
}

const list = (
  <ol className="flex flex-col gap-3 text-sm leading-5">
    {checklist.map((step) => (
      <li key={step}>
        <Inline text={step} />
      </li>
    ))}
  </ol>
)

// The rules, a tile each, by the numbers the patterns and prompts cite: the
// picked one reads in the panel. A link to a rule's anchor opens it, and so
// does an old #rule-<n> link, on the rule it meant.
export default function Rules() {
  const all = [...rules, ...tasteRules]
  const tiles = all.map((rule): BoardTile => {
    const used = rule.number > rules.length ? [] : patternsFor(rule.number)
    return {
      key: ruleAnchor(rule),
      name: rule.title,
      body: <span className="mt-1 mr-auto mb-auto text-xs text-faint tabular-nums">{rule.number}</span>,
      pages: [
        {
          value: "rule",
          label: "Rule",
          copy: `${rule.title}\n\n${rule.rule}\n\nCheck: ${rule.check}`,
          body: (
            <div className="flex flex-col gap-4 text-sm leading-5">
              <h2 className="hidden font-medium wide:block">{rule.title}</h2>
              <p>
                <Inline text={rule.rule} />
              </p>
              <p className="border-t border-border pt-4 text-muted-foreground">{rule.check}</p>
              {used.length > 0 && (
                <p className="flex flex-wrap gap-x-3 gap-y-1 border-t border-border pt-4">
                  {used.map(({ slug, name }) => (
                    <Link key={slug} href={`/patterns/${slug}`} className="flex min-h-6 items-center rounded-xs underline-offset-4 pointer-coarse:min-h-11 outline-none hover:underline focus-visible:outline-(length:--size-focus) focus-visible:outline-ring focus-visible:outline-solid">
                      {name}
                    </Link>
                  ))}
                </p>
              )}
            </div>
          ),
        },
        { value: "checklist", label: "Checklist", copy: checklist.join("\n"), body: list },
      ],
    }
  })
  const hashes = Object.fromEntries([
    ...all.map((rule) => [ruleAnchor(rule), ruleAnchor(rule)]),
    ...Object.entries(legacyNumbers).flatMap(([old, now]) => {
      const rule = rules.find(({ number }) => number === now)
      return rule ? [[`rule-${old}`, ruleAnchor(rule)]] : []
    }),
  ])
  return <Board name="Rules" tiles={tiles} hashes={hashes} />
}
