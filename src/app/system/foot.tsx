"use client"

import type { ReactNode } from "react"
import { cn } from "cn"

import { useManager } from "@/app/get-started/commands"
import { forManager } from "@/app/get-started/install"
import { ChevronDownIcon, CheckIcon, CopyIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { useCopied } from "@/components/ui/copy-button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

import { bar, barIcon, chevron, Tip } from "./bars"

// The bars at a screen's foot, the same bars as at the top: what installs
// it, how it is shown, and its prompt.

function CopyIconButton({ value, label, className, icon }: { value: string; label: string; className?: string; icon?: ReactNode }) {
  const { copied, copy } = useCopied()
  return (
    <Tip label={copied ? "Copied" : label}>
      <Button variant="ghost" size="icon" aria-label={copied ? "Copied" : label} className={cn("text-faint", className)} onClick={() => void copy(value)}>
        {copied ? <CheckIcon /> : icon ?? <CopyIcon />}
      </Button>
    </Tip>
  )
}

function InstallBar({ line, className }: { line: string; className?: string }) {
  const [manager] = useManager()
  const value = forManager(line, manager)
  return (
    <div className={cn(bar, "pr-1.5 hover:bg-bar sm:pr-2.5", className)}>
      <code className="mr-auto truncate font-mono text-xs">{value}</code>
      <CopyIconButton value={value} label="Copy the command" className={barIcon} />
    </div>
  )
}

// The prompt: copied from its bar, read in the paper that opens over it.
function PromptBar({ prompt, lines, className }: { prompt: string; lines: string[]; className?: string }) {
  return (
    <Popover>
      <div className={cn("group/prompt relative flex rounded-md bg-bar transition-colors duration-quick ease-even hover:bg-lit has-data-popup-open:bg-lit", className)}>
        <PopoverTrigger className={cn(bar, "flex-1 gap-3 bg-transparent pr-3 hover:bg-transparent data-popup-open:bg-transparent")}>
          <span className="mr-auto">Prompt</span>
          <span aria-hidden="true" className="size-(--size-site-bar)" />
          <ChevronDownIcon className={cn(chevron, "rotate-180 in-data-popup-open:rotate-0")} />
        </PopoverTrigger>
        <CopyIconButton value={prompt} label="Copy the prompt" className={cn(barIcon, "absolute inset-y-0 right-10 my-auto")} />
      </div>
      <PopoverContent side="top" align="end" sideOffset={10} className="site-paper flex flex-col gap-2 site-menu px-5 py-4 text-sm shadow-paper">
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </PopoverContent>
    </Popover>
  )
}

function FootMenu({ label, value, className, children }: { label: string; value: string; className?: string; children: ReactNode }) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger className={cn(bar, "gap-3", className)}>
        <span className="mr-auto">{label}</span>
        <span className="truncate text-faint">{value}</span>
        <ChevronDownIcon className={cn(chevron, "rotate-180 in-data-popup-open:rotate-0")} />
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" sideOffset={10} className="w-(--anchor-width) site-menu">
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export { CopyIconButton, FootMenu, InstallBar, PromptBar }
