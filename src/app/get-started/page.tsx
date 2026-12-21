import type { Metadata } from "next"
import { Link } from "@/components/ui/link"
import { PageTransition } from "@/app/page-transition"
import { Command, DocumentSection, DocumentTitle, Prompt, Row, Rows } from "@/app/system/document"

import { ManagerSwitch } from "./commands"
import { add, install, requirements, siteUrl } from "./install"

export const metadata: Metadata = {
  title: "Get started",
  description: "What António is, how to add it to an app and how to point agents at it.",
}

// One prompt a coding agent can take from here to a working setup: install,
// learn António, and read it before building.
const agentPrompt = `Set up António in this app. Run ${install.setup[0]}, then ${add(["skill"])}. Before you build a screen, read ${siteUrl.replace("https://", "")}/llms.txt and build it from António's pieces.`

// Get started, a document: hand it to your agent, or run it yourself.
export default function GetStarted() {
  return (
    <PageTransition>
      <div data-page-content className="flex w-full flex-col">
        <DocumentTitle>Get started</DocumentTitle>
        <DocumentSection title="With your agent">
          <Prompt>{agentPrompt}</Prompt>
        </DocumentSection>
        <DocumentSection title="By hand" action={<ManagerSwitch />}>
          <Rows>
            <Row label="Set up your app">
              <Command line={install.setup[0]} />
            </Row>
            <Row label="Add a piece">
              <Command line={install.example} />
            </Row>
            <Row label="Add a first screen">
              <Command line={install.starter} />
            </Row>
            <Row label="Update">
              <Command line={install.update} />
            </Row>
          </Rows>
        </DocumentSection>
        <DocumentSection title="Your app needs" action={<Link href="/get-started/install" className="text-sm">Install guide</Link>}>
          <Rows>
            {requirements.map(({ name, need }) => (
              <Row key={name} label={name}>
                <span className="text-muted-foreground">{need.charAt(0).toUpperCase() + need.slice(1)}</span>
              </Row>
            ))}
          </Rows>
        </DocumentSection>
      </div>
    </PageTransition>
  )
}
