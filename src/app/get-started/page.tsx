import type { Metadata } from "next"

import { Detail, Part } from "@/app/system/detail"
import { Command, Row, Rows } from "@/app/system/document"
import { CodeBlock, CopyIt } from "@/app/system/example"
import { neighbours } from "@/app/system/places"

import { ManagerSwitch } from "./commands"
import { add, install, requirements, siteUrl } from "./install"

export const metadata: Metadata = {
  title: "Get started",
  description: "What António is, how to add it to an app and how to point agents at it.",
}

// One prompt a coding agent can take from here to a working setup: install,
// learn António, and read it before building.
const agentPrompt = `Set up António in this app. Run ${install.setup[0]}, then ${add(["skill"])}. Before you build a screen, read ${siteUrl.replace("https://", "")}/llms.txt and build it from António's pieces.`

// Get started: hand it to your agent, or run it yourself.
export default function GetStarted() {
  return (
    <Detail
      name="Get started"
      {...neighbours("/get-started")}
      parts={[
        { id: "with-your-agent", name: "With your agent" },
        { id: "by-hand", name: "By hand" },
        { id: "your-app-needs", name: "Your app needs" },
      ]}
    >
      <Part first name="With your agent" action={<CopyIt value={agentPrompt} label="Copy the prompt" />}>
        <CodeBlock wrap>{agentPrompt}</CodeBlock>
      </Part>
      <Part name="By hand" action={<ManagerSwitch />}>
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
      </Part>
      <Part name="Your app needs">
        <Rows>
          {requirements.map(({ name, need }) => (
            <Row key={name} label={name}>
              <span className="text-muted-foreground">{need.charAt(0).toUpperCase() + need.slice(1)}</span>
            </Row>
          ))}
        </Rows>
      </Part>
    </Detail>
  )
}
