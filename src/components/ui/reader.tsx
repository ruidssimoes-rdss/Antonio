"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { cn } from "cn"

import { Badge } from "@/components/ui/badge"
import { IntroCardPicture } from "@/components/ui/intro-card"
import { Scene } from "@/components/ui/scene"
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Command, CommandInput, CommandList } from "@/components/ui/command"
import { DialogOverlay, DialogPortal } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"

// Reader: what stands inside a long read and at its end. ReaderSection is a
// heading in ink with body text in ink; ReaderTable sets terms beside their
// details (a frame, thin rules, the term in ink; as wide as the page's
// pictures on a reading page); ReaderStory is a text in two languages, each
// paragraph in ink with its translation a tone quieter under it; ReaderNext
// closes it (actions at 44, a rule, what comes next as a list with small
// covers, or with look "pictures" as two pictures side by side with their
// two tone titles, no rule). Headings and tables keep to
// one page where they can. The read's views and contents are Section
// Reader's, and Intro Card opens it.
// ReaderFrame, ReaderOpener and ReaderSearch are the earlier book frame, its
// opener and its contents panel. They stay for apps already on them; a new
// read opens with Intro Card and searches in a Command dialog.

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
      <Scene seed={title} className="h-36 rounded-2xl" />
      <div className="relative z-10 ms-4 -mt-9 flex size-18 items-center justify-center rounded-2xl bg-background text-[length:var(--text-heading)] weight-display text-primary shadow-paper dark:bg-card">
        {mark}
      </div>
      <h1 className="mt-4 text-[length:var(--text-heading)] leading-(--text-heading--line-height) tracking-(--text-heading--letter-spacing) font-medium text-foreground">{title}</h1>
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
      <Separator className="mt-7" />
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
      <div className="text-foreground *:first:mt-0 *:last:mb-0 [&_p]:my-(--prose-gap,--spacing(3)) [&_strong]:font-medium [&_strong]:text-foreground">
        {body?.map((line, at) => <p key={at}>{line}</p>)}
        {children}
      </div>
    </section>
  )
}

function ReaderTable({ rows, className }: { rows: [React.ReactNode, React.ReactNode][]; className?: string }) {
  return (
    <div
      data-slot="reader-table"
      className={cn(
        "mx-(--prose-out,0px) my-6 w-(--prose-wide,100%) break-inside-avoid overflow-hidden rounded-(--frame-radius,var(--radius-xl)) border border-(--frame-edge,var(--border))",
        className
      )}
    >
      <table className="w-full border-collapse text-[length:var(--text-copy)] leading-(--text-copy--line-height)">
        <tbody>
          {rows.map(([term, detail], at) => (
            <tr key={at} className="border-b border-border last:border-0">
              <th scope="row" className="w-28 px-4 py-3 text-start align-top font-medium text-foreground sm:w-44">
                {term}
              </th>
              <td className="py-3 pe-4 align-top text-foreground">{detail}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

type ReaderStoryLine = { id?: string; text: React.ReactNode; translation?: React.ReactNode }

function ReaderStory({ lines, lang = "pt-PT", className }: { lines: ReaderStoryLine[]; lang?: string; className?: string }) {
  return (
    <div data-slot="reader-story" className={cn("flex flex-col gap-6", className)}>
      {lines.map((line, at) => (
        <div key={line.id ?? at} className="flex flex-col gap-3">
          <p id={line.id} lang={lang} className="text-[length:var(--text-story,var(--text-body))] leading-(--text-story--line-height,var(--text-body--line-height)) text-foreground">{line.text}</p>
          {line.translation && <p className="text-[length:var(--text-copy)] leading-(--text-copy--line-height) text-muted-foreground">{line.translation}</p>}
        </div>
      ))}
    </div>
  )
}

type ReaderNextItem = {
  title: string
  meta?: string
  // look "pictures": the second tone, the picture and where it goes.
  subtitle?: string
  subtitleLang?: string
  media?: React.ReactNode
  href?: string
}

function ReaderNext({
  actions,
  title,
  items,
  look = "list",
  className,
}: {
  actions?: React.ReactNode
  title: string
  items: ReaderNextItem[]
  look?: "list" | "pictures"
  className?: string
}) {
  if (look === "pictures")
    return (
      <footer data-slot="reader-next" data-look="pictures" className={cn("flex flex-col gap-8", className)}>
        {actions && <div className="flex flex-wrap gap-2 [&>[data-slot=button]]:h-11 [&>[data-slot=button]]:px-5 [&>[data-slot=button]]:text-copy">{actions}</div>}
        <h2 className="sr-only">{title}</h2>
        <ul className="mx-(--opener-out,var(--prose-out,0px)) grid w-(--opener-wide,var(--prose-wide,100%)) gap-3 sm:grid-cols-2 md:gap-5">
          {items.map((each) => {
            const Name = each.href ? "a" : "span"
            return (
              <li key={each.title} className="relative grid rounded-4xl has-focus-visible:ring-3 has-focus-visible:ring-ring/50">
                <IntroCardPicture size="small" media={each.media ?? <Scene seed={each.title} />}>
                  <p className="text-[length:var(--text-section)] leading-7 font-medium tracking-(--text-opener--letter-spacing,var(--text-section--letter-spacing)) text-balance">
                    <Name href={each.href} className="outline-none after:absolute after:inset-0">
                      {each.title}
                      {each.subtitle && (
                        <>
                          {" "}
                          <span lang={each.subtitleLang} className="block text-on-scrim/62">{each.subtitle}</span>
                        </>
                      )}
                    </Name>
                  </p>
                  {each.meta && <p className="shrink-0 text-sm text-on-scrim/80">{each.meta}</p>}
                </IntroCardPicture>
              </li>
            )
          })}
        </ul>
      </footer>
    )
  return (
    <footer data-slot="reader-next" className={cn("mt-8 break-inside-avoid", className)}>
      {actions && <div className="flex flex-wrap gap-2 [&>[data-slot=button]]:h-11 [&>[data-slot=button]]:px-5 [&>[data-slot=button]]:text-copy">{actions}</div>}
      <Separator className={actions ? "my-8" : "mb-8"} />
      <p className="text-[length:var(--text-section)] leading-(--text-section--line-height) tracking-(--text-section--letter-spacing) font-medium text-foreground">
        {title}
        {items.length > 1 && <span className="ms-2 font-normal text-muted-foreground tabular-nums">{items.length}</span>}
      </p>
      <ItemGroup className="mt-3">
        {items.map((each) => (
          <Item key={each.title} size="sm" className="px-0">
            <ItemMedia variant="image" className="relative">
              <Scene seed={each.title} className="absolute inset-0" />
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
            "bottom-16 left-1/2 z-50 w-120 max-w-[calc(100%-(--spacing(6)))] origin-bottom -translate-x-1/2 overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-paper transition-[opacity,scale] duration-quick ease-drum outline-none data-ending-style:scale-98 data-ending-style:opacity-0 data-starting-style:scale-98 data-starting-style:opacity-0",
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

export { ReaderFrame, ReaderNext, ReaderStory, type ReaderNextItem, type ReaderStoryLine, ReaderOpener, ReaderSearch, ReaderSection, ReaderTable, readerSearchLabels }
