"use client"

import * as React from "react"

import { CalendarIcon, CloudRainIcon, CreditCardIcon, MessageIcon } from "@/components/icons"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Link } from "@/components/ui/link"
import { NotificationInbox, NotificationList, type Notification } from "@/components/ui/notification-inbox"

import { Row } from "./row"

// Saturday 5 Dec 2026, 09:40: Maré's inbox for António Ferreira.
const now = new Date(2026, 11, 5, 9, 40)
const at = (day: number, hour: number, minute: number) => new Date(2026, 11, day, hour, minute)

const person = (initials: string) => (
  <Avatar size="sm">
    <AvatarFallback>{initials}</AvatarFallback>
  </Avatar>
)

const start: Notification[] = [
  { id: "n1", title: "Ana Vieira moved the 15:00 beginners", description: "Now Sunday 6 Dec, 10:30. Four students told.", time: at(5, 9, 32), media: person("AV") },
  { id: "n2", title: "Weather hold at Ribeira d'Ilhas", description: "Swell under 1 m after 14:00. Two afternoon slots held.", time: at(5, 7, 5), media: <CloudRainIcon /> },
  { id: "n3", title: "New booking: private lesson", description: "Joana Reis, Tuesday 8 Dec at 09:00.", time: at(4, 18, 12), media: <CalendarIcon />, read: true },
  { id: "n4", title: "Rita Gomes replied in Improver group", description: "I can take the wait list student if Ana covers boards.", time: at(4, 16, 47), media: person("RG") },
  { id: "n5", title: "November payout sent", description: "€18,420.60 to the account ending 0217.", time: at(1, 8, 0), media: <CreditCardIcon />, read: true },
  { id: "n6", title: "Three reviews waiting for a reply", time: new Date(2026, 10, 26, 11, 20), media: <MessageIcon />, read: true },
]

function Inbox({ defaultOpen }: { defaultOpen?: boolean }) {
  const [items, setItems] = React.useState(start)
  return (
    <NotificationInbox
      defaultOpen={defaultOpen}
      notifications={items}
      now={now}
      onSelect={(chosen) => setItems((list) => list.map((item) => (item.id === chosen.id ? { ...item, read: true } : item)))}
      onMarkAllRead={() => setItems((list) => list.map((item) => ({ ...item, read: true })))}
      foot={<Link href="#">Notification settings</Link>}
    />
  )
}

const asks: Notification[] = [
  { id: "a1", title: "Ana Vieira wants Friday off", description: "She has two lessons. Vasco is free for both.", time: at(5, 9, 32), media: person("AV"), actions: [{ id: "give", label: "Give to Vasco" }, { id: "refuse", label: "Say no" }] },
  { id: "a2", title: "Duarte Pereira's card was refused", description: "€90 for Tuesday, second try.", time: at(5, 9, 5), media: <CreditCardIcon />, actions: [{ id: "link", label: "Send a new link" }] },
]
const outcomes: Record<string, string> = { give: "Vasco has both lessons, Ana knows", refuse: "Ana keeps both lessons", link: "New link sent to Duarte" }

function Asks() {
  const [items, setItems] = React.useState(asks)
  return (
    <div className="w-88 max-w-full rounded-xl border border-border p-1.5">
      <NotificationList notifications={items} now={now} onAction={(item, action) => setItems((list) => list.map((each) => (each.id === item.id ? { ...each, done: outcomes[action] } : each)))} />
    </div>
  )
}

function NotificationInboxDemo() {
  return (
    <>
      <Row label="In an app's top strip, three unread">
        <div className="w-full max-w-md overflow-hidden rounded-xl border">
          <div className="flex h-11 items-center justify-between border-b px-3">
            <span className="text-sm font-medium">Bookings</span>
            <Inbox />
          </div>
          <div className="p-1.5">
            <NotificationList notifications={start.slice(0, 3)} now={now} />
          </div>
        </div>
      </Row>
      <Row label="The list alone, in a panel">
        <div className="w-88 max-w-full rounded-xl border border-border p-1.5">
          <NotificationList notifications={start.slice(0, 4)} now={now} />
        </div>
      </Row>
      <Row label="Answered in the row">
        <Asks />
      </Row>
      <Row label="Nothing new">
        <div className="w-88 max-w-full rounded-xl border border-border">
          <NotificationList notifications={[]} now={now} />
        </div>
      </Row>
    </>
  )
}

export { NotificationInboxDemo, Inbox as NotificationInboxOpen }
