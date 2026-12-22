import { readFileSync } from "node:fs"
import { join } from "node:path"

import { Box, Row, Rows } from "@/app/system/document"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Link } from "@/components/ui/link"

import { licence, npmUrl, repoUrl } from "./install"

const fold = "py-4 site-sm! font-strong"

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

// CREDITS.md at the root, read at build time: groups (##) of
// one-line credits ("- **Name** · what · licence · copyright"), then a
// Licences group whose entries (###) each hold one licence text in a fence.
function readCredits() {
  const source = readFileSync(join(process.cwd(), "CREDITS.md"), "utf8")
  const groupParts = source.split(/^## /m).slice(1)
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
  return { groups, licences }
}

// António's own licence, then the open source work it is built on and each
// licence in full, folded.
function Licences() {
  const { groups, licences } = readCredits()
  return (
    <>
      <Rows>
        <Row label="António">
          <Link href={licence.url}>{licence.name}</Link>
        </Row>
        <Row label="Code, issues and changes">
          <Link href={repoUrl}>Source repository</Link>
        </Row>
        <Row label="Installer">
          <Link href={npmUrl}>antonio-ui on npm</Link>
        </Row>
      </Rows>
      <Box className="mt-4 px-4">
        <Accordion>
          {groups.map(({ title, credits }) => (
            <AccordionItem key={title} value={title}>
              <AccordionTrigger className={fold}>{title}</AccordionTrigger>
              <AccordionContent>
                <ul className="flex flex-col gap-3 pb-1.5 site-sm">
                  {credits.map(({ name, parts }) => (
                    <li key={name} className="flex justify-between gap-x-6 max-md:flex-col">
                      <span>{name}</span>
                      <span className="text-muted-foreground md:text-right">{parts.join(", ")}</span>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
          {licences.map(({ title, text }) => (
            <AccordionItem key={title} value={title}>
              <AccordionTrigger className={fold}>{title}</AccordionTrigger>
              <AccordionContent>
                <pre className="font-mono whitespace-pre-line text-muted-foreground site-xs">{text}</pre>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Box>
    </>
  )
}

export { Licences }
