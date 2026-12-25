"use client"

import * as React from "react"
import { cn } from "cn"

import { ChevronLeftIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"

// Inbox: messages down the left, the open one beside them. It fills what it
// stands in (App Shell contentAlign "fill"), and each side scrolls on its
// own. The list is 256 to 360 wide behind one thin rule, its messages in groups an
// app names for what they ask of someone ("Needs you", "Reply ready"), not
// for the day they came. A row: who wrote at the start and when at the end,
// then the subject in the text colour and the first words in the muted grey,
// on one line. An unread row carries its name at weight 500. The open row
// takes the selected fill and aria-current.
// The message is a column 560 wide: its subject at the page title step, a
// line on who and what under it, then its words at the reading step.
// Under 576 of its own width one side shows at a time: the list, then the
// message with Back over it. open says which.

const inboxLabels = { back: "Messages" }

function Inbox({
  open = false,
  onBack,
  list,
  labels: given,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  // The groups of rows.
  list: React.ReactNode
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
        className="flex min-h-0 w-full shrink-0 flex-col gap-6 overflow-y-auto p-3 group-data-open/inbox:hidden @xl/inbox:w-64 @2xl/inbox:w-70 @3xl/inbox:w-80 @xl/inbox:border-e @xl/inbox:group-data-open/inbox:flex @5xl/inbox:w-90"
      >
        {list}
      </nav>
      <div data-slot="inbox-message" className="hidden min-h-0 min-w-0 flex-1 flex-col overflow-y-auto group-data-open/inbox:flex @xl/inbox:flex">
        {onBack && (
          <div className="px-3 pt-3 @xl/inbox:hidden">
            <Button variant="ghost" onClick={onBack}>
              <ChevronLeftIcon data-icon="inline-start" />
              {labels.back}
            </Button>
          </div>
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
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "children"> & {
  from: React.ReactNode
  time: React.ReactNode
  subject: React.ReactNode
  preview?: React.ReactNode
  unread?: boolean
  current?: boolean
}) {
  return (
    <li>
      <button
        type="button"
        data-slot="inbox-item"
        aria-current={current || undefined}
        className={cn(
          "flex w-full min-w-0 flex-col gap-1 rounded-md px-3 py-2.5 text-left text-sm transition-colors duration-quick outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 aria-current:bg-selected motion-reduce:transition-none",
          className
        )}
        {...props}
      >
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
      </button>
    </li>
  )
}

function InboxMessage({
  subject,
  detail,
  className,
  children,
  ...props
}: React.ComponentProps<"article"> & { subject: React.ReactNode; detail?: React.ReactNode }) {
  return (
    <article data-slot="inbox-open" className={cn("mx-auto flex w-full max-w-152 flex-col gap-8 px-6 pt-6 pb-12 @xl/inbox:pt-8", className)} {...props}>
      <header className="flex flex-col gap-1">
        <h1 className="text-page-title text-balance">{subject}</h1>
        {detail && <p className="text-sm text-muted-foreground">{detail}</p>}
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
