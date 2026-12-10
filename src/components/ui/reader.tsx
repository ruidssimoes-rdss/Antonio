"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { cn } from "cn"

import { Badge } from "@/components/ui/badge"
import { HalftoneField } from "@/components/ui/halftone-field"
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Command, CommandInput, CommandList } from "@/components/ui/command"
import { DialogOverlay, DialogPortal } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"

// Reader: the parts around and inside a long read in Paged Reader, so a
// chapter, a lesson or an article reads like a book, not like a web page.
// ReaderFrame is the box the reader fills: no app chrome, no bars (Paged
// Reader's toolbar folio carries the controls), the paper ground (muted 60%
// over the background) under pages, the background itself in a scroll and
// in Night. ReaderSearch opens inside it.
// The read itself, as one flow: ReaderOpener at the start (a cover band of
// Halftone Field in the brand, a mark over its lower edge, the title at 20,
// a quiet line, a meta row of icon and label pairs, outline Badge tags, a
// dotted rule), then ReaderSection after ReaderSection (a heading in ink,
// body text in the muted grey with key words in strong turning to ink,
// paragraphs 12 apart), ReaderTable for terms beside their details (no
// frame, thin rules, the term in ink), and ReaderNext at the end (actions, a
// dotted rule, what comes next as a list with small covers). Headings and
// tables keep to one page where they can.
// ReaderSearch is the contents and the search in one: a panel that opens
// just above the toolbar, the search field at its foot (next to the button
// that opened it), the app's Command groups above it (this chapter's
// sections with the page each starts on, from Paged Reader's outline; the
// other chapters), and an optional head over the list for scopes. Type to
// filter; Enter goes there.

function ReaderFrame({
  view,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  // The view that shows (Paged Reader's onShownViewChange): a scroll sits on the background.
  view?: "spread" | "single" | "continuous"
}) {
  return (
    <div
      data-slot="reader-frame"
      data-view={view}
      className={cn(
        "relative flex h-full transform-gpu flex-col overflow-hidden bg-(--reader-ground) text-foreground [--reader-ground:color-mix(in_oklab,var(--muted)_60%,var(--background))] data-[view=continuous]:[--reader-ground:var(--background)] dark:[--reader-ground:var(--background)]",
        className
      )}
      {...props}
    />
  )
}

// The brand in a Halftone Field: ink in the brand, paper a step lighter.
const brandField = "[--field-ink:var(--primary)] [--field-paper:color-mix(in_oklab,var(--primary)_80%,var(--background))]"

function ReaderOpener({
  mark,
  title,
  line,
  meta,
  tags,
  className,
}: {
  // A short mark on the tile over the cover: a number, a section sign, an icon.
  mark: React.ReactNode
  title: string
  line?: string
  meta?: { icon?: React.ReactNode; label: string }[]
  tags?: string[]
  className?: string
}) {
  return (
    <header data-slot="reader-opener" className={cn("mb-8 break-inside-avoid", className)}>
      <div className={cn("relative h-36 overflow-hidden rounded-lg", brandField)}>
        <HalftoneField seed={title} speed={0} className="absolute inset-0" />
      </div>
      <div className="relative z-10 ms-4 -mt-9 flex size-18 items-center justify-center rounded-xl bg-primary text-2xl font-medium text-primary-foreground ring-4 ring-background dark:ring-card">
        {mark}
      </div>
      <h1 className="mt-4 text-xl font-medium text-foreground">{title}</h1>
      {line && <p className="mt-0.5 text-sm text-muted-foreground">{line}</p>}
      {meta && meta.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground [&_svg]:size-3.5">
          {meta.map((each) => (
            <span key={each.label} className="flex items-center gap-1.5">
              {each.icon}
              {each.label}
            </span>
          ))}
        </div>
      )}
      {tags && tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
      )}
      <Separator look="dotted" className="mt-7" />
    </header>
  )
}

function ReaderSection({
  title,
  body,
  className,
  children,
  ...props
}: React.ComponentProps<"section"> & {
  title?: string
  // The paragraphs, each a string or a line with strong words in it.
  body?: React.ReactNode[]
}) {
  return (
    <section data-slot="reader-section" className={cn("mt-8 first-of-type:mt-0", className)} {...props}>
      {title && <h2 className="mb-2 break-after-avoid font-medium text-foreground">{title}</h2>}
      <div className="text-muted-foreground *:first:mt-0 *:last:mb-0 [&_p]:my-3 [&_strong]:font-medium [&_strong]:text-foreground">
        {body?.map((line, at) => <p key={at}>{line}</p>)}
        {children}
      </div>
    </section>
  )
}

function ReaderTable({ rows, className }: { rows: [React.ReactNode, React.ReactNode][]; className?: string }) {
  return (
    <table data-slot="reader-table" className={cn("my-4 w-full break-inside-avoid border-collapse text-sm", className)}>
      <tbody>
        {rows.map(([term, detail], at) => (
          <tr key={at} className="border-b border-border last:border-0">
            <th scope="row" className="w-24 py-2.5 pe-4 text-start align-top font-medium text-foreground">
              {term}
            </th>
            <td className="py-2.5 align-top text-muted-foreground">{detail}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function ReaderNext({
  actions,
  title,
  items,
  className,
}: {
  actions?: React.ReactNode
  title: string
  items: { title: string; meta?: string }[]
  className?: string
}) {
  return (
    <footer data-slot="reader-next" className={cn("mt-8 break-inside-avoid", className)}>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      <Separator look="dotted" className={actions ? "my-7" : "mb-7"} />
      <p className="text-sm font-medium text-foreground">
        {title}
        <span className="ms-2 font-normal text-quiet-foreground tabular-nums">{items.length}</span>
      </p>
      <ItemGroup className="mt-3">
        {items.map((each) => (
          <Item key={each.title} size="sm" className="px-0">
            <ItemMedia variant="image" className={cn("relative", brandField)}>
              <HalftoneField seed={each.title} speed={0} className="absolute inset-0" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{each.title}</ItemTitle>
              {each.meta && <ItemDescription>{each.meta}</ItemDescription>}
            </ItemContent>
          </Item>
        ))}
      </ItemGroup>
    </footer>
  )
}

const readerSearchLabels = {
  title: "Search and contents",
  placeholder: "Search or go to a section",
}

function ReaderSearch({
  open,
  onOpenChange,
  container,
  labels: labelsSet,
  head,
  children,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  // The frame the panel opens in (ReaderFrame's element); the window if not set.
  container?: HTMLElement | null
  labels?: Partial<typeof readerSearchLabels>
  // Over the list: a Segmented Control of scopes, a row of places.
  head?: React.ReactNode
  // CommandGroups of CommandItems: sections with their page (CommandShortcut), chapters.
  children: React.ReactNode
}) {
  const labels = { ...readerSearchLabels, ...labelsSet }
  // Not modal: the toolbar under the panel stays clear and in use.
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange} modal={false}>
      <DialogPortal container={container}>
        <DialogOverlay className={container ? "absolute" : undefined} />
        <DialogPrimitive.Popup
          data-slot="reader-search"
          aria-label={labels.title}
          className={cn(
            "bottom-16 left-1/2 z-50 w-120 max-w-[calc(100%-(--spacing(6)))] origin-bottom -translate-x-1/2 overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-lg ring-1 ring-foreground/10 transition-[opacity,scale] duration-quick ease-drum outline-none data-ending-style:scale-98 data-ending-style:opacity-0 data-starting-style:scale-98 data-starting-style:opacity-0",
            container ? "absolute" : "fixed"
          )}
        >
          <Command className="flex flex-col">
            {head && <div className="border-b p-2">{head}</div>}
            <CommandList className="max-h-90 min-h-0">{children}</CommandList>
            <div className="border-t [&_[data-slot=command-input-wrapper]]:pb-1">
              <CommandInput placeholder={labels.placeholder} />
            </div>
          </Command>
        </DialogPrimitive.Popup>
      </DialogPortal>
    </DialogPrimitive.Root>
  )
}

export { ReaderFrame, ReaderNext, ReaderOpener, ReaderSearch, ReaderSection, ReaderTable, readerSearchLabels }
