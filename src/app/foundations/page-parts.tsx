import Link from "next/link"
import type { ReactNode } from "react"
import { cn } from "cn"

import { CheckIcon, XIcon } from "@/components/icons"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Text } from "@/components/ui/text"

// The parts every Foundations page is built from (Batch 34, from Rui's
// frames). Sizes are the frames' at the 1054 column; the page column is
// --size-page wide, so at 1920 it is 1280 and the parts stretch. Below md
// everything stacks.

// The page: one column, 40 between blocks, from the top of the panel.
function FoundationPage({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-10">{children}</div>
}

type Fact = { label: string; value: ReactNode }

// The head: the title (the page's h1, 18 on 24) and 4 under it the intro
// (Text reading, 13 on 20), at most 520 wide, on the left; the facts on the right, 24 apart, a 12
// quiet label over a mono 12 value. Bottom aligned.
function PageHead({ title, intro, facts = [] }: { title: string; intro: ReactNode; facts?: Fact[] }) {
  return (
    <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="flex max-w-130 flex-col gap-1">
        <h1 className="text-heading font-medium">{title}</h1>
        <Text variant="reading">{intro}</Text>
      </div>
      {facts.length > 0 && (
        <dl className="flex shrink-0 flex-wrap gap-x-6 gap-y-3">
          {facts.map(({ label, value }) => (
            <div key={label} className="flex flex-col gap-0.5">
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="font-mono text-xs whitespace-nowrap">{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </header>
  )
}

// A section: its head (title 13 medium left, caption 13 quiet right, one
// line) and 16 under it the body.
function Section({
  title,
  caption,
  children,
  className,
}: {
  title: string
  caption?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section className={cn("flex min-w-0 flex-col gap-4", className)}>
      <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6">
        <h2 className="shrink-0 text-sm leading-5 font-medium">{title}</h2>
        {caption && <p className="text-sm leading-5 text-muted-foreground md:text-right">{caption}</p>}
      </div>
      {children}
    </section>
  )
}

// Running copy under or between parts: the reading step, 13 on 20, quiet.
function Lead({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Text variant="reading" className={className}>
      {children}
    </Text>
  )
}

// The stage: a 1px border, corner 6, the page colour, the demo centred,
// padding 32 by 64. The demo inside is a real piece.
function Stage({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      data-foundation-stage=""
      className={cn(
        "flex min-w-0 items-center justify-center overflow-x-auto rounded-md border border-border bg-background px-16 py-8 max-md:px-6",
        className
      )}
    >
      {children}
    </div>
  )
}

// A 320 list on the left, 24, the stage taking the rest. Below md the list
// sits above the stage.
function ListAndStage({ list, children }: { list: ReactNode; children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-[--spacing(80)_minmax(0,1fr)]">
      <div className="min-w-0">{list}</div>
      {children}
    </div>
  )
}

// The list beside a stage: a quiet lead line, 12 under it the rows, a rule
// on top of the list and under each row. Rows are SideRow (in
// page-marks.tsx) when they mark the demo, or anything with SideRowClass.
function SideList({ lead, children }: { lead?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      {lead && <Lead>{lead}</Lead>}
      <ul className="flex flex-col border-t border-border">{children}</ul>
    </div>
  )
}

const sideRowClass = "border-b border-border px-2 py-3 text-sm leading-5"

// Tables: 13 text, 12 quiet column heads, rules between rows, mono for
// tokens, classes and values (mono), a quiet group row where the frame has
// one. The column marked wide takes the slack and wraps. Narrower than 640
// the table scrolls in its own box (the Table piece's container).
type Column = { label: ReactNode; align?: "start" | "end"; wide?: boolean }

function SpecTable({ columns, children, className }: { columns: Column[]; children: ReactNode; className?: string }) {
  return (
    <Table className={cn("min-w-160", className)}>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          {columns.map(({ label, align, wide }, index) => (
            <TableHead
              key={index}
              className={cn(
                "h-auto py-2 text-xs font-normal text-muted-foreground",
                align === "end" && "text-right",
                wide && "w-full"
              )}
            >
              {label}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>{children}</TableBody>
    </Table>
  )
}

function SpecGroup({ label, span }: { label: ReactNode; span: number }) {
  return (
    <TableRow className="hover:bg-transparent">
      <TableCell colSpan={span} className="pt-5 pb-2 text-xs text-muted-foreground">
        {label}
      </TableCell>
    </TableRow>
  )
}

function SpecRow({ children, className }: { children: ReactNode; className?: string }) {
  return <TableRow className={cn("hover:bg-transparent", className)}>{children}</TableRow>
}

function SpecCell({
  children,
  mono = false,
  wide = false,
  align,
  className,
}: {
  children?: ReactNode
  mono?: boolean
  wide?: boolean
  align?: "start" | "end"
  className?: string
}) {
  return (
    <TableCell
      className={cn(
        "py-3",
        mono && "font-mono text-xs",
        wide && "whitespace-normal",
        align === "end" && "text-right tabular-nums",
        className
      )}
    >
      {children}
    </TableCell>
  )
}

// Do and don't: two equal figures, 24 apart. Each a stage (288 tall, 40
// padding), 12, then the caption: a check and "Do" in medium, or an x and
// "Don't" in the destructive ink, then the sentence.
function DoDont({
  doDemo,
  doText,
  dontDemo,
  dontText,
  stageClassName,
}: {
  doDemo: ReactNode
  doText: ReactNode
  dontDemo: ReactNode
  dontText: ReactNode
  stageClassName?: string
}) {
  const figure = (good: boolean, demo: ReactNode, text: ReactNode) => (
    <figure className="flex min-w-0 flex-col gap-3">
      <Stage className={cn("h-72 p-10 max-md:px-10", stageClassName)}>{demo}</Stage>
      <figcaption className="grid grid-cols-[auto_auto_minmax(0,1fr)] items-baseline gap-x-1.5 text-sm leading-5">
        {good ? (
          <CheckIcon aria-hidden="true" className="size-3 mt-1 self-start" />
        ) : (
          <XIcon aria-hidden="true" className="size-3 mt-1 self-start text-destructive-ink" />
        )}
        <span className={cn("font-medium", !good && "text-destructive-ink")}>{good ? "Do" : "Don't"}</span>
        <span className="text-muted-foreground">{text}</span>
      </figcaption>
    </figure>
  )
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {figure(true, doDemo, doText)}
      {figure(false, dontDemo, dontText)}
    </div>
  )
}

// Rules and "In the code" notes: two columns, 24 apart, read across; a rule
// on top of each column and under each item, items 12 top and bottom, a
// mono 12 quiet number (or letter) in a 24 column, the sentence 13 on 20.
function NumberedList({ items, marks }: { items: ReactNode[]; marks: string[] }) {
  return (
    <ol className="grid gap-x-6 md:grid-cols-2">
      {items.map((item, index) => (
        <li
          key={index}
          className="grid grid-cols-[--spacing(6)_minmax(0,1fr)] items-baseline gap-x-2 border-b border-border py-3 first:border-t md:nth-2:border-t"
        >
          <span className="font-mono text-xs text-muted-foreground">{marks[index]}</span>
          <span className="text-sm leading-5">{item}</span>
        </li>
      ))}
    </ol>
  )
}

function Rules({ items }: { items: ReactNode[] }) {
  return (
    <Section title="Rules">
      <NumberedList items={items} marks={items.map((_, index) => String(index + 1))} />
    </Section>
  )
}

function CodeNotes({ items }: { items: ReactNode[] }) {
  return (
    <Section title="In the code">
      <NumberedList items={items} marks={items.map((_, index) => String.fromCharCode(97 + index))} />
    </Section>
  )
}

type Neighbour = { href: string; name: string }

// The foot: the previous page on the left, the next on the right.
function PageFoot({ prev, next }: { prev: Neighbour; next: Neighbour }) {
  return (
    <nav aria-label="Foundations" className="flex items-center justify-between gap-4 text-sm">
      <Link href={prev.href} rel="prev" className="rounded-md text-muted-foreground hover:text-foreground">
        ‹ {prev.name}
      </Link>
      <Link href={next.href} rel="next" className="rounded-md text-muted-foreground hover:text-foreground">
        {next.name} ›
      </Link>
    </nav>
  )
}

export {
  CodeNotes,
  DoDont,
  FoundationPage,
  Lead,
  ListAndStage,
  PageFoot,
  PageHead,
  Rules,
  Section,
  SideList,
  SpecCell,
  SpecGroup,
  SpecRow,
  SpecTable,
  Stage,
  sideRowClass,
}
export type { Column, Fact, Neighbour }
