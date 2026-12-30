"use client"

import * as React from "react"

import { TriangleAlertIcon } from "@/components/icons"
import { BookingActions, BookingFigure, BookingRecord, BookingTodo, Person, school, useSchoolSheets } from "@/components/school"
import { AppShell, AppShellColumn, AppShellColumns, AppShellLead, type AppShellAside } from "@/components/ui/app-shell"
import { Button } from "@/components/ui/button"
import { ErrorState, ErrorStateContent, ErrorStateDescription, ErrorStateHeader, ErrorStateMedia, ErrorStateTitle } from "@/components/ui/error-state"
import { Inspector, InspectorDate, InspectorItem, InspectorSelect, InspectorText, InspectorValue, type InspectorOption } from "@/components/ui/inspector"
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { PageHeader, PageHeaderActions } from "@/components/ui/page-header"
import { Text } from "@/components/ui/text"
import { Toaster, toast } from "@/components/ui/toast"

// Detail starter: one record on its own page, in the App Shell (List), told
// with one of a surf school's bookings. Rename Booking to the app's own
// record. On a desktop one line says how long there is and how much is left,
// over three columns: who, what they need and the four facts; what is left to
// do; what happened, with the face of who did it. On a phone they follow each
// other in one column. Its main button is in the bar, and at the foot of a
// phone and a tablet with the second one beside it; the rest is in the menu at
// the top. On a phone the record's hour, and where that is in the day, stands
// on the picture. Every property to edit is in the aside, an Inspector, closed
// until its button is pressed: a column from 1024, a Sheet under that.
//
// state shows the page under strain, to check before it ships: "long" (a
// name, a summary and tasks two and a half times as long, three times the
// tasks), "empty" (a record just made, nothing in it yet) and "error" (the
// record did not load).

type StarterDetailState = "demo" | "long" | "empty" | "error"

const longer = " for everyone in the group, before they get to the beach"

const statuses: InspectorOption[] = [
  { value: "waiting", label: "Waiting" },
  { value: "confirmed", label: "Confirmed" },
  { value: "cancelled", label: "Cancelled" },
]

const instructors: InspectorOption[] = ["Miguel Costa", "Ana Vieira", "Vasco Reis"].map((name) => ({ value: name, label: name, icon: <Person name={name} size="sm" /> }))

const demoTasks = [
  { id: "t1", label: "Ask Ana to join Miguel", done: true },
  { id: "t2", label: "Take two more boards to Peniche", done: true },
  { id: "t3", label: "Tell Francisco that ten is fine", done: false },
  { id: "t4", label: "Pack ten wetsuits", done: false },
  { id: "t5", label: "Take €270 at the beach", done: false },
]

const demoActivity = [
  { who: "Ana Vieira", what: "Said yes to the 16:00 at Peniche", when: "Today, 09:31" },
  { who: "Miguel Costa", what: "Put two more boards in the van", when: "Today, 09:04" },
  { who: "Francisco Almeida", what: "Asked for two more places", when: "Today, 08:12" },
]

// The record's properties, each edited where it sits: the starter's aside,
// and a part another page can dock beside its own content.
function StarterDetailInspector({ confirmed }: { confirmed?: boolean }) {
  return (
    <Inspector>
      <InspectorItem label="Status">
        <InspectorSelect key={String(confirmed)} options={statuses} defaultValue={confirmed ? "confirmed" : "waiting"} />
      </InspectorItem>
      <InspectorItem label="Instructor">
        <InspectorSelect options={instructors} defaultValue="Miguel Costa" />
      </InspectorItem>
      <InspectorItem label="Day">
        <InspectorDate defaultValue={new Date(2026, 11, 2)} />
      </InspectorItem>
      <InspectorItem label="Beach">
        <InspectorText defaultValue="Peniche" />
      </InspectorItem>
      <InspectorItem label="ID">
        <InspectorValue>MR-2047</InspectorValue>
      </InspectorItem>
      <InspectorItem label="Booked">
        <InspectorValue>21 Nov 2026</InspectorValue>
      </InspectorItem>
    </Inspector>
  )
}

// What happened to the record, newest first.
function StarterDetailActivity({ items = demoActivity }: { items?: typeof demoActivity }) {
  return (
    <ItemGroup className="-mx-2.5 w-auto">
      {items.map((each) => (
        <Item key={each.what} size="sm">
          <ItemMedia>
            <Person name={each.who} />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{each.what}</ItemTitle>
            <ItemDescription>
              {each.who}, {each.when}
            </ItemDescription>
          </ItemContent>
        </Item>
      ))}
    </ItemGroup>
  )
}

function Screen({ state, aside }: { state: StarterDetailState; aside?: AppShellAside | null }) {
  const long = state === "long"
  const empty = state === "empty"
  const tasks = empty
    ? []
    : long
      ? [1, 2, 3].flatMap((round) => demoTasks.map((task) => ({ ...task, id: `${task.id}-${round}`, label: `${task.label}${longer}` })))
      : demoTasks
  const activity = empty ? [] : long ? demoActivity.map((each) => ({ ...each, what: `${each.what}${longer}`, who: `${each.who} de Albuquerque e Vasconcelos` })) : demoActivity
  const name = long ? "Francisco Almeida de Albuquerque e Vasconcelos and nine friends" : "Francisco Almeida"
  const [done, setDone] = React.useState<Record<string, boolean>>(() => Object.fromEntries(tasks.map((task) => [task.id, task.done])))
  const open = tasks.filter((task) => !done[task.id]).length
  const [confirmed, setConfirmed] = React.useState(false)
  const [paid, setPaid] = React.useState(false)
  const sheets = useSchoolSheets({ onSend: (who) => toast.add({ title: `Sent to ${who.split(" ")[0]}` }) })
  const settle = (change: (value: boolean) => void, title: string) => {
    change(true)
    const id = toast.add({ title, actionProps: { children: "Undo", onClick: () => (change(false), toast.close(id)) } })
  }
  const confirm = () => settle(setConfirmed, "Francisco is confirmed")
  const pay = () => settle(setPaid, "€270 from Francisco")
  const write = () => sheets.write("Francisco Almeida")
  const [details, setDetails] = React.useState(false)
  const booking = {
    id: "MR-2047",
    day: "Today",
    start: "16:00",
    end: "18:00",
    who: name,
    what: "Group of 10",
    teacher: "Miguel Costa",
    beach: "Peniche",
    price: 270,
    confirmed,
    paid,
    note: empty
      ? ""
      : `A group of friends. They booked for eight and are ten since this morning, so Ana joins Miguel. The two extra places are €45 each.${
          long
            ? " Four of them have surfed before and six have not, so they split into two groups in the water and meet again for the last quarter of an hour. Two need a wetsuit in a tall size, one does not swim well and stays with Ana the whole time, and everyone gets a towel and something warm to drink at the hut before they go back to the city."
            : ""
        }`,
    todo: tasks.map((task) => ({ ...task, done: done[task.id] })),
  }

  return (
    <>
    <AppShell
      id="starter-detail"
      takeover={sheets.takeover}
      {...school("Bookings")}
      contentAlign="top"
      trail={[{ label: "Bookings", href: "#" }, { label: name }]}
      header={
        <PageHeader look="toprow">
          <PageHeaderActions more={[...(confirmed && !paid ? [{ label: "Mark €270 paid", onClick: pay }] : []), { label: "Move to another day" }, { label: "Cancel booking", variant: "destructive" }]} primary={confirmed ? { label: "Write to Francisco", onClick: write } : { label: "Confirm booking", onClick: confirm }} />
        </PageHeader>
      }
      stage={{ ...school("Bookings").stage, children: state === "error" ? undefined : <BookingFigure booking={{ ...booking, who: "Francisco Almeida" }} now="09:47" /> }}
      phoneLayout={{
        title: "hidden",
        footer: <BookingActions booking={{ ...booking, who: "Francisco Almeida" }} now="09:47" onConfirm={confirm} onPaid={pay} onWrite={write} />,
      }}
      aside={aside === null ? undefined : (aside ?? { title: "Details", closable: true, children: <StarterDetailInspector confirmed={confirmed} /> })}
      asideOpen={aside ? undefined : details}
      onAsideOpenChange={setDetails}
    >
      {state === "error" ? (
        <ErrorState>
          <ErrorStateHeader>
            <ErrorStateMedia>
              <TriangleAlertIcon />
            </ErrorStateMedia>
            <ErrorStateTitle>The booking did not load</ErrorStateTitle>
            <ErrorStateDescription>Nothing is lost. Check the connection and try again.</ErrorStateDescription>
          </ErrorStateHeader>
          <ErrorStateContent>
            <Button variant="outline">Try again</Button>
          </ErrorStateContent>
        </ErrorState>
      ) : (
        <>
        <AppShellLead more={empty ? "just booked." : open === 0 ? "everything is ready." : `${open} ${open === 1 ? "thing" : "things"} left to do.`}>6 hours to go,</AppShellLead>
        <AppShellColumns>
        <BookingRecord booking={booking} heading="h2" apart>
          {empty && (
            <Text variant="muted">Nothing to do yet, and nothing has happened. Both show here.</Text>
          )}
        </BookingRecord>
        {!empty && (
          <AppShellColumn label="To do">
            <BookingTodo booking={booking} onTick={(id, ticked) => setDone((current) => ({ ...current, [id]: ticked }))} />
          </AppShellColumn>
        )}
        {!empty && (
          <AppShellColumn label="Activity">
            <StarterDetailActivity items={activity} />
          </AppShellColumn>
        )}
        </AppShellColumns>
        </>
      )}
    </AppShell>
    <Toaster />
    </>
  )
}

// A change of state starts the screen again, so each state opens as itself.
// aside swaps what stands in the docked aside (an App Shell aside): left
// out, the record's Details; null leaves the page without one.
function StarterDetailBlock({ state = "demo", aside }: { state?: StarterDetailState; aside?: AppShellAside | null }) {
  return <Screen key={state} state={state} aside={aside} />
}

export { StarterDetailActivity, StarterDetailBlock, StarterDetailInspector }
