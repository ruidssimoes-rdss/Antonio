import type { Metadata } from "next"
import type { ReactNode } from "react"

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

import { Commands } from "../commands"
import { add, install } from "../install"

export const metadata: Metadata = {
  title: "Full install guide",
  description: "How to add António to a project, its pieces, a brand and agents.",
}

const brandTokens = `:root, .light {
  --brand: #0f766e;
  --brand-foreground: #ffffff;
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

// The four steps in the overview layout, two by two from 1024.
export default function Install() {
  return (
    <PageTransition>
      <div data-page-content className="mx-auto w-full max-w-(--size-page)">
        <h1 className="sr-only">Full install guide</h1>
        <div className="grid gap-x-10 gap-y-12 lg:grid-cols-2">
          <Step n={1} title="Add António">
            <p className={prose}>
              In the app&apos;s folder, new or existing, the same command. It looks before it writes: it keeps the app&apos;s own
              setup, adds the theme as its own file, antonio.css, imported once at the top of the app&apos;s CSS, and takes out only the
              stock theme António replaces. Anything of the app&apos;s own that clashes with António, it lists. Safe to run
              again.
            </p>
            <Commands title="Terminal" lines={install.setup} />
            <p className={prose}>
              Night: put the dark class on the page&apos;s html element. Day is the default.
            </p>
          </Step>
          <Step n={2} title="Add pieces">
            <p className={prose}>
              A piece brings what it imports: other pieces, the icons and the hooks, and adds the packages they need with
              the app&apos;s own package manager.
            </p>
            <Commands title="One piece" lines={[install.example]} />
            <Commands title="Or every piece" lines={[install.all]} />
            <p className={prose}>
              For a new app&apos;s first screen, App starter brings App Shell, Page Header, the update check and the
              agent skill, and a starter block brings a bare screen to build on: starter-list, starter-detail,
              starter-settings or starter-overview.
            </p>
            <Commands title="First screen" lines={[install.starter]} />
            <p className={prose}>
              An app never edits an António file: it wraps or composes the piece in a file of its own. The installer
              records what it writes, so it never replaces a file the app edited, or one that is not António&apos;s (the
              app&apos;s own, or a stock one), and says which of the app&apos;s imports a replacement would break.
              Nothing is written until the app says so.
            </p>
            <Commands title="Replace them anyway" lines={[install.replace]} />
            <p className={prose}>
              After every add it type checks the app and shows only what the add broke. Pieces take asChild as well as
              render, so code written the asChild way works as it is.
            </p>
            <p className={prose}>
              To update, run update. It lists the pieces António has changed since the app added them, says what changed,
              and asks before it updates the ones the app did not edit. An edited piece stays as it is and is named, with
              what it holds back. To take António&apos;s file anyway, name the piece with --replace: the app&apos;s copy
              is kept in .antonio-backup first. With --check it only looks.
            </p>
            <Commands title="Update" lines={[install.update]} />
          </Step>
          <Step n={3} title="Set the brand">
            <p className={prose}>
              An app sets two tokens, Day and Night: its accent and the text on it. They carry Primary, the focus
              outline, the Slider range and today in calendars. Nothing else is set by an app. The starter brand.css
              lists the contrast checks, and the installer imports it after antonio.css.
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
              the rules to follow and every page. Every Library, Foundations, Motion and Blocks page is also plain Markdown at
              its address plus .md, like{" "}
              <Link href="/library/button.md">/library/button.md</Link>. <Link href="/llms-full.txt">/llms-full.txt</Link> is
              every page in one file.
            </p>
            <p className={prose}>
              <Link href="/skill.md">/skill.md</Link> is the same rules as an agent skill: look in António before building
              by hand, add what fits, and log what is missing in ANTONIO-GAPS.md instead of building a one-off. To put it in an
              app, so its agents follow it without being told:
            </p>
            <Commands title="Terminal" lines={[add(["skill"])]} />
            <p className={prose}>
              On every Library, Foundations, Motion and Blocks page, Copy prompt at the top of the page copies a ready prompt: the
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
      </div>
    </PageTransition>
  )
}
