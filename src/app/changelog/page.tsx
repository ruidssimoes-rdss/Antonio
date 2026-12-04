import { readFileSync } from "node:fs"
import { join } from "node:path"

import type { Metadata } from "next"

import { PageTransition } from "@/app/page-transition"

import { ChangelogDay, type Day } from "./day"

export const metadata: Metadata = {
  title: "Changelog",
  description: "What changed in António, newest first.",
}

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

// "4 December 2026" as 2026-12-04 (for the time element) and 04/12/2026 (shown).
function dates(heading: string) {
  const [day, month, year] = heading.split(" ")
  const mm = String(months.indexOf(month) + 1).padStart(2, "0")
  const dd = day.padStart(2, "0")
  return { date: `${year}-${mm}-${dd}`, label: `${dd}/${mm}/${year}` }
}

// CHANGELOG.md at the root, read at build time: a day per ## heading, an
// optional "Version x.y.z" line, then ### groups (Breaking, New, Updated,
// Fixed) of "- **Piece**: text" lines.
function readChangelog(): Day[] {
  const source = readFileSync(join(process.cwd(), "CHANGELOG.md"), "utf8")
  return source
    .split(/^## /m)
    .slice(1)
    .map((part) => {
      const [heading, ...lines] = part.split("\n")
      const day: Day = { ...dates(heading.trim()), version: "", groups: [] }
      for (const raw of lines) {
        const line = raw.trim()
        if (line.startsWith("Version ")) day.version = line.slice(8)
        else if (line.startsWith("### ")) day.groups.push({ title: line.slice(4), items: [] })
        else if (line.startsWith("- ") && day.groups.length > 0) {
          const match = line.slice(2).match(/^\*\*(.+?)\*\*(.*?):\s*(.*)$/)
          day.groups.at(-1)?.items.push(
            match
              ? { lead: `${match[1]}${match[2].replace(/\*\*/g, "")}`, text: match[3] }
              : { lead: "", text: line.slice(2) },
          )
        }
      }
      return day
    })
}

// The Changelog: one 600 column centred in the panel, the title, then a row
// per day, newest first and open.
export default function Changelog() {
  const days = readChangelog()
  return (
    <PageTransition>
      <main data-page-content className="mx-auto w-full max-w-150 px-6 pb-24 md:px-0">
        <h1 className="text-sm font-medium">Changelog</h1>
        <div className="mt-6 flex flex-col gap-px">
          {days.map((day, i) => (
            <ChangelogDay key={day.date} day={day} defaultOpen={i === 0} />
          ))}
        </div>
      </main>
    </PageTransition>
  )
}
