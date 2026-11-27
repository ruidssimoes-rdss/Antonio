"use client"

import { CopyButton, Snippet } from "@/components/ui/copy-button"

import { Row } from "./row"

function CopyButtonDemo() {
  return (
    <div className="flex w-md max-w-full flex-col gap-8">
      <Row label="Icon only: ghost and outline">
        <CopyButton value="--control-edge" label="Copy token name" />
        <CopyButton value="#cccccb" label="Copy hex value" variant="outline" />
      </Row>
      <Row label="With text">
        <CopyButton value="/library/copy-button" label="Copy link" showLabel variant="outline" />
        <CopyButton value="Tomás Amaro" label="Copy name" showLabel variant="secondary" />
      </Row>
      <Row label="Snippet: a one line command">
        <Snippet command="npx shadcn@latest add button" />
        <Snippet command="npm run build && npx tsc --noEmit && npm run lint" />
      </Row>
    </div>
  )
}

export { CopyButtonDemo }
