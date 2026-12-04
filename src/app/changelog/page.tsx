import { readFileSync } from "node:fs"
import { join } from "node:path"
import { Fragment, type ReactNode } from "react"

import type { Metadata } from "next"

import { PageTransition } from "@/app/page-transition"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Changelog",
  description: "What changed in António, newest first, by release.",
}

type Item = { lead: string; text: string }
type Group = { title: string; items: Item[] }
type Release = { title: string; date: string; intro: string[]; groups: Group[] }

// Text with `code` spans: props, tokens and commands in the mono face.
function Inline({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/)
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("`") && part.endsWith("`") ? (
          <code key={i} className="font-mono text-xs text-foreground">
            {part.slice(1, -1)}
          </code>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}

// A bullet: "- **Piece**: what changed." The bold lead is the piece, so a
// reader can skim the leads alone.
function item(line: string): Item {
  const body = line.replace(/^- /, "")
  const match = body.match(/^\*\*(.+?)\*\*(.*?):\s*(.*)$/)
  if (!match) return { lead: "", text: body }
  return { lead: `${match[1]}${match[2].replace(/\*\*/g, "")}`, text: match[3] }
}

// CHANGELOG.md at the root, read at build time: a release per ## heading,
// its date on the next line, an optional intro, then ### groups (Breaking,
// Added, Changed, Fixed) of "- **Piece**: text" lines. A release with no
// groups lists its bullets under one untitled group.
function readChangelog(): { intro: string; releases: Release[] } {
  const source = readFileSync(join(process.cwd(), "CHANGELOG.md"), "utf8")
  const [head, ...parts] = source.split(/^## /m)
  const intro = head.replace(/^# .*$/m, "").trim()
  const releases = parts.map((part) => {
    const lines = part.split("\n")
    const title = lines[0].trim()
    const release: Release = { title, date: "", intro: [], groups: [] }
    let group: Group | undefined
    for (const raw of lines.slice(1)) {
      const line = raw.trim()
      if (!line) continue
      if (line.startsWith("### ")) {
        group = { title: line.slice(4), items: [] }
        release.groups.push(group)
      } else if (line.startsWith("- ")) {
        if (!group) {
          group = { title: "", items: [] }
          release.groups.push(group)
        }
        group.items.push(item(line))
      } else if (!release.date && /^\d{1,2} \w+ \d{4}$/.test(line)) {
        release.date = line
      } else {
        release.intro.push(line)
      }
    }
    return release
  })
  return { intro, releases }
}

function ReleaseSection({ release }: { release: Release }) {
  const version = release.title.match(/^\d+\.\d+\.\d+$/)
  return (
    <section className="flex min-w-0 flex-col gap-4 md:flex-row md:gap-8">
      <div className="flex shrink-0 items-center gap-2 md:w-40 md:flex-col md:items-start md:self-start">
        {version ? (
          <h2>
            <Badge variant="secondary">{release.title}</Badge>
          </h2>
        ) : (
          <h2 className="text-sm font-medium">{release.title}</h2>
        )}
        {release.date && <p className="text-sm text-muted-foreground">{release.date}</p>}
      </div>
      <div className="flex min-w-0 max-w-prose flex-1 flex-col gap-6">
        {release.intro.map((line) => (
          <p key={line} className="text-sm text-muted-foreground">
            <Inline text={line} />
          </p>
        ))}
        {release.groups.map((group) => (
          <div key={group.title} className="flex flex-col gap-3">
            {group.title && <h3 className="text-xs font-medium text-muted-foreground">{group.title}</h3>}
            <ul className="flex flex-col gap-3">
              {group.items.map((entry, i) => (
                <li key={i} className="text-sm text-muted-foreground">
                  {entry.lead && <span className="text-foreground">{entry.lead}: </span>}
                  <Inline text={entry.text} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function Changelog() {
  const { intro, releases } = readChangelog()
  const sections: ReactNode[] = releases.map((release) => <ReleaseSection key={release.title} release={release} />)
  return (
    <PageTransition>
      <main data-page-content className="mx-auto w-full max-w-(--size-page-gutters) px-6 pt-10 pb-24">
        <h1 className="text-sm font-medium">Changelog</h1>
        {intro && <p className="mt-4 max-w-prose text-sm text-muted-foreground">{intro}</p>}
        <div className="mt-10 flex flex-col gap-12">{sections}</div>
      </main>
    </PageTransition>
  )
}
