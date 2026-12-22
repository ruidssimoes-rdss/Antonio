"use client"

import type { ReactNode } from "react"

import { useManager } from "@/app/get-started/commands"
import { forManager } from "@/app/get-started/install"
import { Button } from "@/components/ui/button"
import { CodeBlockCopyButton } from "@/components/ui/code-block"
import { useCopied } from "@/components/ui/copy-button"

// A document: a title, then sections of rows, straight on the ground in one
// column. Only what you take away with you, a command or a prompt, sits in a
// well.

// Under the wide step the lit tab above already says the name.
function DocumentTitle({ children }: { children: ReactNode }) {
  return <h1 className="not-wide:sr-only text-heading font-medium tracking-(--text-heading--letter-spacing)">{children}</h1>
}

function DocumentSection({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="mt-12 flex flex-col gap-4 not-wide:first-of-type:mt-0">
      <div className="flex min-h-7 items-center justify-between gap-4">
        <h2 className="text-section font-medium">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}

function Rows({ children }: { children: ReactNode }) {
  return <ul className="divide-y divide-border border-y border-border text-sm">{children}</ul>
}

// What it is on the left, what it takes on the right.
function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <li className="flex min-h-14 items-center justify-between gap-x-6 gap-y-2 py-2 max-sm:flex-col max-sm:items-start max-sm:py-4">
      <span className="shrink-0">{label}</span>
      {children}
    </li>
  )
}

// A command in a well with its copy button, in the reader's package manager.
function Command({ line }: { line: string }) {
  const [manager] = useManager()
  const value = forManager(line, manager)
  return (
    <span className="flex h-10 w-full min-w-0 items-center gap-2 rounded-xl bg-muted pr-1.5 pl-3 sm:w-100">
      <code className="min-w-0 flex-1 truncate font-mono text-xs">{value}</code>
      <CodeBlockCopyButton value={value} size="icon-sm" className="[&_svg:not([class*='size-'])]:size-3.5" />
    </span>
  )
}

function Prompt({ children }: { children: string }) {
  const { copied, copy } = useCopied()
  return (
    <div className="flex flex-col gap-6 rounded-xl bg-muted p-5">
      <p className="text-sm leading-6">{children}</p>
      <Button className="h-9 min-w-30 self-start rounded-xl px-4" onClick={() => void copy(children)}>
        {copied ? "Copied" : "Copy prompt"}
      </Button>
    </div>
  )
}

export { Command, DocumentSection, DocumentTitle, Prompt, Row, Rows }
