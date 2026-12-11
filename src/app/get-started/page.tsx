import type { Metadata } from "next"
import { Link } from "@/components/ui/link"
import { PageTransition } from "@/app/page-transition"

import { Commands } from "./commands"
import { add, install, requirementsLine, siteUrl } from "./install"

export const metadata: Metadata = {
  title: "Get started",
  description: "What António is, how to add it to an app and how to point agents at it.",
}

// One prompt a coding agent can take from here to a working setup: install,
// learn António, and read it before building.
const agentPrompt = `Set up António in this app. Run ${install.setup[0]}, then ${add(["skill"])}. Before you build a screen, read ${siteUrl.replace("https://", "")}/llms.txt and build it from António's pieces.`

// The docs home's first screen: the install for agents and for you, then
// what it needs, one 400 column centred in the panel.
function Hero() {
  return (
    <div className="mx-auto flex w-full max-w-100 flex-col gap-5">
      <Commands title="Prompt for your agent" lines={[agentPrompt]} prompt plain className="min-w-0" />
      <Commands title="Or run it yourself" lines={[...install.setup, install.example]} plain className="min-w-0" />
      <div className="flex flex-col gap-5 rounded-md border border-border bg-muted p-2.5 text-xs leading-5">
        <p>
          <Link href="/get-started/install#requirements" className="font-medium">Requirements</Link>: {requirementsLine.replace(/^Needs /, "")}
        </p>
        <p>
          <Link href="/get-started/install" className="font-medium">Full install guide</Link>: brand, updates and options
        </p>
      </div>
    </div>
  )
}

// The docs home: the first screen and nothing under it, so it fits the
// panel. The steps in full are on /get-started/install.
export default function GetStarted() {
  return (
    <PageTransition>
      <div data-page-content className="flex w-full flex-col">
        <h1 className="sr-only">Get started</h1>
        <Hero />
      </div>
    </PageTransition>
  )
}
