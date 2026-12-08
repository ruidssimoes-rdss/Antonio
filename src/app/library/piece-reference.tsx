import type { ReactNode } from "react"
import { cn } from "cn"

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Commands } from "@/app/get-started/commands"
import { itemsIn } from "@/app/get-started/install"
import { splitImports } from "@/app/library/prompt"

import { importedComponents, type PropsComponent as Component } from "./props"

// A piece page's reference, for people reading the page rather than an
// agent reading its .md, all under the one stage (rule 13: nothing written
// above it): how to use it, the install command and the import, then the
// props tables, read from the source by scripts/props.mjs. 40 apart.

// What a component also takes, in plain words for an element.
function alsoLine(also: string) {
  if (!also) return ""
  const element = also.match(/^<([a-z0-9]+)>$/)
  return element ? `every prop of a <${element[1]}>` : `the props of ${also}`
}

// How to use the piece: its Use notes, one line each.
function UseNotes({ use }: { use: string[] }) {
  return (
    <section aria-labelledby="piece-use" className="flex min-w-0 flex-col gap-2">
      <h2 id="piece-use" className="text-sm font-medium">
        Use
      </h2>
      <ul className="flex flex-col gap-1.5 text-sm leading-5 text-muted-foreground">
        {use.map((line) => (
          <li key={line} className="flex gap-2">
            <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-quiet-foreground" />
            <span>{line}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function PieceHead({
  name,
  use,
  install,
  code,
}: {
  name: string
  // Kept for callers: the page's line is for screen readers (PageIntro).
  description?: string
  // Without use, the head is the name, the line and the commands only;
  // the notes then sit under the demos with the props (PieceProps use).
  use?: string[]
  install: string
  code: string
}) {
  const { imports } = splitImports(code)
  return (
    <section aria-label={`Using ${name}`} className="flex flex-col">
      <div className={cn("grid gap-x-10 gap-y-6", use ? "lg:grid-cols-2" : "lg:max-w-1/2")}>
        {use && <UseNotes use={use} />}
        <div className="flex min-w-0 flex-col gap-3">
          <Commands title="Install" lines={[install]} className="min-w-0" />
          {imports && (
            <CodeBlock size="sm" className="min-w-0">
              <CodeBlockHeader>
                <CodeBlockTitle>Import</CodeBlockTitle>
                <CodeBlockActions>
                  <CodeBlockCopyButton value={imports} />
                </CodeBlockActions>
              </CodeBlockHeader>
              <CodeBlockContent>{imports}</CodeBlockContent>
            </CodeBlock>
          )}
        </div>
      </div>
    </section>
  )
}

function Mono({ children, className }: { children: ReactNode; className?: string }) {
  return <code className={cn("font-mono text-xs", className)}>{children}</code>
}

// A union wraps between its members, never inside one ("icon-xs" stays
// whole), and each bar stays at the end of its line; a member longer than
// the cell may still break.
function TypeTokens({ type }: { type: string }) {
  const parts = type.split(" | ")
  return parts.map((part, i) => (
    <span key={i}>
      <span className={part.length <= 32 ? "whitespace-nowrap" : undefined}>
        {part}
        {i < parts.length - 1 && " |"}
      </span>
      {i < parts.length - 1 && " "}
    </span>
  ))
}

function PropsTable({ component }: { component: Component }) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <h3 className="text-sm font-medium">
        <Mono className="text-sm">{component.name}</Mono>
      </h3>
      <Table className="min-w-160">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            {["Prop", "Type", "Default", "What it does"].map((label) => (
              <TableHead key={label} className="h-auto py-2 text-xs font-normal text-muted-foreground">
                {label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {component.props.map((prop) => (
            <TableRow key={prop.name} className="align-top hover:bg-transparent">
              <TableCell className="py-3">
                <Mono>
                  {prop.name}
                  {prop.required && <span className="text-muted-foreground"> (required)</span>}
                </Mono>
              </TableCell>
              <TableCell className="min-w-48 max-w-80 py-3 whitespace-normal">
                <Mono className="break-words text-muted-foreground">
                  <TypeTokens type={prop.type} />
                </Mono>
              </TableCell>
              <TableCell className="py-3">{prop.default ? <Mono className="text-muted-foreground">{prop.default}</Mono> : null}</TableCell>
              <TableCell className="w-full min-w-60 py-3 whitespace-normal text-muted-foreground">{prop.description}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {component.also && <p className="text-xs text-muted-foreground">Also takes {alsoLine(component.also)}.</p>}
    </div>
  )
}

// Under the demos: a table for each imported component with props of its
// own, then one line for the parts that only pass their props on.
function PieceProps({ code, use }: { code: string; use?: string[] }) {
  const components = importedComponents(code)
  const withProps = components.filter(({ component }) => component.props.length > 0)
  const plain = components.filter(({ component }) => component.props.length === 0)
  if (components.length === 0 && !use) return null
  const byAlso = new Map<string, string[]>()
  for (const { component } of plain) byAlso.set(component.also, [...(byAlso.get(component.also) ?? []), component.name])
  const files = itemsIn(code)
  return (
    <div className="mt-10 mb-10 flex flex-col gap-10">
      {use && <UseNotes use={use} />}
      {components.length > 0 && (
        <section aria-labelledby="piece-props" className="flex flex-col gap-6">
          <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
            <h2 id="piece-props" className="text-sm font-medium">
              Props
            </h2>
            <p className="text-sm text-muted-foreground md:text-right">
              Read from the source of {files.map((file) => `${file}.tsx`).join(", ")}.
            </p>
          </div>
          <div className="flex flex-col gap-8 overflow-x-auto">
            {withProps.map(({ component }) => (
              <PropsTable key={component.name} component={component} />
            ))}
          </div>
          {[...byAlso.entries()].map(([also, names]) => (
            <p key={also || "none"} className="text-sm text-muted-foreground">
              {names.map((name, index) => (
                <span key={name}>
                  {index > 0 && (index === names.length - 1 ? " and " : ", ")}
                  <Mono className="text-foreground">{name}</Mono>
                </span>
              ))}{" "}
              {names.length === 1
                ? also
                  ? `takes ${alsoLine(also)}, and nothing of its own.`
                  : "takes no props of its own."
                : also
                  ? `take ${alsoLine(also)}, and nothing of their own.`
                  : "take no props of their own."}
            </p>
          ))}
        </section>
      )}
    </div>
  )
}

export { PieceHead, PieceProps }
