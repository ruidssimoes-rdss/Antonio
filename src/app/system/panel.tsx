"use client"

import type { ReactNode } from "react"
import { cn } from "cn"

import type { PropsComponent } from "@/app/library/props"
import { useManager } from "@/app/get-started/commands"
import { forManager } from "@/app/get-started/install"
import { PromptIcon } from "@/components/site-icons"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

import { useSystem } from "./context"
import { CopyIconButton } from "./head-tools"

// The right panel: one thing at a time, switched at its top. The copy button
// beside the switch always copies what is showing.

type Page = { value: string; label: string; copy?: string; body: ReactNode }

type PanelProps = {
  pages: Page[]
  prompt?: string
  // The page it opens on, until another is picked.
  start?: string
}

function PanelPages({ pages, prompt, start = pages[0].value }: PanelProps) {
  const { panel, setPanel } = useSystem()
  const page = pages.find(({ value }) => value === panel) ?? pages.find(({ value }) => value === start) ?? pages[0]
  return (
    <>
      <div className="flex shrink-0 items-center gap-1 p-3 pb-0">
        {pages.length === 1 && <h2 className="mr-auto px-2 text-xs leading-7 font-medium">{page.label}</h2>}
        {pages.length > 1 && (
          <SegmentedControl size="sm" aria-label="Show" value={page.value} onValueChange={(next) => setPanel(String(next))} className="mr-auto">
            {pages.map(({ value, label: name }) => (
              <SegmentedControlItem key={value} value={value} className="after:absolute after:inset-x-0 after:-inset-y-1 pointer-coarse:after:-inset-y-3">
                {name}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        )}
        {prompt && <CopyIconButton value={prompt} label="Copy the prompt" icon={<PromptIcon />} />}
        {page.copy !== undefined && <CopyIconButton key={page.value} value={page.copy} label="Copy" />}
      </div>
      <div className="min-h-0 flex-1 site-scroll px-5 pt-5 pb-8">{page.body}</div>
    </>
  )
}

function Panel({ label, className, ...pages }: PanelProps & { label: string; className?: string }) {
  return (
    <aside aria-label={label} className={cn("flex min-h-0 min-w-0 flex-col site-card wide:col-span-2", className)}>
      <PanelPages {...pages} />
    </aside>
  )
}

// A comment written over several lines runs on, so it wraps to the panel. What
// is copied keeps its own lines.
const unwrapped = (code: string) => code.replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/\n +(?=\S)/g, " "))

// Strings in the accent, comments and imports a step back, the rest in ink.
const marks = /(\/\*[\s\S]*?\*\/|(?<![:"'`\w])\/\/[^\n]*)|("[^"\n]*"|`[^`]*`)|\b(import|from|export|const|let|function|return|type|satisfies)\b/g
function painted(code: string) {
  const out: ReactNode[] = []
  let at = 0
  for (const match of code.matchAll(marks)) {
    const [text, comment, string] = match
    out.push(code.slice(at, match.index), <span key={match.index} className={string && !comment ? "text-cobalt" : "text-faint"}>{text}</span>)
    at = match.index + text.length
  }
  out.push(code.slice(at))
  return out
}

function Code({ install, children }: { install?: string; children: string }) {
  return (
    <>
      {install && <InstallLine line={install} />}
      <pre tabIndex={0} dir="ltr" className="font-mono text-xs leading-relaxed wrap-break-word whitespace-pre-wrap outline-none">{painted(unwrapped(children))}</pre>
    </>
  )
}

// What adds it to an app, on top of the code that uses it.
function InstallLine({ line }: { line: string }) {
  const [manager] = useManager()
  const value = forManager(line, manager)
  return (
    <div className="mb-5 flex items-center justify-between gap-3 border-b border-border pb-4">
      <code className="font-mono text-xs wrap-anywhere">{value}</code>
      <CopyIconButton value={value} label="Copy the command" className="-mr-2" />
    </div>
  )
}

function Props({ components }: { components: PropsComponent[] }) {
  return (
    <div className="flex flex-col gap-8">
      {components.map((component) => (
        <section key={component.name}>
          <h2 className="font-mono text-xs text-muted-foreground">{component.name}</h2>
          <dl className="mt-1 divide-y divide-border">
            {component.props.map((prop) => (
              <div key={prop.name} className="grid grid-cols-[2fr_3fr] gap-4 py-3 font-mono text-xs leading-relaxed">
                <dt className="wrap-anywhere">
                  {prop.name}
                  {prop.required && <span className="text-muted-foreground">*</span>}
                </dt>
                <dd className="wrap-anywhere text-muted-foreground">
                  {prop.type}
                  {prop.default && <span className="block text-foreground">{prop.default}</span>}
                </dd>
              </div>
            ))}
            {component.props.length === 0 && component.also && (
              <div className="py-3 font-mono text-xs text-muted-foreground">{component.also.split(",")[0].replace(/\s*\(.*\)$/, "")}</div>
            )}
          </dl>
        </section>
      ))}
    </div>
  )
}

// A name and its value, a colour with its swatch.
type Fact = { name: string; value: string; swatch?: string; night?: boolean }

function Values({ facts }: { facts: Fact[] }) {
  return (
    <dl className="-mt-3 divide-y divide-border">
      {facts.map(({ name, value, swatch, night }) => (
        <div key={name} className="grid grid-cols-[1fr_2fr] items-center gap-4 py-3 font-mono text-xs leading-relaxed">
          <dt>{name}</dt>
          <dd className="flex min-w-0 items-center gap-3 text-muted-foreground">
            {swatch && (
              <span aria-hidden="true" className={night ? "dark" : "light"}>
                <span className="block rounded-sm bg-background">
                  <span className="block size-4 rounded-sm ring-1 ring-border ring-inset" style={{ background: swatch }} />
                </span>
              </span>
            )}
            <span className="min-w-0 wrap-anywhere">{value}</span>
          </dd>
        </div>
      ))}
    </dl>
  )
}

export { Code, Panel, PanelPages, Props, Values }
export type { Fact, Page }
