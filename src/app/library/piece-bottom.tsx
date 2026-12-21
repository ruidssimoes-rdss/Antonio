"use client"

import { useState, type ReactNode } from "react"
import { cn } from "cn"

import { ArrowUpRightIcon, ChevronRightIcon } from "@/components/icons"
import { buttonVariants } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { CodeBlockContent, CodeBlockCopyButton, CodeBlock } from "@/components/ui/code-block"
import { SpecChip } from "@/app/foundations/spec-chip"
import { SpecItem, SpecList, SpecSection, specColumn } from "@/app/foundations/spec-list"
import { PageFoot } from "@/app/foundations/page-foot"

import type { Prop, PropsComponent } from "./props"

// The part of a piece page under the stage, in the Foundations list grammar:
// a Show code row under the stage, then one 768 column with the Use notes
// and the piece's own props, and the pieces either side as two cards.
// Install lives in the top row; the imports are in the code.

type Neighbour = { href: string; name: string }

// What a component also takes, as code: the first name only.
function alsoName(also: string) {
  return also.split(",")[0].replace(/\s*\(.*\)$/, "").trim()
}

function Mono({ children, className }: { children: ReactNode; className?: string }) {
  return <code className={cn("font-mono text-xs", className)}>{children}</code>
}

// A prop's chips: a union as one chip per member, the default one lit; any
// other type as one chip, with its default after it.
function propChips(prop: Prop) {
  const members = prop.type.split(" | ")
  const union = members.length > 1 && members.every((m) => /^".*"$/.test(m))
  if (union) {
    return members.map((member) => (
      <span
        key={member}
        className={cn(
          "inline-grid h-5 items-center rounded-sm px-1.5 font-mono text-xs whitespace-nowrap",
          member === prop.default ? "bg-selected text-foreground" : "bg-muted text-muted-foreground"
        )}
      >
        {member.slice(1, -1)}
      </span>
    ))
  }
  return [
    <SpecChip key="type" value={prop.type.length > 40 ? `${prop.type.slice(0, 38)}…` : prop.type} copy={false} />,
    ...(prop.default ? [<SpecChip key="default" value={`= ${prop.default}`} copy={false} />] : []),
  ]
}

// Props as the specimen list: one list for the piece. Several parts get a
// quiet header row each; a prop is its name and line on the left, its
// values on the right; a part with nothing of its own is one row.
function PropsList({ components }: { components: PropsComponent[] }) {
  const several = components.length > 1
  return (
    <SpecSection title="Props">
      <SpecList>
        {components.map((component) => {
          const plain = component.props.length === 0
          return (
            <li key={component.name} className="flex flex-col divide-y divide-border">
              {(several || plain) && (
                <div className={cn("flex min-h-10 items-center gap-4 px-4 py-2", !plain && "bg-muted")}>
                  <Mono className="text-sm text-foreground">{component.name}</Mono>
                  {component.also && (
                    <span className="ml-auto truncate text-xs text-muted-foreground">
                      {plain ? "Every prop of " : "And every prop of "}
                      <Mono>{alsoName(component.also)}</Mono>
                    </span>
                  )}
                </div>
              )}
              {component.props.map((prop) => (
                <div key={prop.name} className="flex min-h-12 items-start gap-x-6 gap-y-2 px-4 py-3 max-sm:flex-col">
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <Mono className="text-sm leading-5">
                      {prop.name}
                      {prop.required && <span className="text-muted-foreground"> required</span>}
                    </Mono>
                    {prop.description && <p className="text-sm leading-5 text-muted-foreground">{prop.description}</p>}
                  </div>
                  <div className="flex max-w-1/2 shrink-0 flex-wrap items-center justify-end gap-1.5 pt-0.5 max-sm:max-w-full max-sm:justify-start">
                    {propChips(prop)}
                  </div>
                </div>
              ))}
              {!several && !plain && component.also && (
                <div className="flex min-h-10 items-center px-4 py-2 text-xs text-muted-foreground">
                  And every prop of&nbsp;<Mono>{alsoName(component.also)}</Mono>
                </div>
              )}
            </li>
          )
        })}
      </SpecList>
    </SpecSection>
  )
}

// A Use note is written as markdown (the .md pages and /llms.txt print it
// as is): each `name` in it shows as code, in the props' grey chip.
function withCode(line: string) {
  return line.split(/`([^`]+)`/).map((part, index) =>
    index % 2 ? (
      <Mono key={index} className="rounded-sm bg-muted px-1 text-foreground">
        {part}
      </Mono>
    ) : (
      part
    )
  )
}

function UseList({ use }: { use: string[] }) {
  return (
    <SpecSection title="Use">
      <SpecList>
        {use.map((line) => (
          <SpecItem key={line}>
            <p data-slot="piece-use" className="text-sm leading-5">{withCode(line)}</p>
          </SpecItem>
        ))}
      </SpecList>
    </SpecSection>
  )
}

// The code row's two buttons: 24 targets, their glyphs at the chrome's 14.
const codeIcon = "[&_svg:not([class*='size-'])]:size-3.5"

// The code as a row under the stage, 12 under it, in the stage's cloth frame
// (a hairline 4px round it, no fill), closed by default; open,
// the whole sample with line numbers; at its end Open in a new tab (when
// the page has a preview) and Copy either way.
function ShowCode({ code, previewHref }: { code: string; previewHref?: string | null }) {
  const [open, setOpen] = useState(false)
  return (
    <CodeBlock className="cloth-frame mt-3 mb-16 border-0 bg-transparent dark:bg-transparent">
      <div data-slot="show-code" className="flex h-10 items-center gap-2 pr-2 pl-3">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex h-full flex-1 items-center gap-2 text-sm text-muted-foreground outline-none hover:text-foreground"
        >
          <ChevronRightIcon className={cn("size-3.5 transition-transform", open && "rotate-90")} />
          {open ? "Hide code" : "Show code"}
        </button>
        {previewHref && (
          <Tooltip>
            <TooltipTrigger
              render={
                <a
                  href={previewHref}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open in a new tab"
                  className={buttonVariants({ variant: "ghost", size: "icon-sm", className: codeIcon })}
                />
              }
            >
              <ArrowUpRightIcon />
            </TooltipTrigger>
            <TooltipContent>Open in a new tab</TooltipContent>
          </Tooltip>
        )}
        <CodeBlockCopyButton value={code} size="icon-sm" className={codeIcon} />
      </div>
      {open && (
        <CodeBlockContent lineNumbers className="rounded-xl bg-card text-xs ring-1 ring-border">
          {code}
        </CodeBlockContent>
      )}
    </CodeBlock>
  )
}

function PieceBottom({
  use,
  code,
  components,
  prev,
  next,
  lab,
  previewHref,
}: {
  previewHref?: string | null
  // A page's lab, full width, before the cards (App Shell's phone lab).
  lab?: ReactNode
  use?: string[]
  code: string
  components: PropsComponent[]
  prev: Neighbour
  next: Neighbour
}) {
  return (
    <>
      <ShowCode code={code} previewHref={previewHref} />
      <div className={cn(specColumn, "mb-10")}>
        {use && use.length > 0 && <UseList use={use} />}
        {components.length > 0 && <PropsList components={components} />}
      </div>
      {lab}
      {/* Previous and next span the page, as on every page with a stage. */}
      <div className={cn("mb-10", lab && "mt-10")}>
        <PageFoot label="Pieces" prev={prev} next={next} />
      </div>
    </>
  )
}

export { PieceBottom, ShowCode }
