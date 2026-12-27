"use client"

import * as React from "react"
import { differenceInCalendarDays, differenceInMinutes, format } from "date-fns"
import { cn } from "cn"

import { ArrowUpIcon, BellIcon, CheckIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { ScrollArea } from "@/components/ui/scroll-area"
import { prefersReducedMotion } from "@/components/ui/use-reduced-motion"

// Notification Inbox: the notifications that wait for someone, unlike a
// Toast (gone in seconds) or a Banner (about the page). A bell button opens
// a popover, 352 wide: a head with the title, the unread count and Mark all
// read; the list, grouped by day (Today, Yesterday, the weekday within a
// week, then the date), at most 400 tall before it scrolls; and an optional
// foot (a link to the notification settings).
// A row: an optional 24 media (an Avatar or an icon), the title in the text
// colour, a line of detail in the muted grey (two lines at most), the time
// on the right in the quiet grey (Now, 5m, 2h today; the time of day
// yesterday; the date before). Unread rows carry a 6 cobalt dot at the
// left edge and their title at weight 500; cobalt, because nothing is wrong,
// it only asks to be looked at. The menu hover inside. Choosing a row marks
// it read and calls onSelect.
// The bell: a ghost icon button with a 6 cobalt dot on the bell itself while
// anything is unread, never a pulsing count; its name says how many.
// A row that asks for something carries its answers under its line (actions,
// two at most: the first as an outline Button, the second as a ghost), so it
// is settled where it is read. Once the app sets done, the row folds to that
// one line, muted, with a check in place of its media.
// reply puts a field in the row for a message that wants an answer; Enter
// sends it through onReply. With onSettled, a row that is done says so for a
// moment, its face flies home to the bell and the row closes, and onSettled
// asks the app to take it off the list.
// NotificationList is the list alone, for a page or a panel.
// Every word through labels; times through now (pass it from the server so
// the first paint matches) and formatTime.

type Notification = {
  id: string
  title: React.ReactNode
  description?: React.ReactNode
  time: Date
  read?: boolean
  media?: React.ReactNode
  // The answers, in the row. The first is the likely one.
  actions?: { id: string; label: string }[]
  // Asks for words: the field's placeholder.
  reply?: string
  // What came of it: the row folds to this line.
  done?: React.ReactNode
}

const notificationLabels = {
  title: "Notifications",
  bell: "Notifications",
  unread: "{count} unread",
  markAllRead: "Mark all read",
  empty: "You are all caught up",
  emptyLine: "New bookings, messages and changes show up here.",
  today: "Today",
  yesterday: "Yesterday",
  now: "Now",
  send: "Send",
}

type NotificationLabels = typeof notificationLabels

function dayLabel(time: Date, now: Date, labels: NotificationLabels) {
  const days = differenceInCalendarDays(now, time)
  if (days <= 0) return labels.today
  if (days === 1) return labels.yesterday
  if (days < 7) return format(time, "EEEE")
  return format(time, time.getFullYear() === now.getFullYear() ? "d MMMM" : "d MMMM yyyy")
}

function defaultTime(time: Date, now: Date, labels: NotificationLabels) {
  const days = differenceInCalendarDays(now, time)
  if (days <= 0) {
    const minutes = Math.max(0, differenceInMinutes(now, time))
    if (minutes < 1) return labels.now
    if (minutes < 60) return `${minutes}m`
    return `${Math.floor(minutes / 60)}h`
  }
  if (days < 7) return format(time, "HH:mm")
  return format(time, "d MMM")
}

function groupByDay(items: Notification[], now: Date, labels: NotificationLabels) {
  const groups: { label: string; items: Notification[] }[] = []
  const sorted = [...items].sort((a, b) => b.time.getTime() - a.time.getTime())
  for (const item of sorted) {
    const label = dayLabel(item.time, now, labels)
    const last = groups[groups.length - 1]
    if (last?.label === label) last.items.push(item)
    else groups.push({ label, items: [item] })
  }
  return groups
}

// The time to measure from when no now is given: the browser's clock, to the
// minute; on the server none, so rows draw without their times until the
// page wakes (nothing reads the clock while a page is prerendered).
const noStore = () => () => {}
const currentMinute = () => Math.floor(Date.now() / 60000)

type ListProps = {
  notifications: Notification[]
  onSelect?: (notification: Notification) => void
  onAction?: (notification: Notification, action: string) => void
  onReply?: (notification: Notification, text: string) => void
  // The row has said what came of it and closed: take it off the list.
  onSettled?: (notification: Notification) => void
  now?: Date
  formatTime?: (time: Date, now: Date) => string
  labels?: Partial<NotificationLabels>
  className?: string
}

function NotificationList({ notifications, onSelect, onAction, onReply, onSettled, now: givenNow, formatTime, labels: given, className }: ListProps) {
  const labels = { ...notificationLabels, ...given }
  const minute = React.useSyncExternalStore(noStore, currentMinute, () => null)
  const now = givenNow ?? (minute === null ? null : new Date(minute * 60000))
  if (notifications.length === 0) {
    return (
      <div data-slot="notification-empty" className={cn("flex flex-col items-center gap-1 px-4 py-10 text-center", className)}>
        <BellIcon className="mb-2 size-5 text-quiet-foreground" />
        <p className="text-sm text-foreground">{labels.empty}</p>
        <p className="text-sm text-muted-foreground">{labels.emptyLine}</p>
      </div>
    )
  }
  return (
    <div data-slot="notification-list" className={cn("flex flex-col gap-3", className)}>
      {groupByDay(notifications, now ?? new Date(0), labels).map((group) => (
        <section key={group.label} aria-label={group.label} className="flex flex-col">
          <h3 className="flex h-6 items-center px-2 text-xs text-muted-foreground">{group.label}</h3>
          <ul className="flex flex-col">
            {group.items.map((item) => (
              <NotificationRow key={item.id} item={item} time={now && (formatTime ? formatTime(item.time, now) : defaultTime(item.time, now, labels))} onSelect={onSelect} onAction={onAction} onReply={onReply} onSettled={onSettled} send={labels.send} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

// A face leaves its row for the bell, on a copy, so the row can close at once.
function flyHome(from: Element, done: () => void) {
  const bell = document.querySelector("[data-slot=notification-bell][data-popup-open]")
  if (!bell || prefersReducedMotion(from)) return done()
  const start = from.getBoundingClientRect()
  const end = bell.getBoundingClientRect()
  const copy = from.cloneNode(true) as HTMLElement
  Object.assign(copy.style, { position: "fixed", left: `${start.left}px`, top: `${start.top}px`, zIndex: "60", pointerEvents: "none" })
  // Beside the popover, so it is in the same theme and over it.
  from.closest("[data-slot=popover-content]")?.parentElement?.append(copy)
  const [x, y] = [end.left + end.width / 2 - start.left - start.width / 2, end.top + end.height / 2 - start.top - start.height / 2]
  const flight = copy.animate([{ transform: "none" }, { transform: `translate(${x * 0.7}px, ${y * 0.35 - 20}px) scale(.8)`, offset: 0.5 }, { transform: `translate(${x}px, ${y}px) scale(.3)`, opacity: 0.4 }], { duration: 480, easing: "cubic-bezier(.4, 0, .2, 1)" })
  flight.onfinish = flight.oncancel = () => {
    copy.remove()
    bell.animate([{ rotate: "0deg" }, { rotate: "12deg" }, { rotate: "-9deg" }, { rotate: "5deg" }, { rotate: "0deg" }], { duration: 400 })
  }
  done()
}

function NotificationRow({ item, time, onSelect, onAction, onReply, onSettled, send }: { item: Notification; time: string | null; send: string } & Pick<ListProps, "onSelect" | "onAction" | "onReply" | "onSettled">) {
  const outcome = React.useRef<HTMLButtonElement>(null)
  const face = React.useRef<HTMLSpanElement>(null)
  const [text, setText] = React.useState("")
  const [closed, setClosed] = React.useState(false)
  const settled = React.useRef(onSettled)
  React.useEffect(() => {
    settled.current = onSettled
  })
  const settles = Boolean(item.done) && Boolean(onSettled)
  React.useEffect(() => {
    if (!settles) return
    let gone = 0
    const timer = window.setTimeout(() => {
      const leave = () => {
        setClosed(true)
        gone = window.setTimeout(() => settled.current?.(item), 300)
      }
      if (face.current) flyHome(face.current, leave)
      else leave()
    }, 900)
    return () => {
      window.clearTimeout(timer)
      window.clearTimeout(gone)
    }
    // Once for each time it is done.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settles])
  const over = Boolean(item.done)
  const unread = !item.read && !over
  const actions = item.actions ?? []
  const row = (
    // The whole row is the button, stretched under the answers, which are
    // buttons of their own beside it.
    <li
      data-slot="notification"
      inert={closed}
      data-unread={unread || undefined}
      data-done={over || undefined}
      className="group/notification relative flex min-w-0 items-start gap-2.5 rounded-md py-2 ps-4 pe-2 transition-colors duration-quick hover:bg-popover-accent motion-reduce:transition-none"
    >
      {unread && <span aria-hidden="true" className="absolute start-1.5 top-3.5 size-1.5 rounded-full bg-cobalt" />}
      {(item.media || (over && !onSettled)) && (
        <span ref={face} className="flex size-6 shrink-0 items-center justify-center text-muted-foreground [&_svg:not([class*='size-'])]:size-4">
          {over && !onSettled ? <CheckIcon className="animate-in fade-in-0 duration-quick motion-reduce:animate-none" /> : item.media}
        </span>
      )}
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="flex min-w-0 items-start gap-2">
          <button
            ref={outcome}
            type="button"
            onClick={() => onSelect?.(item)}
            className="min-w-0 flex-1 text-left text-sm leading-5 text-foreground outline-none transition-colors duration-move group-data-done/notification:text-muted-foreground group-data-unread/notification:font-medium after:absolute after:inset-0 after:rounded-md focus-visible:after:ring-2 focus-visible:after:ring-ring motion-reduce:transition-none"
          >
            {unread && <span className="sr-only">Unread: </span>}
            {item.done ?? item.title}
          </button>
          {time && (
            <time dateTime={item.time.toISOString()} className="shrink-0 text-xs leading-5 text-muted-foreground tabular-nums">
              {time}
            </time>
          )}
        </span>
        {(item.description || item.reply || actions.length > 0) && (
          <span
            inert={over}
            className="grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-move ease-even group-data-done/notification:grid-rows-[0fr] group-data-done/notification:opacity-0 motion-reduce:transition-none"
          >
            <span className="min-h-0 overflow-hidden">
              {item.description && <span className="mt-0.5 line-clamp-2 text-sm leading-5 text-muted-foreground">{item.description}</span>}
              {actions.length > 0 && (
                // Room for a focus ring inside the fold.
                <span className="-mx-1 flex flex-wrap gap-2 px-1 pt-2.5 pb-1">
                  {actions.map((action, index) => (
                    <Button
                      key={action.id}
                      size="sm"
                      variant={index === 0 ? "outline" : "ghost"}
                      className="relative"
                      onClick={() => {
                        // The answers fold away, so focus goes to the row's outcome.
                        outcome.current?.focus({ preventScroll: true })
                        onAction?.(item, action.id)
                      }}
                    >
                      {action.label}
                    </Button>
                  ))}
                </span>
              )}
              {item.reply && (
                <form
                  className="relative -mx-1 flex gap-2 px-1 pt-2.5 pb-1"
                  onSubmit={(event) => {
                    event.preventDefault()
                    if (!text.trim()) return
                    outcome.current?.focus({ preventScroll: true })
                    onReply?.(item, text.trim())
                  }}
                >
                  <Input aria-label={item.reply} placeholder={item.reply} value={text} onChange={(event) => setText(event.target.value)} />
                  <Button type="submit" size="icon" variant="outline" aria-label={send} className={cn("shrink-0", !text.trim() && "invisible")}>
                    <ArrowUpIcon />
                  </Button>
                </form>
              )}
            </span>
          </span>
        )}
      </span>
    </li>
  )
  if (!onSettled) return row
  return (
    <div role="presentation" className={cn("grid transition-[grid-template-rows,opacity] duration-move ease-even motion-reduce:transition-none", closed ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr]")}>
      <div role="presentation" className="min-h-0 overflow-hidden">{row}</div>
    </div>
  )
}

function NotificationInbox({
  notifications,
  onSelect,
  onAction,
  onReply,
  onSettled,
  onMarkAllRead,
  foot,
  now,
  formatTime,
  labels: given,
  open,
  defaultOpen,
  onOpenChange,
  align = "end",
  className,
}: ListProps & {
  onMarkAllRead?: () => void
  foot?: React.ReactNode
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  align?: "start" | "center" | "end"
}) {
  const labels = { ...notificationLabels, ...given }
  const unread = notifications.filter((item) => !item.read).length
  const count = labels.unread.replace("{count}", String(unread))
  return (
    <Popover open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <PopoverTrigger
        render={<Button variant="ghost" size="icon" />}
        data-slot="notification-bell"
        aria-label={unread ? `${labels.bell}, ${count}` : labels.bell}
        className="relative"
      >
        <span className="relative">
          <BellIcon />
          {unread > 0 && <span aria-hidden="true" className="absolute -top-0.5 -end-0.5 size-1.5 rounded-full bg-cobalt ring-2 ring-background" />}
        </span>
      </PopoverTrigger>
      <PopoverContent align={align} className={cn("w-88 max-w-[calc(100vw-(--spacing(8)))] gap-0 p-0", className)}>
        <div className="flex h-10 shrink-0 items-center gap-2 border-b border-border ps-4 pe-2.5">
          <h2 className="text-sm font-medium text-foreground">{labels.title}</h2>
          {unread > 0 && <p className="text-sm text-muted-foreground tabular-nums">{count}</p>}
          <Button variant="ghost" size="sm" className="ms-auto" disabled={unread === 0} onClick={onMarkAllRead}>
            {labels.markAllRead}
          </Button>
        </div>
        <ScrollArea className="flex min-h-0 flex-col [&_[data-slot=scroll-area-viewport]]:max-h-100">
          <NotificationList notifications={notifications} onSelect={onSelect} onAction={onAction} onReply={onReply} onSettled={onSettled} now={now} formatTime={formatTime} labels={given} className="p-1.5" />
        </ScrollArea>
        {foot && <div className="flex h-10 shrink-0 items-center border-t border-border px-2.5">{foot}</div>}
      </PopoverContent>
    </Popover>
  )
}

export { NotificationInbox, NotificationList, notificationLabels }
export type { Notification, NotificationLabels }
