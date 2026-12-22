"use client"

import type { ReactNode } from "react"
import { cn } from "cn"

import { useManager } from "@/app/get-started/commands"
import { forManager } from "@/app/get-started/install"

import { CopyIt } from "./example"

// What the documents are made of: a list of rows in the table's own box, and a
// command with its copy button.

const listBox = "divide-y divide-border rounded-xl bg-background shadow-xs inset-ring inset-ring-border site-sm"

function Rows({ children }: { children: ReactNode }) {
  return <ul className={listBox}>{children}</ul>
}

// The same box round something that is not rows.
function Box({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn(listBox, className)}>{children}</div>
}

// What it is on the left, what it takes on the right.
function Row({ label, children }: { label: ReactNode; children?: ReactNode }) {
  return (
    <li className="flex min-h-13 items-center justify-between gap-x-6 gap-y-1 px-4 py-2 max-md:flex-col max-md:items-start max-md:py-3">
      <span className="font-strong">{label}</span>
      {children}
    </li>
  )
}

// A command, in the reader's package manager.
function Command({ line }: { line: string }) {
  const [manager] = useManager()
  const value = forManager(line, manager)
  return (
    <span className="flex max-w-full min-w-0 items-center gap-2">
      <code className="min-w-0 truncate font-mono text-muted-foreground">{value}</code>
      <CopyIt value={value} label="Copy the command" />
    </span>
  )
}

export { Box, Command, Row, Rows }
