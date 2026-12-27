"use client"

import * as React from "react"

import {
  ArchiveIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  ClockIcon,
  CloudRainIcon,
  CreditCardIcon,
  LifeRingIcon,
  MapPinIcon,
  PlusIcon,
  StarIcon,
  SurfboardIcon,
  UserIcon,
  UsersIcon,
  WalletIcon,
  type IconComponent,
} from "@/components/icons"
import { Person, school, useSchoolSheets } from "@/components/school"
import { AppShell, AppShellFigure } from "@/components/ui/app-shell"
import { Button } from "@/components/ui/button"
import { DiffReview } from "@/components/ui/diff"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Inbox, InboxGroup, InboxItem, InboxMessage, InboxText } from "@/components/ui/inbox"
import { Link } from "@/components/ui/link"
import { NotificationInbox, type Notification } from "@/components/ui/notification-inbox"
import { PromptBox } from "@/components/ui/prompt-box"
import { Separator } from "@/components/ui/separator"
import { Text } from "@/components/ui/text"
import { Toaster, toast } from "@/components/ui/toast"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

// Messages: a school's inbox in the App Shell (List), sorted by what each
// message asks of someone: Needs you, Reply ready, Just so you know, and
// Answered once it has been. The open one stands beside the list. A reply
// the assistant prepared is a Diff Review: the finished text, each change
// underlined and opened on a click, then sent from the same foot. Any other
// message has the composer under it. Over the message stand its tools: put it
// away, put it off, star it, and the way to the one before and after. What was
// put away says so in its own row, with Undo, and so does a reply just sent.
// The bell in the top bar answers what can be answered without leaving. On a phone the list and the message take turns.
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
  facts: { icon: IconComponent; label: string }[]
  body: string
  unread?: boolean
  starred?: boolean
  // Put away or put off: what its row says instead.
  done?: string
  draft?: { before: string; after: string; reasons: string[] }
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
    facts: [{ icon: UserIcon, label: "Private lesson" }, { icon: ClockIcon, label: "Thursday, 15:00" }],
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
    facts: [{ icon: ClockIcon, label: "Tuesday, 09:30" }, { icon: WalletIcon, label: "€90 to pay" }],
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
    facts: [{ icon: UsersIcon, label: "Beginner group" }, { icon: ClockIcon, label: "Saturday, 09:00" }],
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
    facts: [{ icon: UsersIcon, label: "Group of 8" }, { icon: ClockIcon, label: "Today, 16:00" }, { icon: MapPinIcon, label: "Peniche" }, { icon: WalletIcon, label: "€180 to pay" }],
    body: "Hi! Small update for this afternoon. Two more friends landed last night and they want to join, so we'd be ten.\n\nIs that ok, and what do we owe you in total?",
    draft: {
      before:
        "Hi Francisco,\n\nTen is possible in principle, provided that we bring a second instructor, so the relevant parties will be Miguel and Ana with you on the 16:00 at Peniche.\n\nThe two extra places are €45 each. Kindly remit the outstanding balance of €270 at your earliest convenience.\n\nSee you in the water,\nAntónio",
      after:
        "Hi Francisco,\n\nTen is fine. We bring a second instructor, so you'll have Miguel and Ana with you on the 16:00 at Peniche.\n\nThe two extra places are €45 each. With the €180 still open, that makes €270. You can pay at the beach.\n\nSee you in the water,\nAntónio",
      reasons: ["Says yes straight away", "You, not the relevant parties", "Does the sum, and says where to pay"],
    },
  },
  {
    id: "marta",
    kind: "ready",
    from: "Marta Silva",
    subject: "Wetsuit for a tall person",
    preview: "I am 1.86, do you have one?",
    time: "Tue",
    facts: [{ icon: ClockIcon, label: "Saturday, 09:00" }, { icon: SurfboardIcon, label: "Beginner" }],
    body: "Do you have a wetsuit that fits me? I am 1.86 and the last school only had one that stopped at my shins.",
    draft: {
      before: "Hi Marta,\n\nWe are pleased to confirm availability in the size requested. Your ML tall wetsuit will be waiting at the hut from 08:40 on Saturday.\n\nSee you there,\nAntónio",
      after: "Hi Marta,\n\nYes, we have two in your size. Your ML tall wetsuit will be waiting at the hut from 08:40 on Saturday.\n\nSee you there,\nAntónio",
      reasons: ["Answers the question first"],
    },
  },
  {
    id: "miguel",
    kind: "know",
    from: "Miguel Costa",
    subject: "Boards are back from repair",
    preview: "All four, number 14 is like new.",
    time: "Tue",
    facts: [{ icon: LifeRingIcon, label: "Instructor" }, { icon: MapPinIcon, label: "Peniche" }],
    body: "All four boards are back from repair and in the rack at Peniche. Number 14 is like new.",
  },
  {
    id: "sofia",
    kind: "know",
    from: "Sofia Nunes",
    subject: "Thank you for Sunday",
    preview: "Best birthday in years.",
    time: "Mon",
    facts: [{ icon: UserIcon, label: "Private lesson" }, { icon: ClockIcon, label: "Sunday, 09:00" }],
    body: "Thank you for Sunday, and thank Ana for me. Best birthday in years.",
  },
]

// Wednesday 2 December 2026, 09:48.
const now = new Date(2026, 11, 2, 9, 48)
const today = (hour: number, minute: number) => new Date(2026, 11, 2, hour, minute)

// When a message put off comes back.
const later = [
  { label: "This afternoon, 14:00", done: "Back this afternoon at 14:00" },
  { label: "Tomorrow, 09:00", done: "Back tomorrow at 09:00" },
  { label: "Monday, 09:00", done: "Back on Monday at 09:00" },
]

const waiting: Notification[] = [
  {
    id: "ana",
    title: "Ana Vieira wants Friday afternoon off",
    description: "She has two lessons. Vasco is free for both.",
    time: today(9, 44),
    media: <Person name="Ana Vieira" size="sm" />,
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
  { id: "miguel", title: "Miguel Costa took the 16:00 at Peniche", time: today(7, 50), media: <Person name="Miguel Costa" size="sm" />, read: true },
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

// One of the open message's tools: an icon, named in a tooltip.
function Tool({ label, children, ...props }: { label: string } & React.ComponentProps<typeof Button>) {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label={label} {...props} />}>{children}</TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

function Screen({ state }: { state: MessagesState }) {
  const [list, setList] = React.useState(() =>
    state === "sent" ? mails.map((mail): Mail => (mail.id === "francisco" ? { ...mail, sent: mail.draft?.after } : mail)) : mails
  )
  const [openId, setOpenId] = React.useState("francisco")
  // On a phone the list comes first; a sent reply opens on itself.
  const [reading, setReading] = React.useState(state === "sent")
  const kindOf = (mail: Mail): Kind => (mail.sent ? "answered" : mail.kind)
  // The order they stand in, without the ones put away.
  const order = kinds.flatMap(({ kind }) => list.filter((mail) => kindOf(mail) === kind && !mail.done))
  const open = list.find(({ id }) => id === openId) ?? list[0]
  const at = order.findIndex(({ id }) => id === openId)
  const needs = order.filter((mail) => kindOf(mail) === "needs").length

  const change = (id: string, next: Partial<Mail>) => setList((all) => all.map((mail) => (mail.id === id ? { ...mail, ...next } : mail)))
  const show = (id: string) => {
    setOpenId(id)
    change(id, { unread: false })
  }
  // The reply's box leaves once it is sent, so focus goes to its Undo.
  const [justSent, setJustSent] = React.useState("")
  const send = (text: string) => {
    change(open.id, { unread: false, sent: text })
    setJustSent(open.id)
  }
  // The next one opens in its place; on a phone the list comes back.
  const putAway = (done: string) => {
    change(open.id, { done, unread: false })
    const next = order[at + 1] ?? order[at - 1]
    if (next) setOpenId(next.id)
    setReading(false)
  }

  const sheets = useSchoolSheets({ onSend: (who) => toast.add({ title: `Sent to ${who.split(" ")[0]}` }) })

  return (
    <>
    <AppShell
      id="mare-messages"
      takeover={sheets.takeover}
      {...school("Messages", { counts: { Messages: needs } })}
      stage={{
        ...school("Messages").stage,
        // A message open on a phone has the whole screen.
        children: reading ? undefined : (
          <AppShellFigure value={needs || "Nobody"} detail={needs ? "Waiting for you" : "is waiting for you"}>
            <div className="flex justify-center gap-3">
              {order
                .filter((mail) => kindOf(mail) === "needs")
                .map((mail) => (
                  <Button
                    key={mail.id}
                    variant="ghost"
                    size="face"
                    aria-label={`Open ${mail.from}`}
                    onClick={() => {
                      show(mail.id)
                      setReading(true)
                    }}
                  >
                    <Person name={mail.from} size="lg" />
                  </Button>
                ))}
            </div>
          </AppShellFigure>
        ),
      }}
      contentAlign="fill"
      stripActions={
        <>
          <Button variant="outline" onClick={() => sheets.write()}>New message</Button>
          <Bell open={state === "notifications"} />
        </>
      }
      phoneLayout={{ action: reading ? undefined : { label: "New message", icon: PlusIcon, onClick: () => sheets.write() }, title: !reading }}
    >
      <Inbox
        open={reading}
        onBack={() => setReading(false)}
        tools={
          <>
            <Tool label="Archive" onClick={() => putAway("Archived")}>
              <ArchiveIcon />
            </Tool>
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="Snooze" />}>
                <ClockIcon />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-52">
                <DropdownMenuGroup>
                  {later.map(({ label, done }) => (
                    <DropdownMenuItem key={label} onClick={() => putAway(done)}>
                      {label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            <Tool label="Star" aria-pressed={Boolean(open.starred)} onClick={() => change(open.id, { starred: !open.starred })}>
              <StarIcon />
            </Tool>
            <Text variant="muted" className="ms-auto pe-2">
              {at + 1} of {order.length}
            </Text>
            <Tool label="Previous message" disabled={at <= 0} onClick={() => show(order[at - 1].id)}>
              <ChevronUpIcon />
            </Tool>
            <Tool label="Next message" disabled={at === order.length - 1} onClick={() => show(order[at + 1].id)}>
              <ChevronDownIcon />
            </Tool>
          </>
        }
        list={kinds.map(({ kind, label }) => {
          const group = list.filter((mail) => kindOf(mail) === kind)
          return group.length ? (
            <InboxGroup key={kind} label={label}>
              {group.map((mail) => (
                <InboxItem
                  key={mail.id}
                  media={<Person name={mail.from} />}
                  from={mail.from}
                  time={mail.time}
                  subject={mail.subject}
                  preview={mail.preview}
                  unread={mail.unread}
                  current={mail.id === openId}
                  done={mail.done && `${mail.from}. ${mail.done}`}
                  onUndo={() => {
                    change(mail.id, { done: undefined })
                    setOpenId(mail.id)
                  }}
                  onClick={() => {
                    show(mail.id)
                    setReading(true)
                  }}
                />
              ))}
            </InboxGroup>
          ) : null
        })}
      >
        <InboxMessage key={open.id} subject={open.subject} from={open.from} media={<Person name={open.from} size="lg" />} time={open.time} facts={open.facts}>
          <InboxText>{open.body}</InboxText>
          {open.sent ? (
            <>
              <Separator />
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <Text variant="muted" role="status">
                    You, sent at 09:48
                  </Text>
                  <Button variant="ghost" size="sm" autoFocus={justSent === open.id} onClick={() => change(open.id, { sent: undefined })}>
                    Undo
                  </Button>
                </div>
                <InboxText>{open.sent}</InboxText>
              </div>
            </>
          ) : open.draft ? (
            <DiffReview title="Your draft, made shorter" by="By the assistant" before={open.draft.before} after={open.draft.after} reasons={open.draft.reasons} action="Send" onAction={send} />
          ) : (
            <PromptBox placeholder={`Reply to ${open.from.split(" ")[0]}`} aria-label={`Reply to ${open.from}`} onSend={send} />
          )}
        </InboxMessage>
      </Inbox>
    </AppShell>
    <Toaster />
    </>
  )
}

// A change of state starts the screen again, so each state opens as itself.
function MessagesBlock({ state = "inbox" }: { state?: MessagesState }) {
  return <Screen key={state} state={state} />
}

export { MessagesBlock }
