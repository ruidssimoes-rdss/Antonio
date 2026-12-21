import type { CSSProperties, ReactNode } from "react"
import { cn } from "cn"

import { DetailHead, SectionHead } from "@/app/page-intro"

import { SpecChip } from "./spec-chip"

// The specimen list (8 Dec): the one part every Foundations page is built
// from, and the docs pages that show specs. A section is a quiet label and
// one list; the list is the Flat surface (card fill, the 10% hairline,
// corner 12) with a hairline between rows. A row is the specimen on the
// left, its code chips on the right: a prop, a class, a size on its line.
// Nothing written beyond the specimen and the chips. Below sm the chips
// drop under the specimen.

// The column a specimen page and its foot sit in: 768 wide, on the 1280 page
// column's left edge, so every page starts on one edge (rule 13).
const specColumn = "mr-auto flex w-full max-w-192 min-w-0 flex-col gap-16"

// A page: its name and one muted line (DetailHead), then the sections 40
// apart.
function SpecPage({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <div className="flex w-full flex-col gap-10">
      <DetailHead title={title} className="mb-0">{intro}</DetailHead>
      {children}
    </div>
  )
}

// A section: the label (and an optional quiet line), 12, the body.
// action sits at the label row's end (a package manager switch).
function SpecSection({
  title,
  line,
  action,
  id,
  children,
  className,
}: {
  title: ReactNode
  line?: ReactNode
  action?: ReactNode
  id?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} className={cn("flex min-w-0 scroll-mt-16 flex-col gap-4", className)}>
      {action ? (
        <div className="flex min-h-6 items-end justify-between gap-4">
          <SectionHead title={title} line={line} />
          {action}
        </div>
      ) : (
        <SectionHead title={title} line={line} />
      )}
      {children}
    </section>
  )
}

// The list: the Flat surface, rows split by hairlines, held in the cloth
// frame (a hairline 4px round it, 16px corners) like every stage and card.
function SpecList({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className="cloth-frame min-w-0">
      <ul
        data-spec-list=""
        className={cn(
          "flex min-w-0 flex-col divide-y divide-border overflow-hidden rounded-xl bg-card ring-1 ring-border",
          className
        )}
      >
        {children}
      </ul>
    </div>
  )
}

type Chip = string | { value: string; copy?: boolean }

// A row: the specimen takes the slack, the chips sit at the end, 6 apart.
// The row is 48 at least, 12 above and below a taller specimen, 16 at the
// sides. lead is a quiet mono mark before the specimen (a rule's number).
function SpecItem({
  children,
  chips = [],
  lead,
  className,
}: {
  children: ReactNode
  chips?: Chip[]
  lead?: ReactNode
  className?: string
}) {
  return (
    <li
      className={cn(
        "flex min-h-12 min-w-0 items-center gap-x-6 gap-y-2 px-4 py-3 max-sm:flex-col max-sm:items-start",
        className
      )}
    >
      {lead !== undefined && (
        <span className="w-5 shrink-0 self-baseline font-mono text-xs leading-5 text-muted-foreground tabular-nums max-sm:hidden">
          {lead}
        </span>
      )}
      <div className="min-w-0 flex-1">{children}</div>
      {chips.length > 0 && (
        <div className="flex shrink-0 flex-wrap items-center justify-end gap-1.5 max-sm:justify-start">
          {chips.map((chip) => {
            const { value, copy = true } = typeof chip === "string" ? { value: chip } : chip
            return <SpecChip key={value} value={value} copy={copy} />
          })}
        </div>
      )}
    </li>
  )
}

// The page's rules, last: the same list, a quiet number before each.
function SpecRules({ items }: { items: ReactNode[] }) {
  return (
    <SpecSection title="Rules">
      <SpecList>
        {items.map((item, index) => (
          <SpecItem key={index} lead={index + 1}>
            <p className="text-sm leading-5">{item}</p>
          </SpecItem>
        ))}
      </SpecList>
    </SpecSection>
  )
}

// Colour tiles: four across (two on a phone), each a 96 tile in the
// colour, the Flat edge, the name 8 under it and the token in quiet mono.
function SwatchGrid({ children }: { children: ReactNode }) {
  return <ul className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 md:grid-cols-4">{children}</ul>
}

function Swatch({ name, token, look }: { name: ReactNode; token: string; look?: CSSProperties }) {
  return (
    <li className="flex min-w-0 flex-col gap-2">
      <span
        aria-hidden="true"
        className="h-24 rounded-xl ring-1 ring-border ring-inset"
        style={look ?? { background: `var(--${token})` }}
      />
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="truncate text-sm font-medium">{name}</span>
        <span className="truncate font-mono text-xs text-muted-foreground">{token}</span>
      </span>
    </li>
  )
}

export { specColumn, SpecItem, SpecList, SpecPage, SpecRules, SpecSection, Swatch, SwatchGrid }
export type { Chip }
