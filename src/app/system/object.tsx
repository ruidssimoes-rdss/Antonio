"use client"

import Link from "next/link"
import { useState, type ReactNode } from "react"
import { cn } from "cn"

import type { PropsComponent } from "@/app/library/props"
import { PageTransition } from "@/app/page-transition"
import { useManager } from "@/app/get-started/commands"
import { forManager, managers, type Manager } from "@/app/get-started/install"
import { ArrowRightIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { CodeBlock, CodeBlockContent, CodeBlockCopyButton } from "@/components/ui/code-block"
import { useCopied } from "@/components/ui/copy-button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

import { useSystem } from "./context"

// An object: anything in António that can be used. It fills the window as a
// stage, straight on the ground, and its inspector stands on the right with
// three pages: Use (its settings and how to add it), Code and Props. The
// window itself never scrolls; the inspector widens for code and the stage
// gives way. On a phone the stage comes first and the inspector's pages
// follow it down the page.

type Ref = { href: string; name: string }
type SourceFile = { path: string; content: string }
type Page = "use" | "code" | "props"

const icon = "[&_svg:not([class*='size-'])]:size-3.5"

function ObjectView({
  name,
  settings,
  command,
  prompt,
  files,
  components = [],
  related,
  screen = false,
  children,
}: {
  name: string
  // The object's own settings, as SettingRows.
  settings?: ReactNode
  command: string
  prompt: string
  // The example first, then the files the installer writes.
  files: SourceFile[]
  components?: PropsComponent[]
  related?: { title: string; list: Ref[] }
  // A screen lies on the ground as a sheet of its own; a piece sits on it.
  screen?: boolean
  children: ReactNode
}) {
  const { inspector } = useSystem()
  const [page, setPage] = useState<Page>("use")
  const pages: { value: Page; label: string }[] = [
    { value: "use", label: "Use" },
    { value: "code", label: "Code" },
    ...(components.length ? [{ value: "props" as const, label: "Props" }] : []),
  ]
  const wide = page === "code"
  return (
    <PageTransition key={name}>
      <main
        data-page-content
        className={cn(
          "lg:fixed lg:inset-0 lg:overflow-hidden",
          "[--inspector:0px]",
          inspector && (wide ? "lg:inspector-room-code" : "lg:inspector-room")
        )}
      >
        <section
          aria-label={`${name}, live`}
          className={cn(
            "flex min-w-0 flex-col transition-[right] duration-move ease-drum motion-reduce:transition-none lg:absolute lg:top-0 lg:right-(--inspector) lg:bottom-(--size-system-band) lg:left-0",
            screen ? "h-[72dvh] p-3 lg:h-auto lg:pb-0" : "min-h-[58dvh] lg:min-h-0 lg:overflow-auto lg:overscroll-contain"
          )}
        >
          {children}
        </section>

        <aside
          aria-label={`${name}, inspector`}
          data-system-inspector=""
          className={cn(
            "flex flex-col px-4 pb-28 lg:system-sheet lg:absolute lg:top-3 lg:right-3 lg:bottom-(--size-system-band) lg:overflow-hidden lg:p-0 lg:transition-[width,translate,visibility] lg:duration-move lg:ease-drum motion-reduce:transition-none",
            wide ? "lg:w-(--size-inspector-code)" : "lg:w-(--size-inspector)",
            !inspector && "lg:invisible lg:translate-x-[110%]"
          )}
        >
          <header className="flex flex-col gap-4 pt-6 pb-2 lg:p-5 lg:pb-0">
            <h1 className="text-heading font-medium tracking-(--text-heading--letter-spacing)">{name}</h1>
            <SegmentedControl aria-label="Inspector" value={page} onValueChange={(next) => setPage(next as Page)} fullWidth>
              {pages.map(({ value, label }) => (
                <SegmentedControlItem key={value} value={value}>
                  {label}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          </header>

          {page === "use" && (
              <div className="flex min-h-0 flex-1 flex-col gap-8 py-5 [scrollbar-width:none] lg:overflow-y-auto lg:px-5">
                {settings && <div className="flex flex-col">{settings}</div>}
                {related && related.list.length > 0 && (
                  <Group title={related.title}>
                    <div className="-mx-2.5 flex flex-col">
                      {related.list.map(({ href, name: other }) => (
                        <Link key={href} href={href} className="group flex h-9 items-center justify-between rounded-md px-2.5 text-sm hover:bg-muted lg:h-8">
                          {other}
                          <ArrowRightIcon className="size-3.5 text-quiet-foreground opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" />
                        </Link>
                      ))}
                    </div>
                  </Group>
                )}
              </div>
          )}
          {page === "code" && <Code files={files} />}
          {page === "props" && <Props components={components} />}
          <Add command={command} prompt={prompt} />
        </aside>
      </main>
    </PageTransition>
  )
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-1.5">
      <h2 className="text-xs text-muted-foreground">{title}</h2>
      {children}
    </section>
  )
}

// One setting: its name, and the control at the row's end.
function SettingRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-h-11 items-center justify-between gap-4 border-b border-border text-sm last:border-0">
      {label}
      <div className="flex shrink-0 items-center">{children}</div>
    </div>
  )
}

// A choice as a setting's control: side by side where the names are few and
// short, a menu where they are not.
function Choice({ label, value, options, onChange }: { label: string; value: string; options: { value: string; label: string; icon?: ReactNode }[]; onChange: (value: string) => void }) {
  const short = options.length <= 3 && (options.every((option) => option.icon) || options.reduce((sum, option) => sum + option.label.length, 0) <= 20)
  if (short) {
    return (
      <SegmentedControl size="sm" aria-label={label} value={value} onValueChange={onChange}>
        {options.map((option) => (
          <SegmentedControlItem key={option.value} value={option.value} aria-label={option.icon ? option.label : undefined}>
            {option.icon ?? option.label}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    )
  }
  return (
    <Select items={options} value={value} onValueChange={(next) => next && onChange(next)}>
      <SelectTrigger size="sm" aria-label={label} className="max-w-52">
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end" className="w-auto max-w-80">
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

// Adding it to an app, always in the same corner: the command for your
// package manager, and the prompt for your agent.
function Add({ command, prompt }: { command: string; prompt: string }) {
  const [manager, setManager] = useManager()
  const { copied, copy } = useCopied()
  const line = forManager(command, manager)
  return (
    <div className="flex flex-col gap-3 border-t border-border py-5 lg:p-5">
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">Add to your app</span>
        <Select value={manager} onValueChange={(next) => next && setManager(next as Manager)}>
          <SelectTrigger size="sm" aria-label="Package manager" className="-mr-2.5 border-transparent bg-transparent text-xs text-muted-foreground dark:bg-transparent hover:bg-accent">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="end" className="w-auto">
            {managers.map((each) => (
              <SelectItem key={each} value={each}>
                {each}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex h-10 items-center gap-2 rounded-xl bg-muted pr-1.5 pl-3">
        <code className="min-w-0 flex-1 truncate font-mono text-xs">{line}</code>
        <CodeBlockCopyButton value={line} size="icon-sm" className={icon} />
      </div>
      <Button className="h-9 rounded-xl" onClick={() => void copy(prompt)}>
        {copied ? "Copied" : "Copy prompt"}
      </Button>
    </div>
  )
}

function Code({ files }: { files: SourceFile[] }) {
  const [at, setAt] = useState("0")
  const file = files[Number(at)] ?? files[0]
  return (
    <div className="flex min-h-0 flex-1 flex-col py-5 lg:p-5">
      <CodeBlock className="flex min-h-0 flex-col rounded-xl border-0 bg-muted dark:bg-muted">
        <div className="flex h-10 shrink-0 items-center justify-between pr-1.5 pl-1.5">
          <Select items={files.map(({ path }, index) => ({ value: String(index), label: path }))} value={at} onValueChange={(next) => next && setAt(next)}>
            <SelectTrigger size="sm" aria-label="File" className="-ml-px border-transparent bg-transparent font-mono text-xs hover:bg-accent dark:bg-transparent">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="w-auto max-w-90">
              {files.map(({ path }, index) => (
                <SelectItem key={path} value={String(index)} className="font-mono text-xs">
                  {path}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <CodeBlockCopyButton value={file.content} size="icon-sm" className={icon} />
        </div>
        <CodeBlockContent className="min-h-0 flex-1 overflow-auto px-4 pt-1 pb-4 text-xs leading-relaxed">{file.content}</CodeBlockContent>
      </CodeBlock>
    </div>
  )
}

function Props({ components }: { components: PropsComponent[] }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-8 py-5 [scrollbar-width:none] lg:overflow-y-auto lg:px-5">
      {components.map((component) => (
        <section key={component.name}>
          <h2 className="font-mono text-xs text-muted-foreground">{component.name}</h2>
          <ul className="mt-1.5 divide-y divide-border">
            {component.props.map((prop) => (
              <li key={prop.name} className="flex flex-col gap-1 py-3">
                <div className="flex items-baseline justify-between gap-4 font-mono text-xs">
                  <span>
                    {prop.name}
                    {prop.required && <span className="text-muted-foreground">*</span>}
                  </span>
                  {prop.default && <span className="truncate text-muted-foreground">{prop.default}</span>}
                </div>
                <code className="font-mono text-xs break-words text-muted-foreground">{prop.type}</code>
              </li>
            ))}
            {component.props.length === 0 && component.also && (
              <li className="py-3 font-mono text-xs text-muted-foreground">{component.also.split(",")[0].replace(/\s*\(.*\)$/, "")}</li>
            )}
          </ul>
        </section>
      ))}
    </div>
  )
}

export { Choice, ObjectView, SettingRow }
export type { Ref, SourceFile }
