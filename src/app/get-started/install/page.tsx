import type { Metadata } from "next"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import { Link } from "@/components/ui/link"
import { PageTransition } from "@/app/page-transition"
import { SpecItem, SpecList, SpecPage, SpecSection, specColumn } from "@/app/foundations/spec-list"

import { CommandChip, ManagerSwitch } from "../commands"
import { add, install, newApp, requirements } from "../install"

export const metadata: Metadata = {
  title: "Full install guide",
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

// The install guide on the specimen list (8 Dec): what an app needs, the
// commands, the notes that matter, the brand and the agent files. Each row
// is what it does on the left and the thing to copy on the right.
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

export default function Install() {
  return (
    <PageTransition>
      <div data-page-content className="mx-auto w-full max-w-(--size-page) pb-16">
        <div className={specColumn}>
          <SpecPage title="Full install guide" intro="Add António to an app, add pieces, set the brand and point your agent at it.">
            <SpecSection id="requirements" title="Requirements">
              <SpecList>
                {requirements.map(({ name, need }) => (
                  <SpecItem key={name}>
                    <p className="flex items-baseline gap-4 text-sm">
                      <code className="w-24 shrink-0 font-mono text-xs">{name}</code>
                      <span className="text-muted-foreground">{need.charAt(0).toUpperCase() + need.slice(1)}</span>
                    </p>
                  </SpecItem>
                ))}
                <SpecItem>
                  <div className="flex flex-col items-start gap-2">
                    <p className="text-sm">A new app with all of them</p>
                    <CommandChip line={newApp} />
                  </div>
                </SpecItem>
              </SpecList>
            </SpecSection>

            <SpecSection title="Commands" action={<ManagerSwitch />}>
              <SpecList>
                {commands.map(({ job, line }) => (
                  <SpecItem key={line} chips={[]}>
                    <div className="flex items-center justify-between gap-6 max-sm:flex-col max-sm:items-start">
                      <p className="text-sm">{job}</p>
                      <CommandChip line={line} />
                    </div>
                  </SpecItem>
                ))}
              </SpecList>
            </SpecSection>

            <SpecSection title="Notes">
              <SpecList>
                {notes.map((note, index) => (
                  <SpecItem key={note} lead={index + 1}>
                    <p className="text-sm">{note}</p>
                  </SpecItem>
                ))}
              </SpecList>
            </SpecSection>

            <SpecSection title="Brand" action={<CommandChip line={install.brand} />}>
              <SpecList>
                {(["light", "dark"] as const).map((theme) => (
                  <SpecItem
                    key={theme}
                    chips={[{ value: theme === "light" ? "Day" : "Night", copy: false }]}
                    className={`brand-sample ${theme} bg-background text-foreground`}
                  >
                    {/* A picture of the brand, not controls: inert. */}
                    <div inert className="flex flex-wrap items-center gap-3">
                      <Button>Book lesson</Button>
                      <Badge>New</Badge>
                      <Button
                        variant="outline"
                        className="outline-(length:--size-focus) outline-offset-1 outline-(--ring) outline-solid"
                      >
                        Focused
                      </Button>
                    </div>
                  </SpecItem>
                ))}
              </SpecList>
              <CodeBlock size="sm">
                <CodeBlockHeader>
                  <CodeBlockTitle>brand.css</CodeBlockTitle>
                  <CodeBlockActions>
                    <CodeBlockCopyButton value={brandTokens} />
                  </CodeBlockActions>
                </CodeBlockHeader>
                <CodeBlockContent>{brandTokens}</CodeBlockContent>
              </CodeBlock>
            </SpecSection>

            <SpecSection title="For agents" action={<CommandChip line={add(["skill"])} />}>
              <SpecList>
                {agentFiles.map(({ href, job }) => (
                  <SpecItem key={href} chips={[{ value: href, copy: false }]}>
                    <Link href={href} className="text-sm">
                      {job}
                    </Link>
                  </SpecItem>
                ))}
              </SpecList>
            </SpecSection>
          </SpecPage>
          <p className="text-xs text-muted-foreground">
            António is built on open source work. <Link href="/credits">Credits</Link>
          </p>
        </div>
      </div>
    </PageTransition>
  )
}
