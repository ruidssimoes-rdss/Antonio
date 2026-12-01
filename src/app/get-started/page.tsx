import type { Metadata } from "next"
import type { ReactNode } from "react"

import { TerminalIcon } from "@/components/icons"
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

import { install, installerPublished } from "./install"

export const metadata: Metadata = {
  title: "Get started",
  description: "How to add António to a project, its pieces, a brand and agents.",
}

function Commands({ title, lines }: { title: string; lines: string[] }) {
  const value = lines.join("\n")
  return (
    <CodeBlock size="sm">
      <CodeBlockHeader>
        <CodeBlockTitle>
          <TerminalIcon />
          {title}
        </CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={value} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent>{value}</CodeBlockContent>
    </CodeBlock>
  )
}

const brandTokens = `:root, .light {
  --brand: #0f766e;
  --brand-foreground: #fcfcfb;
}

.dark {
  --brand: #5fb8ac;
  --brand-foreground: #1f1f1e;
}`

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="flex min-w-0 flex-col gap-3">
      <h2 className="flex items-baseline gap-2 text-sm font-medium">
        <span className="text-muted-foreground tabular-nums">{n}</span>
        {title}
      </h2>
      {children}
    </section>
  )
}

const prose = "max-w-prose text-sm text-muted-foreground"

// What the brand.css above does, Day and Night: Primary, a Badge and the
// focus outline in the Maré teal, on this sample only.
function BrandSample() {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs text-muted-foreground">With this brand.css</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {(["light", "dark"] as const).map((theme) => (
          <div
            key={theme}
            className={`brand-sample ${theme} flex flex-col gap-3 rounded-lg border border-border bg-background p-4 text-foreground`}
          >
            <p className="text-xs text-muted-foreground">{theme === "light" ? "Day" : "Night"}</p>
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
          </div>
        ))}
      </div>
    </div>
  )
}

// Four steps in the overview layout, two by two from 1024.
export default function GetStarted() {
  return (
    <PageTransition>
      <main data-page-content className="mx-auto w-full max-w-(--size-page-gutters) px-6 pt-10 pb-24">
        <h1 className="text-sm font-medium">Get started</h1>
        <div className="mt-10 grid gap-x-10 gap-y-12 lg:grid-cols-2">
          <Step n={1} title="Add António">
            <p className={prose}>
              {installerPublished
                ? "In the app's folder, one command sets the app up and adds the theme."
                : "In the app's folder: set the app up, add the António registry, then the theme."}{" "}
              The theme brings every token, Day and Night, the motion variables and the typefaces.
            </p>
            <Commands title="Terminal" lines={install.setup} />
          </Step>
          <Step n={2} title="Add pieces">
            <p className={prose}>
              A piece brings what it imports: other pieces, the icons and the hooks.
            </p>
            <Commands title="One piece" lines={[install.example]} />
            <Commands title="Or every piece" lines={[install.all]} />
            <p className={prose}>
              An app never edits an António file: it wraps or composes the piece in a file of its own. Add the check
              once, and record what was installed right after every add.
            </p>
            <Commands title="The check" lines={[install.check, install.record]} />
            <p className={prose}>
              To update, run the check, then add with overwrite, then record again. The check lists each António file as
              unchanged, changed upstream only or edited locally, and stops with an error when one was edited, since
              overwriting it would lose that work. It tells an edit from an upstream change by the record: a file with
              no record that differs from the registry is listed as edited, to be safe.
            </p>
            <Commands title="Update" lines={install.update} />
          </Step>
          <Step n={3} title="Set the brand">
            <p className={prose}>
              An app sets two tokens, Day and Night: its accent and the text on it. They carry Primary, the focus
              outline, the Slider range and today in calendars. Nothing else is set by an app. The starter brand.css
              lists the contrast checks; import it after globals.css.
            </p>
            <Commands title="Terminal" lines={[install.brand]} />
            <CodeBlock size="sm">
              <CodeBlockHeader>
                <CodeBlockTitle>brand.css</CodeBlockTitle>
                <CodeBlockActions>
                  <CodeBlockCopyButton value={brandTokens} />
                </CodeBlockActions>
              </CodeBlockHeader>
              <CodeBlockContent>{brandTokens}</CodeBlockContent>
            </CodeBlock>
            <BrandSample />
          </Step>
          <Step n={4} title="For agents">
            <p className={prose}>
              <Link href="/llms.txt">/llms.txt</Link> says what António is, how to install it,
              the rules to follow and every page. Every page is also plain Markdown at its address plus .md, like{" "}
              <Link href="/library/button.md">/library/button.md</Link>.
            </p>
            <p className={prose}>
              On every Library, Foundations and Motion page, Copy prompt in the code panel copies a ready prompt: the
              install command, the imports, when to use the piece, its code and the one rule, tokens and pieces only.
            </p>
            <p className={prose}>
              Blocks follow the same rules, plus four habits of their own, in{" "}
              <Link href="/llms.txt">/llms.txt</Link>: pieces only, through their props.
            </p>
          </Step>
        </div>
        <p className="mt-16 text-xs text-muted-foreground">
          António is built on open source work. <Link href="/credits">Credits</Link>
        </p>
      </main>
    </PageTransition>
  )
}
