import type { Metadata } from "next"

import { Detail, Part } from "@/app/system/detail"
import { Command, Row, Rows } from "@/app/system/document"
import { CodeBlock, CopyIt } from "@/app/system/example"
import { neighbours } from "@/app/system/places"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Link } from "@/components/ui/link"

import { ManagerSwitch } from "../commands"
import { add, install, newApp, requirements } from "../install"

export const metadata: Metadata = {
  title: "Install guide",
  description: "Add António and its pieces, set a brand, and point agents at it.",
}

const brandTokens = `:root, .light {
  --brand: #0f766e;
  --brand-foreground: #ffffff;
}

.dark {
  --brand: #5fb8ac;
  --brand-foreground: #111111;
}`

// Every command, by what it does.
const commands: { job: string; line: string }[] = [
  { job: "Add António to this app", line: install.setup[0] },
  { job: "Add one piece", line: install.example },
  { job: "Add every piece", line: install.all },
  { job: "First screen: App Shell and a starter", line: install.starter },
  { job: "Update what António changed", line: install.update },
  { job: "Check for updates, write nothing", line: install.updateCheck },
  { job: "Replace an edited piece", line: install.replace },
  { job: "Check the app against the rules", line: install.rules },
]

const notes = [
  "Safe to run again. Clashes are listed, never overwritten.",
  "Never edit an António file. Wrap it in a file of your own.",
  "update keeps pieces you edited and names them.",
  "Night: the dark class on <html>. Day is the default.",
  "Right click the mark (press and hold on a phone) for the setup command, a link to the page and the mark's files.",
]

const agentFiles: { href: string; job: string }[] = [
  { href: "/llms.txt", job: "What António is, the rules, every page" },
  { href: "/llms-full.txt", job: "Every page in one file" },
  { href: "/skill.md", job: "The rules as an agent skill" },
  { href: "/library/button.md", job: "Any page as Markdown: add .md" },
]

const parts = ["Requirements", "Commands", "Notes", "Brand", "For agents"].map((name) => ({ id: name.toLowerCase().replace(" ", "-"), name }))

export default function Install() {
  return (
    <Detail name="Install guide" {...neighbours("/get-started/install")} parts={parts}>
      <Part first name="Requirements">
        <Rows>
          {requirements.map(({ name, need }) => (
            <Row key={name} label={name}>
              <span className="text-muted-foreground">{need.charAt(0).toUpperCase() + need.slice(1)}</span>
            </Row>
          ))}
          <Row label="A new app with all of them">
            <Command line={newApp} />
          </Row>
        </Rows>
      </Part>
      <Part name="Commands" action={<ManagerSwitch />}>
        <Rows>
          {commands.map(({ job, line }) => (
            <Row key={line} label={job}>
              <Command line={line} />
            </Row>
          ))}
        </Rows>
      </Part>
      <Part name="Notes">
        <Rows>
          {notes.map((note) => (
            <Row key={note} label={<span className="font-normal text-muted-foreground">{note}</span>} />
          ))}
        </Rows>
      </Part>
      <Part name="Brand" action={<CopyIt value={brandTokens} label="Copy brand.css" />}>
        <Rows>
          <Row label="Add a brand">
            <Command line={install.brand} />
          </Row>
        </Rows>
        {/* A picture of the brand, not controls: inert. */}
        <div inert className="mt-4 grid gap-4 md:grid-cols-2">
          {(["light", "dark"] as const).map((theme) => (
            <div key={theme} className={`brand-sample ${theme} flex min-h-40 flex-wrap items-center justify-center gap-3 rounded-tile p-4 text-foreground inset-ring inset-ring-border site-fabric`}>
              <Button>Book lesson</Button>
              <Badge>New</Badge>
              <Button variant="outline" className="outline-(length:--size-focus) outline-offset-1 outline-(--ring) outline-solid">
                Focused
              </Button>
            </div>
          ))}
        </div>
        <CodeBlock className="mt-4">{brandTokens}</CodeBlock>
      </Part>
      <Part name="For agents">
        <Rows>
          <Row label="The rules as an agent skill, in your app">
            <Command line={add(["skill"])} />
          </Row>
          {agentFiles.map(({ href, job }) => (
            <Row key={href} label={job}>
              <Link href={href} className="font-mono">
                {href}
              </Link>
            </Row>
          ))}
        </Rows>
      </Part>
    </Detail>
  )
}
