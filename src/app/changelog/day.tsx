"use client"

import { Fragment } from "react"

import { ChevronRightIcon } from "@/components/icons"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

type Item = { lead: string; text: string }
type Group = { title: string; items: Item[] }
type Day = { date: string; label: string; version: string; installer: string; groups: Group[] }

// Text with `code` spans (props, tokens and commands in the mono face),
// **bold** names (at 500, like a line's lead) and [links](url).
function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
        if (part.startsWith("`") && part.endsWith("`"))
          return (
            <code key={i} className="font-mono text-xs">
              {part.slice(1, -1)}
            </code>
          )
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4)
          return (
            <span key={i} className="font-medium text-foreground">
              {part.slice(2, -2)}
            </span>
          )
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
        if (link)
          return (
            <a key={i} href={link[2]} className="rounded-xs text-foreground underline decoration-border underline-offset-4 outline-none hover:decoration-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
              {link[1]}
            </a>
          )
        return <Fragment key={i}>{part}</Fragment>
      })}
    </>
  )
}

// One day: a 28 row with the date, the release it shipped in and a
// chevron, opening in place to the installer's version (on a day it was
// published) and its groups, each a heading over one line
// per piece with the piece's name at 500.
function ChangelogDay({ day, defaultOpen }: { day: Day; defaultOpen?: boolean }) {
  return (
    <Collapsible defaultOpen={defaultOpen}>
      <CollapsibleTrigger className="group/day flex h-7 w-full items-center justify-between rounded-md text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-panel-open:text-foreground">
        <time dateTime={day.date}>{day.label}</time>
        <span className="ml-auto flex items-center gap-2">
          {day.version && <span className="tabular-nums">{day.version}</span>}
          <ChevronRightIcon className="size-4 transition-transform duration-quick ease-even group-data-panel-open/day:rotate-90 motion-reduce:transition-none" />
        </span>
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-0.5 pb-4">
        {day.installer && (
          <p className="text-sm text-muted-foreground">
            Installer <code className="font-mono text-xs">antonio-ui@{day.installer}</code> on npm
          </p>
        )}
        <div className="mt-4 flex flex-col gap-4">
          {day.groups.map((group) => (
            <section key={group.title} className="text-sm text-muted-foreground">
              <h3 className="font-medium text-foreground">{group.title}</h3>
              <ul>
                {group.items.map((entry, i) => (
                  <li key={i}>
                    {entry.lead && <span className="font-medium text-foreground">{entry.lead}: </span>}
                    <Inline text={entry.text} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}

export { ChangelogDay }
export type { Day }
