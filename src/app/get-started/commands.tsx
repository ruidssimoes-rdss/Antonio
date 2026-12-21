"use client"

import { SpecChip } from "@/app/foundations/spec-chip"

import * as React from "react"

import { AiSparkleFilledIcon, TerminalIcon } from "@/components/icons"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

import { forManager, managers, type Manager } from "./install"

// The visitor's package manager: one choice for every command block on the
// site, kept between visits. The server and the first paint show npm.
const key = "antonio-package-manager"
const changed = "antonio-package-manager-change"

function subscribe(onChange: () => void) {
  window.addEventListener(changed, onChange)
  window.addEventListener("storage", onChange)
  return () => {
    window.removeEventListener(changed, onChange)
    window.removeEventListener("storage", onChange)
  }
}

function readManager(): Manager {
  try {
    const stored = window.localStorage.getItem(key)
    return managers.includes(stored as Manager) ? (stored as Manager) : "npm"
  } catch {
    return "npm"
  }
}

function useManager() {
  const manager = React.useSyncExternalStore(subscribe, readManager, () => "npm" as Manager)
  const setManager = React.useCallback((next: Manager) => {
    try {
      window.localStorage.setItem(key, next)
    } catch {}
    window.dispatchEvent(new Event(changed))
  }, [])
  return [manager, setManager] as const
}

// A titled code block of terminal lines with its copy button, for Get
// started and its install page. As a prompt it wraps and carries the agent
// icon. Terminal lines that run the installer take a package manager
// switch in the header, npm, pnpm, bun and yarn, shared by every block.
function Commands({
  title,
  lines,
  prompt = false,
  wrap = false,
  plain = false,
  className,
}: {
  title: string
  lines: string[]
  prompt?: boolean
  // Wraps a line too long for its box instead of scrolling it.
  wrap?: boolean
  // A quiet title with no icon (Get started's first screen).
  plain?: boolean
  className?: string
}) {
  const [manager, setManager] = useManager()
  const switchable = !prompt && lines.some((line) => forManager(line, "pnpm") !== line)
  const value = lines.map((line) => (switchable ? forManager(line, manager) : line)).join("\n")
  return (
    <CodeBlock size="sm" className={className}>
      <CodeBlockHeader>
        <CodeBlockTitle className={plain ? "text-xs text-muted-foreground" : undefined}>
          {!plain && (prompt ? <AiSparkleFilledIcon /> : <TerminalIcon />)}
          {title}
        </CodeBlockTitle>
        <CodeBlockActions>
          {switchable ? (
            <SegmentedControl
              size="sm"
              aria-label="Package manager"
              value={manager}
              onValueChange={(next) => setManager(next as Manager)}
            >
              {managers.map((name) => (
                <SegmentedControlItem key={name} value={name}>
                  {name}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          ) : null}
          <CodeBlockCopyButton value={value} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent wrap={prompt || wrap}>{value}</CodeBlockContent>
    </CodeBlock>
  )
}

// The package manager switch on its own, for a section's label row: every
// command chip and block on the page follows it.
function ManagerSwitch() {
  const [manager, setManager] = useManager()
  return (
    <SegmentedControl size="sm" aria-label="Package manager" value={manager} onValueChange={(next) => setManager(next as Manager)}>
      {managers.map((name) => (
        <SegmentedControlItem key={name} value={name}>
          {name}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}

// One command as a specimen row's chip, in the chosen package manager.
function CommandChip({ line }: { line: string }) {
  const [manager] = useManager()
  return <SpecChip value={forManager(line, manager)} />
}

export { CommandChip, Commands, ManagerSwitch, useManager }
