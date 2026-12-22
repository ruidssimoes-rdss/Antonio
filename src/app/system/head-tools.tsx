"use client"

import type { ReactNode } from "react"
import { cn } from "cn"

import { useManager } from "@/app/get-started/commands"
import { forManager } from "@/app/get-started/install"
import { CheckIcon, CopyIcon, LayersIcon } from "@/components/icons"
import { PromptIcon } from "@/components/site-icons"
import { Button } from "@/components/ui/button"
import { useCopied } from "@/components/ui/copy-button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

import { Tip } from "./bars"

// What a page's head offers: the command that installs it, how it is shown,
// and its prompt.

function CopyIconButton({ value, label, className, icon }: { value: string; label: string; className?: string; icon?: ReactNode }) {
  const { copied, copy } = useCopied()
  return (
    <Tip label={copied ? "Copied" : label}>
      <Button variant="ghost" size="icon" aria-label={copied ? "Copied" : label} className={cn("text-faint pointer-coarse:size-11", className)} onClick={() => void copy(value)}>
        {copied ? <CheckIcon /> : icon ?? <CopyIcon />}
      </Button>
    </Tip>
  )
}

// The command that adds what is on the page.
function InstallLine({ line, className }: { line: string; className?: string }) {
  const [manager] = useManager()
  const value = forManager(line, manager)
  return (
    <div className={cn("flex h-9 min-w-0 items-center gap-1 rounded-md bg-bar pr-1 pl-3 pointer-coarse:h-11", className)}>
      <code className="truncate font-mono text-xs">{value}</code>
      <CopyIconButton value={value} label="Copy the command" />
    </div>
  )
}

// The prompt: copied in one press, read in the paper beside it.
function PromptMenu({ prompt, lines }: { prompt: string; lines: string[] }) {
  return (
    <Popover>
      <Tip label="Prompt">
        <PopoverTrigger render={<Button variant="ghost" size="icon" aria-label="Prompt" className="pointer-coarse:size-11" />}>
          <PromptIcon />
        </PopoverTrigger>
      </Tip>
      <PopoverContent align="end" className="site-paper flex flex-col gap-3 site-menu p-4 text-sm shadow-paper">
        <div className="flex flex-col gap-2">
          {lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <CopyPrompt prompt={prompt} />
      </PopoverContent>
    </Popover>
  )
}

function CopyPrompt({ prompt }: { prompt: string }) {
  const { copied, copy } = useCopied()
  return <Button onClick={() => void copy(prompt)}>{copied ? "Copied" : "Copy prompt"}</Button>
}

function ViewMenu({ children }: { children: ReactNode }) {
  return (
    <DropdownMenu>
      <Tip label="View">
        <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="View" className="pointer-coarse:size-11" />}>
          <LayersIcon />
        </DropdownMenuTrigger>
      </Tip>
      <DropdownMenuContent align="end" className="w-60 site-menu">
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export { CopyIconButton, InstallLine, PromptMenu, ViewMenu }
