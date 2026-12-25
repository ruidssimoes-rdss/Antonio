"use client"

import * as React from "react"

import { AsteriskIcon, CloudRainIcon, CreditCardIcon, PlusIcon } from "@/components/icons"
import { AppShell, type AppShellNavItem } from "@/components/ui/app-shell"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { DiffReview } from "@/components/ui/diff"
import { Inbox, InboxGroup, InboxItem, InboxMessage, InboxText } from "@/components/ui/inbox"
import { Link } from "@/components/ui/link"
import { NotificationInbox, type Notification } from "@/components/ui/notification-inbox"
import { PromptBox } from "@/components/ui/prompt-box"
import { Separator } from "@/components/ui/separator"
import { Text } from "@/components/ui/text"

// Messages: a school's inbox in the App Shell (List), sorted by what each
// message asks of someone: Needs you, Reply ready, Just so you know, and
// Answered once it has been. The open one stands beside the list. A reply
// the assistant prepared is a Diff Review: every change kept or undone where
// it sits, then sent from the same foot. A message with no reply yet has the
// composer under it. The bell in the top bar answers what can be answered
// without leaving. On a phone the list and the message take turns.
// The stage's states: a prepared reply open (inbox), the same once sent, and
// the bell open (notifications).

type MessagesState = "inbox" | "sent" | "notifications"

type Kind = "needs" | "ready" | "know" | "answered"

type Mail = {
  id: string
  kind: Kind
  from: string
  subject: string
  preview: string
  time: string
  detail: string
  body: string
  unread?: boolean
  draft?: { before: string; after: string }
  sent?: string
}

const kinds: { kind: Kind; label: string }[] = [
  { kind: "needs", label: "Needs you" },
  { kind: "ready", label: "Reply ready" },
  { kind: "know", label: "Just so you know" },
  { kind: "answered", label: "Answered" },
]

const mails: Mail[] = [
  {
    id: "leonor",
    kind: "needs",
    from: "Leonor Santos",
    subject: "Friday doesn't work for me",
    preview: "Is there anything on Saturday?",
    time: "09:42",
    detail: "Leonor Santos, private lesson, Thursday 15:00",
    body: "Thanks for telling me about the wind. I'm at work all Friday, so the new time doesn't help me.\n\nIs there anything on Saturday? If not, I'd rather have the €90 back.",
    unread: true,
  },
  {
    id: "duarte",
    kind: "needs",
    from: "Duarte Pereira",
    subject: "Paying for Tuesday",
    preview: "Can I do it at the beach?",
    time: "09:15",
    detail: "Duarte Pereira, improver, Tuesday 09:30, €90 to pay",
    body: "My card was refused again and I don't know why. Can I pay at the beach next time I'm there?",
    unread: true,
  },
  {
    id: "carolina",
    kind: "needs",
    from: "Carolina Rocha",
    subject: "Bringing my son",
    preview: "He is nine and has surfed twice.",
    time: "08:30",
    detail: "Carolina Rocha, beginner, Saturday 09:00",
    body: "Can my son join my lesson on Saturday? He is nine and has surfed twice. He would need a small wetsuit too.",
    unread: true,
  },
  {
    id: "francisco",
    kind: "ready",
    from: "Francisco Almeida",
    subject: "We are ten now, not eight",
    preview: "Two more want to join the group.",
    time: "08:12",
    detail: "Francisco Almeida, group of 8, today 16:00 at Peniche",
    body: "Hi! Small update for this afternoon. Two more friends landed last night and they want to join, so we'd be ten.\n\nIs that ok, and what do we owe you in total?",
    draft: {
      before:
        "Hi Francisco,\n\nTen is possible in principle, provided that we bring a second instructor, so the relevant parties will be Miguel and Ana with you on the 16:00 at Peniche.\n\nThe two extra places are €45 each. Kindly remit the outstanding balance of €270 at your earliest convenience.\n\nSee you in the water,\nAntónio",
      after:
        "Hi Francisco,\n\nTen is fine. We bring a second instructor, so you'll have Miguel and Ana with you on the 16:00 at Peniche.\n\nThe two extra places are €45 each. With the €180 still open, that makes €270. You can pay at the beach.\n\nSee you in the water,\nAntónio",
    },
  },
  {
    id: "marta",
    kind: "ready",
    from: "Marta Silva",
    subject: "Wetsuit for a tall person",
    preview: "I am 1.86, do you have one?",
    time: "Tue",
    detail: "Marta Silva, beginner, Saturday 09:00",
    body: "Do you have a wetsuit that fits me? I am 1.86 and the last school only had one that stopped at my shins.",
    draft: {
      before: "Hi Marta,\n\nWe are pleased to confirm availability in the size requested. Your ML tall wetsuit will be waiting at the hut from 08:40 on Saturday.\n\nSee you there,\nAntónio",
      after: "Hi Marta,\n\nYes, we have two in your size. Your ML tall wetsuit will be waiting at the hut from 08:40 on Saturday.\n\nSee you there,\nAntónio",
    },
  },
  {
    id: "miguel",
    kind: "know",
    from: "Miguel Costa",
    subject: "Boards are back from repair",
    preview: "All four, number 14 is like new.",
    time: "Tue",
    detail: "Miguel Costa, instructor",
    body: "All four boards are back from repair and in the rack at Peniche. Number 14 is like new.",
  },
  {
    id: "sofia",
    kind: "know",
    from: "Sofia Nunes",
    subject: "Thank you for Sunday",
    preview: "Best birthday in years.",
    time: "Mon",
    detail: "Sofia Nunes, private lesson, Sunday 09:00",
    body: "Thank you for Sunday, and thank Ana for me. Best birthday in years.",
  },
]

// Wednesday 2 December 2026, 09:48.
const now = new Date(2026, 11, 2, 9, 48)
const today = (hour: number, minute: number) => new Date(2026, 11, 2, hour, minute)

const face = (initials: string) => (
  <Avatar size="sm">
    <AvatarFallback>{initials}</AvatarFallback>
  </Avatar>
)

const waiting: Notification[] = [
  {
    id: "ana",
    title: "Ana Vieira wants Friday afternoon off",
    description: "She has two lessons. Vasco is free for both.",
    time: today(9, 44),
    media: face("AV"),
    actions: [
      { id: "give", label: "Give to Vasco" },
      { id: "refuse", label: "Say no" },
    ],
  },
  {
    id: "duarte",
    title: "Duarte Pereira's card was refused",
    description: "€90 for Tuesday, second try.",
    time: today(9, 12),
    media: <CreditCardIcon />,
    actions: [{ id: "link", label: "Send a new link" }],
  },
  {
    id: "wind",
    title: "Wind on Thursday, 38 km/h from 10:00",
    description: "3 lessons moved to Friday, 1 is waiting.",
    time: today(8, 40),
    media: <CloudRainIcon />,
    read: true,
  },
  { id: "miguel", title: "Miguel Costa took the 16:00 at Peniche", time: today(7, 50), media: face("MC"), read: true },
]

const outcomes: Record<string, string> = {
  give: "Vasco has both lessons, Ana knows",
  refuse: "Ana keeps both lessons, she knows",
  link: "New link sent to Duarte",
}

function Bell({ open }: { open: boolean }) {
  const [items, setItems] = React.useState(waiting)
  const change = (id: string, next: Partial<Notification>) => setItems((list) => list.map((item) => (item.id === id ? { ...item, ...next } : item)))
  return (
    <NotificationInbox
      defaultOpen={open}
      now={now}
      notifications={items}
      onSelect={(item) => change(item.id, { read: true })}
      onAction={(item, action) => change(item.id, { read: true, done: outcomes[action] })}
      onMarkAllRead={() => setItems((list) => list.map((item) => ({ ...item, read: true })))}
      foot={<Link href="#">Notification settings</Link>}
    />
  )
}

function Screen({ state }: { state: MessagesState }) {
  const [list, setList] = React.useState(() =>
    state === "sent" ? mails.map((mail): Mail => (mail.id === "francisco" ? { ...mail, kind: "answered", sent: mail.draft?.after } : mail)) : mails
  )
  const [openId, setOpenId] = React.useState("francisco")
  // On a phone the list comes first; a sent reply opens on itself.
  const [reading, setReading] = React.useState(state === "sent")
  const open = list.find(({ id }) => id === openId) ?? list[0]
  const needs = list.filter(({ kind }) => kind === "needs").length

  const send = (text: string) => setList((all) => all.map((mail) => (mail.id === open.id ? { ...mail, kind: "answered", unread: false, sent: text } : mail)))

  const item = (label: string, group: string, count?: number): AppShellNavItem => ({ label, group, count: count ? String(count) : undefined, active: label === "Messages" })

  return (
    <AppShell
      id="mare-messages"
      look="list"
      contentAlign="fill"
      brand={{ name: "Maré", logo: <AsteriskIcon /> }}
      nav={[
        item("Overview", "Day"),
        item("Bookings", "Day", 10),
        item("Calendar", "Day"),
        item("Messages", "Day", needs),
        item("Assistant", "Day"),
        item("Students", "People"),
        item("Instructors", "People"),
        item("Schools", "People"),
        item("Payouts", "Money"),
        item("Reports", "Money"),
      ]}
      settings={{ label: "Settings" }}
      foot={[{ label: "António Ferreira", detail: "Head of Product" }]}
      stripActions={
        <>
          <Bell open={state === "notifications"} />
          <Button className="@max-4xl/app-shell:hidden">New message</Button>
        </>
      }
      phoneLayout={{ action: { label: "New message", icon: PlusIcon, onClick: () => {} }, title: !reading }}
    >
      <Inbox
        open={reading}
        onBack={() => setReading(false)}
        list={kinds.map(({ kind, label }) => {
          const group = list.filter((mail) => mail.kind === kind)
          return group.length ? (
            <InboxGroup key={kind} label={label}>
              {group.map((mail) => (
                <InboxItem
                  key={mail.id}
                  from={mail.from}
                  time={mail.time}
                  subject={mail.subject}
                  preview={mail.preview}
                  unread={mail.unread}
                  current={mail.id === openId}
                  onClick={() => {
                    setOpenId(mail.id)
                    setReading(true)
                    setList((all) => all.map((each) => (each.id === mail.id ? { ...each, unread: false } : each)))
                  }}
                />
              ))}
            </InboxGroup>
          ) : null
        })}
      >
        <InboxMessage key={open.id} subject={open.subject} detail={open.detail}>
          <InboxText>{open.body}</InboxText>
          {open.sent ? (
            <>
              <Separator />
              <div className="flex flex-col gap-3">
                <Text variant="muted">You, 09:48</Text>
                <InboxText>{open.sent}</InboxText>
              </div>
            </>
          ) : open.draft ? (
            <DiffReview title="Your draft, made shorter" before={open.draft.before} after={open.draft.after} action="Send" actionAll="Keep all and send" onAction={send} />
          ) : open.kind === "needs" ? (
            <PromptBox placeholder={`Reply to ${open.from.split(" ")[0]}`} aria-label={`Reply to ${open.from}`} onSend={send} />
          ) : null}
        </InboxMessage>
      </Inbox>
    </AppShell>
  )
}

// A change of state starts the screen again, so each state opens as itself.
function MessagesBlock({ state = "inbox" }: { state?: MessagesState }) {
  return <Screen key={state} state={state} />
}

export { MessagesBlock }
