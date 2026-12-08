import { readFileSync } from "node:fs"
import { join } from "node:path"

import type { Day } from "@/app/changelog/day"

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

// "4 December 2026" as 2026-12-04 (for the time element) and 04/12/2026 (shown).
function dates(heading: string) {
  const [day, month, year] = heading.split(" ")
  const mm = String(months.indexOf(month) + 1).padStart(2, "0")
  const dd = day.padStart(2, "0")
  return { date: `${year}-${mm}-${dd}`, label: `${dd}/${mm}/${year}` }
}

// CHANGELOG.md at the root, read at build time: a day per ## heading, an
// "Version x.y.z" line (the release the day shipped in), an "Installer
// x.y.z" line on a day antonio-ui was published, then ### groups (Breaking, New, Updated,
// Fixed) of "- **Piece**: text" lines.
export function readChangelog(): Day[] {
  const source = readFileSync(join(process.cwd(), "CHANGELOG.md"), "utf8")
  return source
    .split(/^## /m)
    .slice(1)
    .map((part) => {
      const [heading, ...lines] = part.split("\n")
      const day: Day = { ...dates(heading.trim()), version: "", installer: "", groups: [] }
      for (const raw of lines) {
        const line = raw.trim()
        if (line.startsWith("Version ")) day.version = line.slice(8)
        else if (line.startsWith("Installer ")) day.installer = line.slice(10)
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

// The newest day in a line for the docs home: its date and the pieces it
// brought, new ones first ("6 December: new Pulse, Screen Stage and
// Portfolio home, and 1 more."). Read at build, so it is never stale.
export function latestRelease() {
  const day = readChangelog()[0]
  if (!day) return null
  const [dd, mm] = day.label.split("/")
  const when = `${Number(dd)} ${months[Number(mm) - 1]}`
  const names = (title: string) => [...new Set(day.groups.find((group) => group.title === title)?.items.map((item) => item.lead.split(" and ")[0]) ?? [])]
  const fresh = names("New")
  const touched = names("Updated").concat(names("Fixed")).filter((name) => !fresh.includes(name))
  const [kind, list] = fresh.length ? ["New", fresh] : ["Updated", [...new Set(touched)]]
  const shown = list.length <= 4 ? list : list.slice(0, 3)
  const rest = list.length - shown.length
  const joined = shown.length > 1 ? `${shown.slice(0, -1).join(", ")} and ${shown.at(-1)}` : (shown[0] ?? "")
  return { when, version: day.version, text: `${kind}: ${joined}${rest ? `, and ${rest} more` : ""}.` }
}
