"use client"

import Link from "next/link"
import { useEffect, useState, type ReactNode } from "react"
import { cn } from "cn"

import type { PropsComponent } from "@/app/library/props"
import { ArrowLeftIcon, ArrowRightIcon, ChevronDownIcon, ListViewIcon } from "@/components/icons"
import { useCopied } from "@/components/ui/copy-button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

import { anchor, CodeBlock, CopyIt, Examples, focus, type ExampleCode } from "./example"
import { Tip } from "./tip"

// A piece's page, top to bottom: its name, the first example, how to install
// it, every other example, its props, and the pieces before and after it.

type Neighbour = { href: string; name: string } | undefined
type SourceFile = { path: string; content: string }

const raised = "bg-background shadow-xs inset-ring inset-ring-control-edge transition-colors duration-quick ease-even hover:bg-muted"

function CopyMenu({ copies }: { copies: { label: string; value: string }[] }) {
  const { copied, copy } = useCopied()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className={cn("site-sm flex items-center gap-1 rounded-md py-1 pr-1.5 pl-2 font-strong text-muted-foreground transition-colors duration-quick ease-even hover:bg-muted data-popup-open:bg-muted", focus)}>
        {copied ? "Copied" : "Copy"}
        <ChevronDownIcon className="size-4 text-quiet-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        {copies.map(({ label, value }) => (
          <DropdownMenuItem key={label} onClick={() => void copy(value)}>
            {label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function Step({ to, label, children }: { to: Neighbour; label: string; children: ReactNode }) {
  if (!to) return null
  return (
    <Tip label={to.name}>
      <Link href={to.href} aria-label={`${label}, ${to.name}`} className={cn("inline-flex size-7 items-center justify-center rounded-md text-quiet-foreground hover:text-muted-foreground pointer-coarse:relative pointer-coarse:after:absolute pointer-coarse:after:-inset-y-2 pointer-coarse:after:-inset-x-1 [&_svg]:size-4", raised, focus)}>
        {children}
      </Link>
    </Tip>
  )
}

const heading = "site-xl scroll-mt-24 font-strong"
const Rule = () => <div aria-hidden="true" className="my-10 site-dots md:my-12" />

function Install({ command, files }: { command: string; files: SourceFile[] }) {
  const [by, setBy] = useState<"cli" | "manual">("cli")
  return (
    <>
      <div role="group" aria-label="Install with" className="mt-8 flex gap-3 border-b border-border">
        {(["cli", "manual"] as const).map((each) => (
          <button
            key={each}
            type="button"
            aria-pressed={by === each}
            onClick={() => setBy(each)}
            className={cn("site-sm -mb-px border-b-2 border-transparent px-1 pb-2.5 font-strong text-muted-foreground transition-colors duration-quick ease-even hover:text-foreground aria-pressed:border-foreground aria-pressed:text-foreground", focus)}
          >
            {each === "cli" ? "CLI" : "Manual"}
          </button>
        ))}
      </div>
      {by === "cli" ? (
        <Copyable value={command} />
      ) : (
        files.map(({ path, content }) => (
          <div key={path} className="mt-8">
            <h3 className="site-sm font-mono text-muted-foreground">{path}</h3>
            <Copyable value={content} className="mt-3 *:first:h-120" />
          </div>
        ))
      )}
    </>
  )
}

function Copyable({ value, className = "mt-8" }: { value: string; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <CodeBlock>{value}</CodeBlock>
      <div className="absolute top-6 right-6 rounded-md bg-background">
        <CopyIt value={value} />
      </div>
    </div>
  )
}

const cell = "border-t border-border px-4 py-3 align-top"
const headCell = "site-xs px-4 py-2 font-strong text-muted-foreground"

function PropsTable({ component }: { component: PropsComponent }) {
  if (!component.props.length) return null
  return (
    <section className="mt-8">
      <h3 className="site-lg font-strong">{component.name}</h3>
      <div className="mt-5 site-strip rounded-xl bg-background shadow-xs inset-ring inset-ring-border">
        <table className="w-full min-w-200 table-fixed border-collapse text-left site-sm">
          <colgroup>
            <col className="w-[22%]" />
            <col className="w-[24%]" />
            <col className="w-[12%]" />
            <col className="w-[42%]" />
          </colgroup>
          <thead className="bg-muted">
            <tr>
              {["Prop", "Type", "Default", "Description"].map((name) => (
                <th key={name} scope="col" className={headCell}>
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {component.props.map((prop) => (
              <tr key={prop.name}>
                <th scope="row" className={`${cell} font-mono font-strong wrap-anywhere`}>
                  {prop.name}
                  {prop.required && <span className="text-muted-foreground">*</span>}
                </th>
                <td className={cn(cell, "font-mono wrap-anywhere text-muted-foreground")}>{prop.type}</td>
                <td className={cn(cell, "font-mono wrap-anywhere text-muted-foreground")}>{prop.default ?? "-"}</td>
                <td className={cn(cell, "text-muted-foreground")}>{prop.description || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

// The parts of the page, beside it where there is room.
function OnThisPage({ parts }: { parts: { id: string; name: string }[] }) {
  const [at, setAt] = useState("")
  useEffect(() => {
    const read = () => {
      const passed = parts.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 140)
      setAt(passed.at(-1)?.id ?? "")
    }
    read()
    window.addEventListener("scroll", read, { passive: true })
    return () => window.removeEventListener("scroll", read)
  }, [parts])
  return (
    <nav aria-label="On this page" className="sticky top-24 mt-24 ml-8 hidden w-54 shrink-0 self-start 2xl:block">
      <p className="site-xs flex items-center gap-2 font-strong">
        <ListViewIcon className="size-4 text-quiet-foreground" />
        On this page
      </p>
      <ul className="mt-4 flex flex-col gap-2 border-l-2 border-border">
        {parts.map(({ id, name }) => (
          <li key={id} className="flex">
            <a
              href={`#${id}`}
              aria-current={at === id ? "location" : undefined}
              className={cn("site-sm -ml-0.5 border-l-2 border-transparent pl-3 font-strong text-muted-foreground transition-colors duration-quick ease-even hover:text-foreground aria-[current]:border-foreground aria-[current]:text-foreground", focus)}
            >
              {name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function PiecePage({
  name,
  code,
  prompt,
  command,
  files,
  examples,
  components,
  previous,
  next,
  children,
}: {
  name: string
  code: string
  prompt: string
  command: string
  files: SourceFile[]
  examples: ExampleCode[]
  components: PropsComponent[]
  previous: Neighbour
  next: Neighbour
  // The piece's demos: one tree, drawn once for the first example and once
  // for the others.
  children: ReactNode
}) {
  const others = examples.slice(1)
  const value = { list: examples, fallback: code, title: name }
  const parts = [
    { id: "installation", name: "Installation" },
    ...(others.length ? [{ id: "examples", name: "Examples" }] : []),
    ...others.map((each) => ({ id: anchor(each.name), name: each.name })),
    ...(components.length ? [{ id: "props", name: "Props" }] : []),
  ]
  // Whatever a demo wraps its examples in gives way to the page's own column.
  const column = "contents [&_:has(>[data-example])]:contents"
  return (
    <div className="flex">
      <article className="mx-auto w-full max-w-304 min-w-0">
        <header className="mb-10 flex items-start justify-between gap-2">
          <h1 className="site-title font-strong">{name}</h1>
          <div className="mt-0.75 flex shrink-0 items-center gap-2">
            <CopyMenu
              copies={[
                { label: "Code", value: code },
                { label: "Prompt", value: prompt },
                { label: "Command", value: command },
              ]}
            />
            <Step to={previous} label="Previous">
              <ArrowLeftIcon />
            </Step>
            <Step to={next} label="Next">
              <ArrowRightIcon />
            </Step>
          </div>
        </header>
        <div className={column}>
          <Examples.Provider value={{ ...value, part: "first" }}>{children}</Examples.Provider>
        </div>
        <Rule />
        <h2 id="installation" className={heading}>
          Installation
        </h2>
        <Install command={command} files={files} />
        {others.length > 0 && (
          <>
            <Rule />
            <h2 id="examples" className={heading}>
              Examples
            </h2>
            <div className={column}>
              <Examples.Provider value={{ ...value, part: "rest" }}>{children}</Examples.Provider>
            </div>
          </>
        )}
        {components.length > 0 && (
          <>
            <Rule />
            <h2 id="props" className={heading}>
              Props
            </h2>
            {components.map((component) => (
              <PropsTable key={component.name} component={component} />
            ))}
          </>
        )}
        <Rule />
        <nav aria-label="Next pieces" className="flex justify-between gap-3">
          {previous ? (
            <Link href={previous.href} className={cn("site-sm inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-strong", raised, focus)}>
              <ArrowLeftIcon className="size-4 text-quiet-foreground" />
              {previous.name}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={next.href} className={cn("site-sm inline-flex items-center gap-1.5 rounded-lg px-3 py-2 font-strong", raised, focus)}>
              {next.name}
              <ArrowRightIcon className="size-4 text-quiet-foreground" />
            </Link>
          )}
        </nav>
      </article>
      <OnThisPage parts={parts} />
    </div>
  )
}

export { PiecePage, Rule }
