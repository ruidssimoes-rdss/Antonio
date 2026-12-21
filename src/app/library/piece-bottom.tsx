"use client"

import { useState, type ReactNode } from "react"
import { cn } from "cn"

import { ArrowUpRightIcon, ChevronRightIcon } from "@/components/icons"
import { buttonVariants } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { CodeBlockContent, CodeBlockCopyButton, CodeBlock } from "@/components/ui/code-block"
import { PageFoot } from "@/app/foundations/page-foot"

import type { PropsComponent } from "./props"

// The part of a piece page under the stage, as a docs page: Installation
// (the command), Code (the example, open), Props (a table), then the
// pieces either side as two cards.

type Neighbour = { href: string; name: string }

// What a component also takes, as code: the first name only.
function alsoName(also: string) {
  return also.split(",")[0].replace(/\s*\(.*\)$/, "").trim()
}

function Mono({ children, className }: { children: ReactNode; className?: string }) {
  return <code className={cn("font-mono text-xs", className)}>{children}</code>
}

// Props as a table: name, type, default. Several parts get a quiet row
// each with the part's name. No descriptions: the names carry it.
function PropsTable({ components }: { components: PropsComponent[] }) {
  const several = components.length > 1
  return (
    <DocSection title="Props">
      <div className="overflow-x-auto rounded-2xl bg-card">
        <table className="w-full min-w-120 text-left text-sm">
          <thead className="text-xs text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-normal">Prop</th>
              <th className="px-4 py-3 font-normal">Type</th>
              <th className="px-4 py-3 font-normal">Default</th>
            </tr>
          </thead>
          {components.map((component) => (
            <tbody key={component.name} className="border-t border-border">
              {(several || component.props.length === 0) && (
                <tr>
                  <td colSpan={3} className="px-4 py-3">
                    <Mono className="text-sm text-foreground">{component.name}</Mono>
                    {component.also && (
                      <span className="ml-3 text-xs text-muted-foreground">
                        + <Mono>{alsoName(component.also)}</Mono>
                      </span>
                    )}
                  </td>
                </tr>
              )}
              {component.props.map((prop) => (
                <tr key={prop.name} className="border-t border-border align-top">
                  <td className="px-4 py-3">
                    <Mono className="text-sm text-foreground">
                      {prop.name}
                      {prop.required && <span className="text-muted-foreground">*</span>}
                    </Mono>
                  </td>
                  <td className="px-4 py-3">
                    <Mono className="text-muted-foreground">{prop.type.length > 60 ? `${prop.type.slice(0, 58)}…` : prop.type}</Mono>
                  </td>
                  <td className="px-4 py-3">
                    <Mono className="text-muted-foreground">{prop.default ?? "-"}</Mono>
                  </td>
                </tr>
              ))}
              {!several && component.props.length > 0 && component.also && (
                <tr className="border-t border-border">
                  <td colSpan={3} className="px-4 py-3 text-xs text-muted-foreground">
                    + <Mono>{alsoName(component.also)}</Mono>
                  </td>
                </tr>
              )}
            </tbody>
          ))}
        </table>
      </div>
    </DocSection>
  )
}

// A section of the page under the stage: its name at 16, 16 above its body.
function DocSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex min-w-0 flex-col gap-4">
      <h2 className="text-sm font-medium text-foreground">{title}</h2>
      {children}
    </section>
  )
}

// A titled code box on the card surface: the title quiet on the left, Copy
// on the right, the code under it.
function CodeBox({ title, value, numbered }: { title: string; value: string; numbered?: boolean }) {
  return (
    <CodeBlock className="rounded-2xl border-0 bg-card dark:bg-card">
      <div className="flex h-10 items-center justify-between pr-2 pl-4 text-sm text-muted-foreground">
        {title}
        <CodeBlockCopyButton value={value} size="icon-sm" className={codeIcon} />
      </div>
      <CodeBlockContent lineNumbers={numbered} className="max-h-120 px-4 pt-0 pb-4 text-xs">
        {value}
      </CodeBlockContent>
    </CodeBlock>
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
  install,
  code,
  components,
  prev,
  next,
  lab,
}: {
  // The command that adds the piece.
  install: string
  // A page's lab, full width, before the cards (App Shell's phone lab).
  lab?: ReactNode
  code: string
  components: PropsComponent[]
  prev: Neighbour
  next: Neighbour
}) {
  return (
    <>
      <div className="mt-14 mb-14 flex flex-col gap-14">
        <DocSection title="Installation">
          <CodeBox title="Terminal" value={install} />
        </DocSection>
        <DocSection title="Code">
          <CodeBox title="Example" value={code} numbered />
        </DocSection>
        {components.length > 0 && <PropsTable components={components} />}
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
