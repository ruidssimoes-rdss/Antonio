import { readFileSync } from "node:fs"
import { join } from "node:path"

import type { Metadata } from "next"

import { PageTransition } from "@/app/page-transition"

export const metadata: Metadata = {
  title: "Credits",
  description: "The open source work António is built on, with each licence in full.",
}

type Credit = { name: string; note: string; licence: string }
type Group = { title: string; credits: Credit[] }

// CREDITS.md at the root, read at build time: an intro, then groups (##) of
// credits (###), each a note line and its licence in a text fence.
function readCredits() {
  const source = readFileSync(join(process.cwd(), "CREDITS.md"), "utf8")
  const [head, ...groupParts] = source.split(/^## /m)
  const intro = head
    .replace(/^# .*$/m, "")
    .trim()
    .split(/\n\n+/)
  const groups: Group[] = groupParts.map((part) => {
    const [titleLine, ...creditParts] = part.split(/^### /m)
    return {
      title: titleLine.trim(),
      credits: creditParts.map((creditPart) => {
        const [name, ...rest] = creditPart.split("\n")
        const body = rest.join("\n")
        const fence = body.match(/```text\n([\s\S]*?)\n```/)
        return {
          name: name.trim(),
          note: body.replace(/```text\n[\s\S]*?\n```/, "").trim().replace(/\s*\n\s*/g, " "),
          licence: fence?.[1] ?? "",
        }
      }),
    }
  })
  return { intro, groups }
}

export default function Credits() {
  const { intro, groups } = readCredits()
  return (
    <PageTransition>
      <main data-page-content className="mx-auto w-full max-w-(--size-page-gutters) px-6 pt-10 pb-24">
        <h1 className="text-sm font-medium">Credits</h1>
        <div className="mt-4 flex flex-col gap-2">
          {intro.map((paragraph) => (
            <p key={paragraph} className="max-w-prose text-sm text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-12">
          {groups.map((group) => (
            <section key={group.title} className="flex min-w-0 flex-col gap-6">
              <h2 className="text-sm font-medium">{group.title}</h2>
              {group.credits.map((credit) => (
                <div key={credit.name} className="flex min-w-0 flex-col gap-2">
                  <h3 className="text-sm">{credit.name}</h3>
                  <p className="max-w-prose text-sm text-muted-foreground">{credit.note}</p>
                  {credit.licence && (
                    <pre className="max-w-prose overflow-x-auto font-mono text-xs whitespace-pre-wrap text-muted-foreground">
                      {credit.licence}
                    </pre>
                  )}
                </div>
              ))}
            </section>
          ))}
        </div>
      </main>
    </PageTransition>
  )
}
