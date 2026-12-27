"use client"

import * as React from "react"
import { cn } from "cn"

import { ChevronLeftIcon, type IconComponent } from "@/components/icons"
import { Button } from "@/components/ui/button"

// Inbox: messages down the left, the open one beside them. It fills what it
// stands in (App Shell contentAlign "fill"), and each side scrolls on its
// own. The list is 256 to 360 wide behind one thin rule, its messages in groups an
// app names for what they ask of someone ("Needs you", "Reply ready"), not
// for the day they came. A row: who wrote at the start and when at the end,
// then the subject in the text colour and the first words in the muted grey,
// on one line. An unread row carries its name at weight 500. The open row
// takes the selected fill and aria-current; where one side shows at a time
// the list marks nothing, because nothing stands beside it. media puts a face
// (an Avatar, 32) before the words, on every row or on none. A row whose
// message was put away says so in its place, with Undo (done, onUndo).
// Over the message, tools is a bar of icon buttons that stays while it
// scrolls: what can be done with it at the start, the way through at the end.
// The message is a column 560 wide: its subject at the page title step, a
// line on who and what under it (or from, with the face, the time and short
// facts, each with its icon), then its words at the reading step.
// Under 576 of its own width one side shows at a time: the list, then the
// message with Back over it. open says which.

const inboxLabels = { back: "Messages", undo: "Undo" }

function Inbox({
  open = false,
  onBack,
  list,
  tools,
  labels: given,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  // The groups of rows.
  list: React.ReactNode
  // The bar over the open message.
  tools?: React.ReactNode
  // On a phone: the message is on screen, in place of the list.
  open?: boolean
  onBack?: () => void
  labels?: Partial<typeof inboxLabels>
}) {
  const labels = { ...inboxLabels, ...given }
  return (
    <div data-slot="inbox" data-open={open || undefined} className={cn("group/inbox @container/inbox flex h-full min-h-0 w-full flex-1", className)} {...props}>
      <nav
        data-slot="inbox-list"
        aria-label={labels.back}
        className="flex min-h-0 w-full shrink-0 flex-col gap-5 overflow-y-auto px-2 pt-1 pb-3 @xl/inbox:gap-6 @xl/inbox:p-3 group-data-open/inbox:hidden @xl/inbox:w-64 @2xl/inbox:w-70 @3xl/inbox:w-80 @xl/inbox:border-e @xl/inbox:group-data-open/inbox:flex @5xl/inbox:w-90"
      >
        {list}
      </nav>
      <div data-slot="inbox-message" className="hidden min-h-0 min-w-0 flex-1 flex-col overflow-y-auto group-data-open/inbox:flex @xl/inbox:flex">
        {tools ? (
          <div data-slot="inbox-tools" className="sticky top-0 z-10 flex min-h-12 shrink-0 items-center gap-0.5 border-b bg-background px-2 @xl/inbox:px-4.5">
            {onBack && (
              <Button variant="ghost" size="icon" className="@xl/inbox:hidden" aria-label={labels.back} onClick={onBack}>
                <ChevronLeftIcon />
              </Button>
            )}
            {tools}
          </div>
        ) : (
          onBack && (
            <div className="px-3 pt-3 @xl/inbox:hidden">
              <Button variant="ghost" onClick={onBack}>
                <ChevronLeftIcon data-icon="inline-start" />
                {labels.back}
              </Button>
            </div>
          )
        )}
        {children}
      </div>
    </div>
  )
}

function InboxGroup({ label, className, children, ...props }: Omit<React.ComponentProps<"section">, "aria-label"> & { label: string }) {
  return (
    <section data-slot="inbox-group" aria-label={label} className={cn("flex flex-col", className)} {...props}>
      <h2 className="flex h-8 items-center px-3 text-sm text-muted-foreground">{label}</h2>
      <ul className="flex flex-col gap-0.5">{children}</ul>
    </section>
  )
}

function InboxItem({
  from,
  time,
  subject,
  preview,
  unread = false,
  current = false,
  media,
  done,
  onUndo,
  undoLabel = inboxLabels.undo,
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "children"> & {
  from: React.ReactNode
  time: React.ReactNode
  subject: React.ReactNode
  preview?: React.ReactNode
  unread?: boolean
  current?: boolean
  // A face before the words (an Avatar).
  media?: React.ReactNode
  // What became of the message ("Archived"): the row says it, with Undo.
  done?: React.ReactNode
  onUndo?: () => void
  undoLabel?: string
}) {
  if (done) return <InboxDone onUndo={onUndo} undoLabel={undoLabel}>{done}</InboxDone>
  return (
    <li>
      <button
        type="button"
        data-slot="inbox-item"
        aria-current={current || undefined}
        className={cn(
          "flex w-full min-w-0 items-start gap-3 rounded-md px-3 py-2.5 text-left text-sm transition-colors duration-quick outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 @xl/inbox:aria-current:bg-selected motion-reduce:transition-none",
          className
        )}
        {...props}
      >
        {media && <span className="mt-0.5 shrink-0">{media}</span>}
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="flex w-full items-baseline justify-between gap-3">
            <span className={cn("truncate", unread && "font-medium")}>
              {unread && <span className="sr-only">Unread: </span>}
              {from}
            </span>
            <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{time}</span>
          </span>
          <span className="w-full truncate text-muted-foreground">
            <span className="text-foreground">{subject}</span> {preview}
          </span>
        </span>
      </button>
    </li>
  )
}

// The row of a message just put away. When what was pressed left the screen
// with the message (a phone), focus comes here, to the way back.
function InboxDone({ onUndo, undoLabel, children }: { onUndo?: () => void; undoLabel: string; children: React.ReactNode }) {
  const undo = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    const timer = window.setTimeout(() => {
      const at = document.activeElement
      if (!at || at === document.body || !at.checkVisibility()) undo.current?.focus()
    }, 50)
    return () => window.clearTimeout(timer)
  }, [])
  return (
    <li data-slot="inbox-done" className="flex min-h-11 items-center gap-3 rounded-md ps-3 pe-1.5 text-sm text-muted-foreground animate-in fade-in-0 duration-move ease-even motion-reduce:animate-none">
      <span role="status" className="min-w-0 flex-1">
        {children}
      </span>
      {onUndo && (
        <Button ref={undo} variant="ghost" size="sm" onClick={onUndo}>
          {undoLabel}
        </Button>
      )}
    </li>
  )
}

function InboxMessage({
  subject,
  detail,
  from,
  media,
  time,
  facts,
  className,
  children,
  ...props
}: React.ComponentProps<"article"> & {
  subject: React.ReactNode
  detail?: React.ReactNode
  // Who wrote it, with their face (an Avatar, lg) and when.
  from?: React.ReactNode
  media?: React.ReactNode
  time?: React.ReactNode
  // What it is about, in a few words each: a place, an hour, a sum.
  facts?: { icon: IconComponent; label: React.ReactNode }[]
}) {
  return (
    <article data-slot="inbox-open" className={cn("mx-auto flex w-full max-w-152 flex-col gap-6 px-5 pt-5 pb-12 @xl/inbox:gap-8 @xl/inbox:px-6 @xl/inbox:pt-8", className)} {...props}>
      <header className="flex flex-col gap-1">
        <h2 className="text-page-title text-balance">{subject}</h2>
        {detail && <p className="text-sm text-muted-foreground">{detail}</p>}
        {from && (
          <div className="mt-4 flex items-center gap-3">
            {media}
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <p className="font-medium">{from}</p>
                {time && <p className="shrink-0 text-xs text-muted-foreground tabular-nums">{time}</p>}
              </div>
              {facts && (
                <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  {facts.map(({ icon: Icon, label }, index) => (
                    <li key={index} className="flex items-center gap-1.5">
                      <Icon className="size-4 shrink-0" />
                      {label}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </header>
      {children}
    </article>
  )
}

// The words of a message: a paragraph for each blank line.
function InboxText({ children, className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { children: string }) {
  return (
    <div data-slot="inbox-text" className={cn("flex flex-col gap-4 text-lead leading-6", className)} {...props}>
      {children.split(/\n{2,}/).map((paragraph, index) => (
        <p key={index} className="whitespace-pre-line">
          {paragraph}
        </p>
      ))}
    </div>
  )
}

export { Inbox, InboxGroup, InboxItem, InboxMessage, InboxText, inboxLabels }
