"use client"

import { useState } from "react"

import { useManager } from "@/app/get-started/commands"
import { forManager } from "@/app/get-started/install"

import { Rule } from "./detail"
import { CodeBlock, CopyIt, Switcher } from "./example"
import type { SourceFile } from "./files"

// How to add what is on the page: the command, or the files themselves.
function Install({ command, files = [] }: { command: string; files?: SourceFile[] }) {
  const [by, setBy] = useState<"cli" | "manual">("cli")
  const [manager] = useManager()
  const line = forManager(command, manager)
  return (
    <>
      <Rule />
      <h2 id="installation" className="sr-only">
        Installation
      </h2>
      <div className="flex h-9 items-center justify-between gap-3 md:justify-end">
        <CopyIt value={by === "cli" ? line : files.map(({ content }) => content).join("\n\n")} label={by === "cli" ? "Copy the command" : "Copy the code"} />
        {files.length > 0 && <Switcher label="Install with" options={{ cli: "CLI", manual: "Manual" }} value={by} onValue={setBy} />}
      </div>
      {by === "cli" ? (
        <CodeBlock className="mt-3">{line}</CodeBlock>
      ) : (
        files.map(({ path, content }) => (
          <CodeBlock key={path} className="mt-3 h-120">
            {files.length > 1 ? `// ${path}\n\n${content}` : content}
          </CodeBlock>
        ))
      )}
    </>
  )
}

export { Install }
