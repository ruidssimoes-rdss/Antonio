import { readFileSync } from "node:fs"
import { join } from "node:path"

import type { Metadata } from "next"

import { PageTransition } from "@/app/page-transition"
import { Badge } from "@/components/ui/badge"

import { Entry } from "./entry"

export const metadata: Metadata = {
  title: "Changelog",
  description: "Every change to António, newest first, on the day it shipped.",
}

type Change = { lead: string; stop: string; rest: string }
type Day = { date: string; release?: string; changes: Change[] }

const months: Record<string, string> = {
  Jan: "January",
  Feb: "February",
  Mar: "March",
  Apr: "April",
  May: "May",
  Jun: "June",
  Jul: "July",
  Aug: "August",
  Sep: "September",
  Oct: "October",
  Nov: "November",
  Dec: "December",
}

// A line's lead: its words up to the first colon, full stop or semicolon
// outside brackets, so a reader can skim the leads alone. A batch number in
// front is the working log's own counter and stays out of the lead.
function split(text: string): Change {
  const body = text.replace(/^Batch \w+( Parts? [\w ]+?)?(, marks)?[:,] /, (prefix) => (prefix.includes("marks") ? "Marks: " : ""))
    .replace(/^./, (first) => first.toUpperCase())
  let depth = 0
  for (let i = 0; i < body.length - 1; i++) {
    const char = body[i]
    if (char === "(") depth++
    else if (char === ")") depth = Math.max(0, depth - 1)
    else if (depth === 0 && ":.;".includes(char) && body[i + 1] === " ") {
      return { lead: body.slice(0, i), stop: char === ";" ? ":" : char, rest: body.slice(i + 2).trim() }
    }
  }
  return { lead: body.replace(/\.$/, ""), stop: "", rest: "" }
}

// CHANGELOG.md at the root, read at build time: one line a change, newest
// first, each opening with its day ("4 Dec 2026. "). Lines of one day sit
// together; a day with a "Release x.y.z" line carries that version. The
// working log's pointers to its own reports (docs/briefs) are left out:
// they live in the repo, not on the site.
function readChangelog() {
  const source = readFileSync(join(process.cwd(), "CHANGELOG.md"), "utf8")
  const days: Day[] = []
  for (const line of source.split("\n")) {
    const match = line.match(/^(\d{1,2}) (\w{3}) (\d{4})\. (.+)$/)
    if (!match) continue
    const [, day, month, year, raw] = match
    if (/^Batch \w+ report in docs\/briefs\//.test(raw)) continue
    const text = raw.replace(/\s*Reports? (is |are )?in docs\/briefs\/[^\s]+?\.md\.?/g, "").trim()
    const date = `${day} ${months[month] ?? month} ${year}`
    let current = days.at(-1)
    if (current?.date !== date) {
      current = { date, changes: [] }
      days.push(current)
    }
    const release = text.match(/^Release (\d+\.\d+\.\d+)/)
    if (release) current.release ??= release[1]
    current.changes.push(split(text))
  }
  return days
}

function DayList({ days }: { days: Day[] }) {
  return (
    <div className="flex flex-col gap-12">
      {days.map((day) => (
        <section key={day.date} className="flex min-w-0 flex-col gap-4 md:flex-row md:gap-8">
          <div className="flex shrink-0 items-center gap-2 md:w-40 md:flex-col md:items-start md:self-start">
            <h3 className="text-sm font-medium">{day.date}</h3>
            {day.release && <Badge variant="secondary">{day.release}</Badge>}
          </div>
          <ul className="flex min-w-0 flex-1 flex-col gap-4">
            {day.changes.map((change, i) => (
              <Entry key={i} {...change} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

export default function Changelog() {
  const days = readChangelog()
  const first = days.findIndex((day) => day.release === "1.0.0")
  const released = first === -1 ? days : days.slice(0, first + 1)
  const before = first === -1 ? [] : days.slice(first + 1)
  return (
    <PageTransition>
      <main data-page-content className="mx-auto w-full max-w-(--size-page-gutters) px-6 pt-10 pb-24">
        <h1 className="text-sm font-medium">Changelog</h1>
        <p className="mt-4 max-w-prose text-sm text-muted-foreground">
          Every change to António, newest first, on the day it shipped. Days with a release carry its version; read
          those before you add a piece again.
        </p>
        <div className="mt-10 flex flex-col gap-16">
          <section className="flex flex-col gap-8">
            <h2 className="sr-only">Releases</h2>
            <DayList days={released} />
          </section>
          {before.length > 0 && (
            <section className="flex flex-col gap-8 border-t pt-10">
              <div className="flex flex-col gap-2">
                <h2 className="text-sm font-medium">Before 1.0</h2>
                <p className="max-w-prose text-sm text-muted-foreground">
                  The working log from the first stock pieces to the release: the theme coming back tweak by tweak,
                  then the pieces, blocks and site, batch by batch.
                </p>
              </div>
              <DayList days={before} />
            </section>
          )}
        </div>
      </main>
    </PageTransition>
  )
}
