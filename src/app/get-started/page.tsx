import type { Metadata } from "next"
import { cn } from "cn"

import { CopyButton } from "@/components/ui/copy-button"
import { GlassMark } from "@/components/ui/glass-mark"
import { Link } from "@/components/ui/link"
import { PageTransition } from "@/app/page-transition"

import { Commands } from "./commands"
import { add, install, siteUrl } from "./install"

export const metadata: Metadata = {
  title: "Get started",
  description: "What António is, how to add it to an app and how to point agents at it.",
}

// The docs home's first screen (Rui's frame, 4 Dec): two halves inside the
// panel, 12 in from its edge (the shell pads pages 40, 16 on a phone, so the
// halves pull out by the difference). Left, the mark on its own. Right, what
// António is, the install in two tabs (for you, for agents) and, at the
// foot, the latest release with a link to the Changelog; a hidden copy of
// that line at the top keeps the middle centred. From 1024 the halves sit
// side by side and fill the panel's height (the window less the strip, the
// panel's foot and the 12s); below, they stack.
function Release({ hidden = false }: { hidden?: boolean }) {
  return (
    <p aria-hidden={hidden || undefined} className={cn("text-xs text-muted-foreground", hidden && "invisible")}>
      <span>
        <span className="font-medium">Navigation, refined.</span> Top strip addition, section tree in the sidebar, and a folded
        rail.
      </span>{" "}
      <span className="font-medium whitespace-nowrap">
        {hidden ? "See the changelog →" : <Link href="/changelog">See the changelog →</Link>}
      </span>
    </p>
  )
}

// One prompt a coding agent can take from here to a working setup: install,
// learn António, and read it before building.
const agentPrompt = `Set up António in this app. Run ${install.setup[0]}, then ${add(["skill"])}. Before you build any screen, read ${siteUrl.replace("https://", "")}/llms.txt and use António's pieces instead of writing your own.`

function Hero() {
  const half = "rounded-md border border-border bg-background"
  return (
    <section
      aria-label="António"
      className="-mx-1 -my-1 grid gap-3 @3xl/app-shell:-mx-7 @3xl/app-shell:-my-7 lg:h-(--size-panel-fill) lg:min-h-140 lg:grid-cols-2"
    >
      <div className={`${half} relative h-60 overflow-hidden lg:h-auto`}>
        <GlassMark className="size-full" />
        <CopyButton value={add(["glass-mark"])} label="Copy the Glass Mark's add command" className="absolute top-3 right-3" />
      </div>
      <div className={`${half} @container/half flex min-w-0 flex-col gap-10 p-6 @3xl/app-shell:p-12`}>
        <div className="max-lg:hidden">
          <Release hidden />
        </div>
        <div className="my-auto flex w-full flex-col gap-6">
          <div className="flex flex-col gap-6">
            <p className="text-sm text-foreground">Make any interface feel consistently polished.</p>
            <p className="text-sm text-muted-foreground">
              António brings your work into one family: a shared protocol for consistent themes, foundations, and craft across
              every screen.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Commands title="Prompt for your agent" lines={[agentPrompt]} prompt className="min-w-0" />
            <Commands title="Or run it yourself" lines={[...install.setup, install.example]} className="min-w-0" />
          </div>
          <p className="text-xs text-muted-foreground">
            Brand, updates and every option: <Link href="/get-started/install">Install in full</Link>
          </p>
        </div>
        <Release />
      </div>
    </section>
  )
}

// The docs home: the first screen and nothing under it, so it fits the
// panel. The steps in full are on /get-started/install.
export default function GetStarted() {
  return (
    <PageTransition>
      <div data-page-content className="w-full">
        <h1 className="sr-only">Get started</h1>
        <Hero />
      </div>
    </PageTransition>
  )
}
