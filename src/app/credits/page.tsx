import { readFileSync } from "node:fs"
import { join } from "node:path"

import type { Metadata } from "next"

import { PageIntro, SectionHead } from "@/app/page-intro"
import { PageTransition } from "@/app/page-transition"
import { licence, npmUrl, repoUrl } from "@/app/get-started/install"
import { Link } from "@/components/ui/link"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export const metadata: Metadata = {
  title: "Credits",
  description: "The open source work António is built on, with each licence in full.",
}

type Credit = { name: string; parts: string[] }
type Group = { title: string; credits: Credit[] }
type Licence = { title: string; text: string }

// A licence as plain text keeps its 80 column breaks; wrapped again at the
// page's width, every other line would end in an orphan word. So a line
// that ran to the margin joins the next one, and short lines (headings,
// list items) keep their own line. Indents go: the text wraps at the
// page's width instead.
function reflow(licence: string) {
  const lines = licence.split("\n").map((line) => line.trim())
  const out: string[] = []
  lines.forEach((line, i) => {
    const previous = lines[i - 1] ?? ""
    const joins = line !== "" && previous.length >= 50 && !/^(\(?[a-z0-9]{1,3}[.)]|[-*])\s/i.test(line)
    if (joins) out[out.length - 1] += ` ${line}`
    else out.push(line)
  })
  return out.join("\n").replace(/\n{3,}/g, "\n\n")
}

// CREDITS.md at the root, read at build time: an intro, groups (##) of
// one-line credits ("- **Name** · what · licence · copyright"), then a
// Licences group whose entries (###) each hold one licence text in a fence.
function readCredits() {
  const source = readFileSync(join(process.cwd(), "CREDITS.md"), "utf8")
  const [head, ...groupParts] = source.split(/^## /m)
  const intro = head.replace(/^# .*$/m, "").trim()
  const groups: Group[] = []
  const licences: Licence[] = []
  for (const part of groupParts) {
    const [titleLine, ...rest] = part.split("\n")
    const title = titleLine.trim()
    if (title === "Licences") {
      for (const entry of rest.join("\n").split(/^### /m).slice(1)) {
        const [name, ...body] = entry.split("\n")
        const fence = body.join("\n").match(/```text\n([\s\S]*?)\n```/)
        licences.push({ title: name.trim(), text: reflow(fence?.[1] ?? "") })
      }
      continue
    }
    const credits = rest
      .filter((line) => line.startsWith("- **"))
      .map((line) => {
        const [first, ...parts] = line.slice(2).split(" · ")
        return { name: first.replace(/\*\*/g, ""), parts }
      })
    groups.push({ title, credits })
  }
  return { intro, groups, licences }
}

export default function Credits() {
  const { intro, groups, licences } = readCredits()
  return (
    <PageTransition>
      <main data-page-content className="mx-auto w-full max-w-150 pb-24">
        <PageIntro title="Credits">{intro}</PageIntro>
        <div className="flex flex-col gap-10">
          <section aria-labelledby="credits-antonio" className="flex flex-col gap-3">
            <SectionHead id="credits-antonio" title="António" />
            <p className="text-sm text-muted-foreground">
              António itself is open source under the <Link href={licence.url}>{licence.name} licence</Link>. Its code,
              issues and changes are in the <Link href={repoUrl}>source repository</Link>; the installer is{" "}
              <Link href={npmUrl}>antonio-ui on npm</Link>. To report a problem or suggest a change, open an issue there.
            </p>
          </section>
          {groups.map((group) => (
            <section key={group.title} className="flex min-w-0 flex-col gap-3">
              <SectionHead title={group.title} />
              <ul className="flex flex-col border-t border-border">
                {group.credits.map((credit) => (
                  <li key={credit.name} className="border-b border-border py-2.5 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">{credit.name}</span>
                    {credit.parts.map((part) => (
                      <span key={part}>
                        <span aria-hidden className="px-1.5">·</span>
                        {part}
                      </span>
                    ))}
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <section className="flex min-w-0 flex-col gap-3">
            <SectionHead title="Licences" />
            <Accordion>
              {licences.map((licence) => (
                <AccordionItem key={licence.title} value={licence.title}>
                  <AccordionTrigger className="font-normal">{licence.title}</AccordionTrigger>
                  <AccordionContent>
                    <pre className="font-mono text-xs whitespace-pre-line text-muted-foreground">{licence.text}</pre>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        </div>
      </main>
    </PageTransition>
  )
}
