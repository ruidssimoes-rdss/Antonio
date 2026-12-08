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
import { PageIntro } from "@/app/page-intro"
import { PageTransition } from "@/app/page-transition"

import { Commands } from "../commands"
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
  --brand-foreground: #1f1f1f;
}`

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="flex min-w-0 flex-col gap-3">
      <h2 className="flex items-baseline gap-2 text-sm leading-4 font-medium">
        <span className="text-muted-foreground tabular-nums">{n}</span>
        {title}
      </h2>
      {children}
    </section>
  )
}

const prose = "max-w-prose text-sm text-muted-foreground"

// A file, class, flag or command name inside the prose.
function C({ children }: { children: ReactNode }) {
  return <code className="font-mono text-xs whitespace-nowrap text-foreground">{children}</code>
}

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

// What an app needs before step 1, from the same list init checks. The
// anchor is where init's message points when something is missing.
function Requirements() {
  return (
    <section id="requirements" aria-labelledby="requirements-title" className="mb-12 flex scroll-mt-16 flex-col gap-3">
      <h2 id="requirements-title" className="text-sm font-medium">
        Requirements
      </h2>
      <div className="grid gap-x-10 gap-y-6 lg:grid-cols-2">
        <dl className="grid grid-cols-[max-content_1fr] gap-x-6 gap-y-2 border-t border-border pt-3 text-sm">
          {requirements.map(({ name, need }) => (
            <div key={name} className="contents">
              <dt>
                <C>{name}</C>
              </dt>
              <dd className="text-muted-foreground">{need}</dd>
            </div>
          ))}
        </dl>
        <div className="flex min-w-0 flex-col gap-3">
          <p className={prose}>
            Other frameworks and bundlers are not supported. <C>init</C> checks every requirement first; if any is
            missing, it lists them all and writes nothing. A new app with all of them:
          </p>
          <Commands title="New app" lines={[newApp]} wrap />
        </div>
      </div>
    </section>
  )
}

// The four steps in the overview layout, two by two from 1024.
export default function Install() {
  return (
    <PageTransition>
      <div data-page-content className="mx-auto w-full max-w-(--size-page)">
        <PageIntro title="Full install guide">
          Add António to an app, add pieces, set the brand and point your agent at it.
        </PageIntro>
        <Requirements />
        <div className="grid gap-x-10 gap-y-10 lg:grid-cols-2">
          <Step n={1} title="Add António">
            <p className={prose}>
              Run it in your app&apos;s folder, new or existing. It keeps your setup, adds the theme as <C>antonio.css</C>{" "}
              (imported once at the top of your CSS) and removes only the stock theme it replaces. Clashes are listed, never
              overwritten. Safe to run again.
            </p>
            <Commands title="Terminal" lines={install.setup} />
            <p className={prose}>
              Night: add the <C>dark</C> class to <C>&lt;html&gt;</C>. Day is the default.
            </p>
          </Step>
          <Step n={2} title="Add pieces">
            <p className={prose}>
              A piece brings what it imports (other pieces, icons, hooks) and installs their packages with your package
              manager.
            </p>
            <Commands title="One piece" lines={[install.example]} />
            <Commands title="Or every piece" lines={[install.all]} />
            <p className={prose}>
              First screen: App starter brings App Shell, Page Header, the update check and the agent skill. Add one
              starter block to build on: <C>starter-list</C>, <C>starter-detail</C>, <C>starter-settings</C> or{" "}
              <C>starter-overview</C>.
            </p>
            <Commands title="First screen" lines={[install.starter]} />
            <p className={prose}>
              Never edit an António file. Wrap or compose the piece in a file of your own. The installer never replaces a
              file you edited or one that isn&apos;t António&apos;s. It names the imports a replacement would break and
              writes nothing until you confirm.
            </p>
            <Commands title="Replace them anyway" lines={[install.replace]} />
            <p className={prose}>
              After every add it type checks your app and shows only what the add broke. Pieces take <C>asChild</C> as
              well as <C>render</C>.
            </p>
            <p className={prose}>
              <C>update</C> lists the pieces António changed since you added them and what changed, then asks before
              updating the ones you didn&apos;t edit. Edited pieces are kept and named. <C>--replace</C> takes
              António&apos;s file anyway and backs yours up to <C>.antonio-backup</C> first. <C>--check</C> checks
              without writing.
            </p>
            <Commands title="Update" lines={[install.update]} />
          </Step>
          <Step n={3} title="Set the brand">
            <p className={prose}>
              Set two tokens for Day and Night: the accent and the text on it. They drive Primary, the focus outline,
              the Slider range and today in calendars. Set nothing else. The starter <C>brand.css</C> lists the contrast
              checks, and the installer imports it after <C>antonio.css</C>.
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
              <Link href="/llms.txt">/llms.txt</Link>: what António is, how to install it, the rules and every page.{" "}
              <Link href="/llms-full.txt">/llms-full.txt</Link>: every page in one file. Any docs page as Markdown: add{" "}
              <C>.md</C> to its address, like <Link href="/library/button.md">/library/button.md</Link>.
            </p>
            <p className={prose}>
              <Link href="/skill.md">/skill.md</Link>: the same rules as an agent skill. Check António before building by
              hand, add what fits, and log gaps in <C>ANTONIO-GAPS.md</C> instead of building one-offs. Add it to your app
              so its agents follow it unprompted:
            </p>
            <Commands title="Terminal" lines={[add(["skill"])]} />
            <p className={prose}>
              Copy prompt at the top of every page copies the install command, imports, usage notes, code and the one rule:
              tokens and pieces only.
            </p>
            <p className={prose}>
              Blocks follow the same rules plus four habits of their own, listed in <Link href="/llms.txt">/llms.txt</Link>.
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
