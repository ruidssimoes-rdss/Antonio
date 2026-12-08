import type { Metadata } from "next"
import { cn } from "cn"

import { CopyButton } from "@/components/ui/copy-button"
import { GlassMark } from "@/components/ui/glass-mark"
import { Link } from "@/components/ui/link"
import { SplitLayout } from "@/components/ui/split-layout"
import { PageTransition } from "@/app/page-transition"
import { latestRelease } from "@/lib/changelog"

import { Commands } from "./commands"
import { add, install, requirementsLine, siteUrl } from "./install"

export const metadata: Metadata = {
  title: "Get started",
  description: "What António is, how to add it to an app and how to point agents at it.",
}

// The docs home's first screen: two halves on Split Layout, on the panel's
// own ground (12 in from its edge, 12 apart). Start, the mark on its own,
// edge to edge. End, what António is, the install for agents and for you
// and, at the foot, the latest release with a link to the Changelog; a
// hidden copy of that line at the top keeps the middle centred. From an 896
// panel the halves sit side by side and fill its height; below, they stack.
// The release line is the newest day of CHANGELOG.md, read at build, so it
// moves on with every release by itself.
function Release({ hidden = false }: { hidden?: boolean }) {
  const latest = latestRelease()
  if (!latest) return null
  return (
    <p aria-hidden={hidden || undefined} className={cn("text-xs text-muted-foreground", hidden && "invisible")}>
      <span>
        {latest.version && `${latest.version}. `}
        {latest.text}
      </span>{" "}
      <span className="font-medium whitespace-nowrap">
        {hidden ? "See the changelog →" : <Link href="/changelog">See the changelog →</Link>}
      </span>
    </p>
  )
}

// One prompt a coding agent can take from here to a working setup: install,
// learn António, and read it before building.
const agentPrompt = `Set up António in this app. Run ${install.setup[0]}, then ${add(["skill"])}. Before you build a screen, read ${siteUrl.replace("https://", "")}/llms.txt and build it from António's pieces.`

function Hero() {
  return (
    <SplitLayout
      ground="plain"
      stackBelow={896}
      inset={{ start: "none" }}
      labels={{ start: "Glass Mark", end: "António" }}
      start={
        <div className="relative min-h-60 flex-1 overflow-hidden">
          <GlassMark className="size-full" />
          <CopyButton value={add(["glass-mark"])} label="Copy the Glass Mark's add command" className="absolute top-3 right-3" />
        </div>
      }
      end={
        <div className="flex min-w-0 flex-1 flex-col gap-10">
          <div className="@max-4xl/split-layout:hidden">
            <Release hidden />
          </div>
          <div className="my-auto flex w-full flex-col gap-6">
            <div className="flex flex-col gap-6">
              <p className="text-sm text-foreground">A component library for calm product UI.</p>
              <p className="text-sm text-muted-foreground">Owned code, shared tokens and motion, in Day and Night.</p>
            </div>
            <div className="flex flex-col gap-3">
              <Commands title="Prompt for your agent" lines={[agentPrompt]} prompt className="min-w-0" />
              <Commands title="Or run it yourself" lines={[...install.setup, install.example]} className="min-w-0" />
            </div>
            <div className="flex flex-col gap-2 text-xs text-muted-foreground">
              <p>
                <Link href="/get-started/install#requirements">Requirements</Link>: {requirementsLine.replace(/^Needs /, "")}
              </p>
              <p>
                <Link href="/get-started/install">Full install guide</Link>: brand, updates and options
              </p>
            </div>
          </div>
          <Release />
        </div>
      }
    />
  )
}

// The docs home: the first screen and nothing under it, so it fits the
// panel. The steps in full are on /get-started/install.
export default function GetStarted() {
  return (
    <PageTransition>
      <div data-page-content className="flex h-full min-h-0 w-full flex-1 flex-col">
        <h1 className="sr-only">Get started</h1>
        <Hero />
      </div>
    </PageTransition>
  )
}
