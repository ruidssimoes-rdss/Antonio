"use client"

import * as React from "react"

import { TriangleAlertIcon } from "@/components/icons"
import { Person, school } from "@/components/school"
import { AppShell, type AppShellAside } from "@/components/ui/app-shell"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { ErrorState, ErrorStateContent, ErrorStateDescription, ErrorStateHeader, ErrorStateMedia, ErrorStateTitle } from "@/components/ui/error-state"
import { Inspector, InspectorDate, InspectorItem, InspectorSelect, InspectorText, InspectorValue, type InspectorOption } from "@/components/ui/inspector"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { PageHeader, PageHeaderActions } from "@/components/ui/page-header"
import { Text } from "@/components/ui/text"

// Detail starter: one record with its properties in a docked aside, in the
// App Shell (List), told with one of a surf school's bookings. Rename Booking
// to the app's own record. The bar holds the way back ("Bookings, Francisco
// Almeida") and the page's actions. The content is the record's own work, in
// sections on thin rules (Cards, which the page makes sections): what it is
// in a few lines, what is left to do, the latest activity with the face of
// who did it. The aside, one
// thin rule beside the content and no second surface, holds the record's
// properties in an Inspector, each value edited where it sits; it can be
// closed and brought back from the top row. Below 1024px the aside opens
// as a Sheet from the top row.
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
function StarterDetailInspector() {
  return (
    <Inspector>
      <InspectorItem label="Status">
        <InspectorSelect options={statuses} defaultValue="waiting" />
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
  const ticked = Object.values(done).filter(Boolean).length
  const nothing = (title: string, line: string) => (
    <Empty className="py-6">
      <EmptyHeader>
        <EmptyTitle>{title}</EmptyTitle>
        <EmptyDescription>{line}</EmptyDescription>
      </EmptyHeader>
    </Empty>
  )

  return (
    <AppShell
      id="starter-detail"
      {...school("Bookings")}
      contentAlign="top"
      trail={[{ label: "Bookings", href: "#" }, { label: name }]}
      header={
        <PageHeader look="toprow">
          <PageHeaderActions secondary={[{ label: "Message" }]} more={[{ label: "Cancel booking", variant: "destructive" }]} primary={{ label: "Confirm booking" }} />
        </PageHeader>
      }
      phoneLayout={{ footer: <Button className="w-full">Confirm booking</Button> }}
      aside={aside === null ? undefined : (aside ?? { title: "Details", closable: true, children: <StarterDetailInspector /> })}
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
      <div className="flex min-w-0 flex-col gap-8">
        <Card>
          <CardHeader>
            <CardTitle>About</CardTitle>
          </CardHeader>
          <CardContent>
            {empty ? (
              nothing("Nothing written yet", "A few lines on who is coming and what they need.")
            ) : (
            <Text variant="reading">
              A group of friends on the 16:00 at Peniche. They booked for eight and are ten since this morning, so Ana
              joins Miguel. The two extra places are €45 each, which makes €270 to pay.
              {long &&
                " Four of them have surfed before and six have not, so they split into two groups in the water and meet again for the last quarter of an hour. Two need a wetsuit in a tall size, one does not swim well and stays with Ana the whole time, and everyone gets a towel and something warm to drink at the hut before they go back to the city."}
            </Text>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>To do</CardTitle>
            <CardDescription>
              {ticked} of {tasks.length} done
            </CardDescription>
          </CardHeader>
          <CardContent>
            {empty && nothing("Nothing to do yet", "Add the first thing to do.")}
            <ItemGroup className="-mx-2.5 w-auto">
              {tasks.map((task) => (
                <Item key={task.id} size="sm">
                  <ItemActions>
                    <Checkbox
                      id={`starter-task-${task.id}`}
                      aria-label={task.label}
                      checked={done[task.id]}
                      onCheckedChange={(checked) => setDone((current) => ({ ...current, [task.id]: checked === true }))}
                    />
                  </ItemActions>
                  <ItemContent>
                    <ItemTitle>{task.label}</ItemTitle>
                  </ItemContent>
                </Item>
              ))}
            </ItemGroup>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Activity</CardTitle>
          </CardHeader>
          <CardContent>
            {empty && nothing("Nothing has happened yet", "Changes to this booking show here.")}
            <StarterDetailActivity items={activity} />
          </CardContent>
        </Card>
      </div>
      )}
    </AppShell>
  )
}

// A change of state starts the screen again, so each state opens as itself.
// aside swaps what stands in the docked aside (an App Shell aside): left
// out, the record's Details; null leaves the page without one.
function StarterDetailBlock({ state = "demo", aside }: { state?: StarterDetailState; aside?: AppShellAside | null }) {
  return <Screen key={state} state={state} aside={aside} />
}

export { StarterDetailActivity, StarterDetailBlock, StarterDetailInspector }
