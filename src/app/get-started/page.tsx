import type { Metadata } from "next"

import { Detail, Part } from "@/app/system/detail"
import { Command, Row, Rows } from "@/app/system/document"
import { CodeBlock, CopyIt } from "@/app/system/example"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Link } from "@/components/ui/link"

import { ManagerSwitch } from "./commands"
import { add, install, newApp, requirements, siteUrl } from "./install"
import { Licences } from "./licences"

export const metadata: Metadata = {
  title: "Get started",
  description: "Add António and its pieces to an app, set a brand, point agents at it, and the licences it is built on.",
}

// One prompt a coding agent can take from here to a working setup: install,
// learn António, and read it before building.
const agentPrompt = `Set up António in this app. Run ${install.setup[0]}, then ${add(["skill"])}. Before you build a screen, read ${siteUrl.replace("https://", "")}/llms.txt and build it from António's pieces.`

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
  "Update keeps pieces you edited and names them.",
  "Night: the dark class on <html>. Day is the default.",
]

const agentFiles: { href: string; job: string }[] = [
  { href: "/llms.txt", job: "What António is, the rules, every page" },
  { href: "/llms-full.txt", job: "Every page in one file" },
  { href: "/skill.md", job: "The rules as an agent skill" },
  { href: "/library/button.md", job: "Any page as Markdown: add .md" },
]

// The needs keep the address the installer prints: #requirements.
const parts = [
  { id: "with-your-agent", name: "With your agent" },
  { id: "by-hand", name: "By hand" },
  { id: "requirements", name: "Your app needs" },
  { id: "notes", name: "Notes" },
  { id: "brand", name: "Brand" },
  { id: "files-for-agents", name: "Files for agents" },
  { id: "licences", name: "Licences" },
]

// Everything between finding António and building with it, on one page.
export default function GetStarted() {
  return (
    <Detail name="Get started" parts={parts}>
      <Part first name="With your agent" action={<CopyIt value={agentPrompt} label="Copy the prompt" />}>
        <CodeBlock wrap>{agentPrompt}</CodeBlock>
      </Part>
      <Part name="By hand" action={<ManagerSwitch />}>
        <Rows>
          {commands.map(({ job, line }) => (
            <Row key={line} label={job}>
              <Command line={line} />
            </Row>
          ))}
        </Rows>
      </Part>
      <Part name="Your app needs" id="requirements">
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
      <Part name="Files for agents">
        <Rows>
          {agentFiles.map(({ href, job }) => (
            <Row key={href} label={job}>
              <Link href={href} className="font-mono">
                {href}
              </Link>
            </Row>
          ))}
        </Rows>
      </Part>
      <Part name="Licences">
        <Licences />
      </Part>
    </Detail>
  )
}
