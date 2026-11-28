"use client"

import { CopyButton, Snippet } from "@/components/ui/copy-button"

import { Row } from "./row"

function CopyButtonDemo() {
  return (
    <div className="flex w-md max-w-full flex-col gap-8">
      <Row label="Icon only: ghost and outline">
        <CopyButton value="MR-2054" label="Copy booking ref" />
        <CopyButton value="WINTER26" label="Copy discount code" variant="outline" />
      </Row>
      <Row label="With text">
        <CopyButton value="/schools/ericeira" label="Copy link" showLabel variant="outline" />
        <CopyButton value="Tomás Amaro" label="Copy name" showLabel variant="secondary" />
      </Row>
      <Row label="Snippet: a one line command">
        <Snippet command="mare release 2.4 --tag" />
        <Snippet command="mare tides sync && mare release 2.4 --check" />
      </Row>
    </div>
  )
}

export { CopyButtonDemo }
