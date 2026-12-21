import type { Metadata } from "next"
import { Link } from "@/components/ui/link"
import { PageTransition } from "@/app/page-transition"
import { DetailHead } from "@/app/page-intro"

import { Commands } from "./commands"
import { add, install, requirementsLine, siteUrl } from "./install"

export const metadata: Metadata = {
  title: "Get started",
  description: "What António is, how to add it to an app and how to point agents at it.",
}

// One prompt a coding agent can take from here to a working setup: install,
// learn António, and read it before building.
const agentPrompt = `Set up António in this app. Run ${install.setup[0]}, then ${add(["skill"])}. Before you build a screen, read ${siteUrl.replace("https://", "")}/llms.txt and build it from António's pieces.`

// The docs home: what António is in one line, then the install for agents
// and for you, then what it needs, in one 640 column under the trail like
// every other page. The steps in full are on /get-started/install.
export default function GetStarted() {
  return (
    <PageTransition>
      <div data-page-content className="flex w-full max-w-160 flex-col">
        <DetailHead title="Get started">
          A house style for apps and sites built with AI: warm paper, one cobalt signal, calm until touched. Rules an agent reads and a checker enforces.
        </DetailHead>
        <div className="flex flex-col gap-5">
          <Commands title="Prompt for your agent" lines={[agentPrompt]} prompt plain className="min-w-0" />
          <Commands title="Or run it yourself" lines={[...install.setup, install.example]} plain className="min-w-0" />
          <dl className="flex flex-col gap-1 pt-3 text-sm leading-5 text-muted-foreground">
            <div>
              <dt className="inline font-medium text-foreground">Requirements: </dt>
              <dd className="inline">{requirementsLine.replace(/^Needs /, "")}</dd>
            </div>
            <div>
              <dt className="inline">
                <Link href="/get-started/install" className="font-medium">Full install guide</Link>:{" "}
              </dt>
              <dd className="inline">brand, updates and options</dd>
            </div>
          </dl>
        </div>
      </div>
    </PageTransition>
  )
}
