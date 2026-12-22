import { readFileSync } from "node:fs"
import { join } from "node:path"

import type { Metadata } from "next"

import { licence, npmUrl, repoUrl } from "@/app/get-started/install"
import { Detail, Part } from "@/app/system/detail"
import { listBox, Row, Rows } from "@/app/system/document"
import { neighbours } from "@/app/system/places"
import { Link } from "@/components/ui/link"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export const metadata: Metadata = {
  title: "Credits",
  description: "The open source work António is built on, with each licence in full.",
}

const anchor = (name: string) => name.toLowerCase().normalize("NFD").replace(/[^a-z0-9 ]/g, "").replaceAll(" ", "-")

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
  const parts = ["António", ...groups.map(({ title }) => title), "Licences"].map((name) => ({ id: anchor(name), name }))
  return (
    <Detail name="Credits" {...neighbours("/credits")} parts={parts}>
      <p className="sr-only">{intro}</p>
      <Part first name="António" id={parts[0].id}>
        <Rows>
          <Row label="Licence">
            <Link href={licence.url}>{licence.name}</Link>
          </Row>
          <Row label="Code, issues and changes">
            <Link href={repoUrl}>Source repository</Link>
          </Row>
          <Row label="Installer">
            <Link href={npmUrl}>antonio-ui on npm</Link>
          </Row>
        </Rows>
      </Part>
      {groups.map(({ title, credits }) => (
        <Part key={title} name={title} id={anchor(title)}>
          <Rows>
            {credits.map(({ name, parts: about }) => (
              <Row key={name} label={name}>
                <span className="text-muted-foreground md:text-right">{about.join(", ")}</span>
              </Row>
            ))}
          </Rows>
        </Part>
      ))}
      <Part name="Licences" id={anchor("Licences")}>
        <div className={`${listBox} px-4`}>
          <Accordion>
            {licences.map(({ title, text }) => (
              <AccordionItem key={title} value={title}>
                <AccordionTrigger className="site-sm font-strong">{title}</AccordionTrigger>
                <AccordionContent>
                  <pre className="font-mono whitespace-pre-line text-muted-foreground site-xs">{text}</pre>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Part>
    </Detail>
  )
}
