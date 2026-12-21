"use client"

import { useState, type ReactNode } from "react"
import { cn } from "cn"

import { ChevronDownIcon } from "@/components/icons"
import { CodeBlock, CodeBlockContent, CodeBlockCopyButton } from "@/components/ui/code-block"
import { useManager } from "@/app/get-started/commands"
import { forManager, managers } from "@/app/get-started/install"

// The docs boxes under a piece's stage: filled boxes on the panel, 16px
// corners, a quiet title in mono with Copy on the right, the code under it.
// A long file shows its first 16 lines, fading out, and a Show all button.

const copyIcon = "[&_svg:not([class*='size-'])]:size-3.5"
const shownLines = 16

function CodeBox({ title, value }: { title: string; value: string }) {
  const lines = value.split("\n").length
  const long = lines > shownLines + 4
  const [open, setOpen] = useState(false)
  const folded = long && !open
  return (
    <CodeBlock className="relative rounded-2xl border-0 bg-muted dark:bg-muted">
      <div className="flex h-10 items-center justify-between pr-1.5 pl-4 font-mono text-xs text-muted-foreground">
        <span className="truncate">{title}</span>
        <CodeBlockCopyButton value={value} size="icon-sm" className={copyIcon} />
      </div>
      <CodeBlockContent className={cn("px-4 pt-0 pb-4 text-xs leading-relaxed", folded && "max-h-88 overflow-hidden mask-b-from-40%")}>
        {value}
      </CodeBlockContent>
      {long && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className={cn(
            "mx-auto mb-3 flex h-7 items-center gap-1 rounded-full bg-card px-3 text-xs text-muted-foreground ring-1 ring-border hover:text-foreground",
            folded && "absolute inset-x-0 bottom-0 w-fit"
          )}
        >
          {open ? "Show less" : `Show all ${lines} lines`}
          <ChevronDownIcon className={cn("size-3.5", open && "rotate-180")} />
        </button>
      )}
    </CodeBlock>
  )
}

// Two choices in a filled pill, the chosen one dark.
function Pills<T extends string>({ value, options, onChange, label }: { value: T; options: readonly T[]; onChange: (next: T) => void; label: string }) {
  return (
    <div role="tablist" aria-label={label} className="inline-flex w-fit gap-1 rounded-xl bg-muted p-0.75">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          role="tab"
          aria-selected={value === option}
          onClick={() => onChange(option)}
          className={cn("h-7 rounded-lg px-3 text-xs", value === option ? "bg-foreground text-background dark:bg-accent dark:text-foreground" : "text-muted-foreground hover:text-foreground")}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

// The package managers as quiet tabs, the chosen one underlined. The
// choice is shared with every command box on the site.
function ManagerTabs() {
  const [manager, setManager] = useManager()
  return (
    <div role="tablist" aria-label="Package manager" className="flex gap-5">
      {managers.map((option) => (
        <button
          key={option}
          type="button"
          role="tab"
          aria-selected={manager === option}
          onClick={() => setManager(option)}
          className={cn(
            "relative h-7 text-xs",
            manager === option ? "text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-foreground" : "text-muted-foreground hover:text-foreground"
          )}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

const adds = { npm: "npm install", pnpm: "pnpm add", bun: "bun add", yarn: "yarn add" } as const

// A terminal box: the installer command, or the packages to add, written
// for the chosen package manager.
function Terminal({ line, packages }: { line?: string; packages?: string[] }) {
  const [manager] = useManager()
  const value = packages ? `${adds[manager]} ${packages.join(" ")}` : forManager(line ?? "", manager)
  return <CodeBox title="Terminal" value={value} />
}

type SourceFile = { path: string; content: string }

// Installation: Command (the installer, per package manager) or Manual
// (the packages to add, then each file to copy, at its path).
function Installation({ command, packages, files }: { command: string; packages: string[]; files: SourceFile[] }) {
  const [way, setWay] = useState<"Command" | "Manual">("Command")
  return (
    <div className="flex flex-col gap-4">
      <Pills label="Install with" value={way} options={["Command", "Manual"] as const} onChange={setWay} />
      <ManagerTabs />
      {way === "Command" ? (
        <Terminal line={command} />
      ) : (
        <>
          {packages.length > 0 && <Terminal packages={packages} />}
          {files.map((file) => (
            <CodeBox key={file.path} title={file.path} value={file.content} />
          ))}
        </>
      )}
    </div>
  )
}

function DocSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex min-w-0 flex-col gap-4">
      <h2 className="text-sm font-medium text-foreground">{title}</h2>
      {children}
    </section>
  )
}

export { CodeBox, DocSection, Installation }
export type { SourceFile }
