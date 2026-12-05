"use client"

import * as React from "react"
import { differenceInCalendarDays, differenceInMinutes, format } from "date-fns"
import { cn } from "cn"

import { BellIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { ScrollArea } from "@/components/ui/scroll-area"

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
// The bell: a ghost icon button with a 6 cobalt dot on its corner while
// anything is unread, never a pulsing count; its name says how many.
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
  now?: Date
  formatTime?: (time: Date, now: Date) => string
  labels?: Partial<NotificationLabels>
  className?: string
}

function NotificationList({ notifications, onSelect, now: givenNow, formatTime, labels: given, className }: ListProps) {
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
          <h3 className="flex h-6 items-center px-2 text-xs text-quiet-foreground">{group.label}</h3>
          <ul className="flex flex-col">
            {group.items.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  data-slot="notification"
                  data-unread={!item.read || undefined}
                  onClick={() => onSelect?.(item)}
                  className="group/notification relative flex w-full min-w-0 items-start gap-2.5 rounded-md py-2 ps-4 pe-2 text-left outline-none transition-colors duration-quick hover:bg-popover-accent focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                >
                  {!item.read && <span aria-hidden="true" className="absolute start-1.5 top-3.5 size-1.5 rounded-full bg-cobalt" />}
                  {item.media && (
                    <span className="flex size-6 shrink-0 items-center justify-center text-muted-foreground [&_svg:not([class*='size-'])]:size-4">
                      {item.media}
                    </span>
                  )}
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="flex min-w-0 items-start gap-2">
                      <span className="min-w-0 flex-1 text-sm leading-5 text-foreground group-data-unread/notification:font-medium">
                        {!item.read && <span className="sr-only">Unread: </span>}
                        {item.title}
                      </span>
                      {now && (
                        <time dateTime={item.time.toISOString()} className="shrink-0 text-xs leading-5 text-quiet-foreground tabular-nums">
                          {formatTime ? formatTime(item.time, now) : defaultTime(item.time, now, labels)}
                        </time>
                      )}
                    </span>
                    {item.description && <span className="line-clamp-2 text-sm leading-5 text-muted-foreground">{item.description}</span>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

function NotificationInbox({
  notifications,
  onSelect,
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
        <BellIcon />
        {unread > 0 && <span aria-hidden="true" className="absolute top-1 end-1 size-1.5 rounded-full bg-cobalt ring-2 ring-background" />}
      </PopoverTrigger>
      <PopoverContent align={align} className={cn("w-88 max-w-[calc(100vw-(--spacing(8)))] gap-0 p-0", className)}>
        <div className="flex h-10 shrink-0 items-center gap-2 border-b border-popover-border ps-4 pe-2.5">
          <p className="text-sm font-medium text-foreground">{labels.title}</p>
          {unread > 0 && <p className="text-sm text-muted-foreground tabular-nums">{count}</p>}
          <Button variant="ghost" size="sm" className="ms-auto" disabled={unread === 0} onClick={onMarkAllRead}>
            {labels.markAllRead}
          </Button>
        </div>
        <ScrollArea className="flex min-h-0 flex-col [&_[data-slot=scroll-area-viewport]]:max-h-100">
          <NotificationList notifications={notifications} onSelect={onSelect} now={now} formatTime={formatTime} labels={given} className="p-1.5" />
        </ScrollArea>
        {foot && <div className="flex h-10 shrink-0 items-center border-t border-popover-border px-2.5">{foot}</div>}
      </PopoverContent>
    </Popover>
  )
}

export { NotificationInbox, NotificationList, notificationLabels }
export type { Notification, NotificationLabels }
