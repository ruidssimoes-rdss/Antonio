"use client"

import * as React from "react"

import {
  AsteriskIcon,
  BarChartIcon,
  FolderIcon,
  HomeIcon,
  InboxIcon,
  SettingsIcon,
  TriangleAlertIcon,
  UsersIcon,
  type IconComponent,
} from "@/components/icons"
import { AppShell, type AppShellAside, type AppShellNavItem } from "@/components/ui/app-shell"
import { Breadcrumb, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSection } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { ErrorState, ErrorStateContent, ErrorStateDescription, ErrorStateHeader, ErrorStateMedia, ErrorStateTitle } from "@/components/ui/error-state"
import { Inspector, InspectorDate, InspectorItem, InspectorSelect, InspectorText, InspectorValue, type InspectorOption } from "@/components/ui/inspector"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item"
import { PageHeader, PageHeaderActions } from "@/components/ui/page-header"
import { Text } from "@/components/ui/text"

// Detail starter: one record with its properties in a docked aside, a bare
// screen to start an app from, with no domain in it. Rename Project to the
// app's own record. The top strip holds the trail ("Projects / Website
// refresh"). The panel's top row holds the page's actions. The content is
// the record's own work, in sections on thin rules (Card's section look):
// a short summary, the tasks to tick, the latest activity, the rows'
// text on the section's left edge. The aside, one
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

const longer = " for the northern region, second half of the year, revised"

const statuses: InspectorOption[] = [
  { value: "active", label: "Active" },
  { value: "paused", label: "Paused" },
  { value: "done", label: "Done" },
]

const owners: InspectorOption[] = [
  { value: "ana", label: "Ana Vieira" },
  { value: "miguel", label: "Miguel Costa" },
  { value: "luisa", label: "Luísa Brito" },
]

const demoTasks = [
  { id: "t1", label: "Agree the page list", done: true },
  { id: "t2", label: "Write the new home page", done: true },
  { id: "t3", label: "Pick the photos", done: false },
  { id: "t4", label: "Review with the team", done: false },
  { id: "t5", label: "Publish", done: false },
]

const demoActivity = [
  { who: "Ana Vieira", what: "Ticked Write the new home page", when: "Today, 10:42" },
  { who: "Miguel Costa", what: "Added 3 photos", when: "Yesterday, 16:05" },
  { who: "Ana Vieira", what: "Moved the due date to 18 Dec", when: "2 Dec, 09:30" },
]

const sections: { label: string; icon: IconComponent }[] = [
  { label: "Overview", icon: HomeIcon },
  { label: "Projects", icon: FolderIcon },
  { label: "Inbox", icon: InboxIcon },
  { label: "People", icon: UsersIcon },
  { label: "Reports", icon: BarChartIcon },
]

// The record's properties, each edited where it sits: the starter's aside,
// and a part another page can dock beside its own content.
function StarterDetailInspector() {
  return (
    <Inspector>
      <InspectorItem label="Status">
        <InspectorSelect options={statuses} defaultValue="active" />
      </InspectorItem>
      <InspectorItem label="Owner">
        <InspectorSelect options={owners} defaultValue="ana" />
      </InspectorItem>
      <InspectorItem label="Due">
        <InspectorDate defaultValue={new Date(2026, 11, 18)} />
      </InspectorItem>
      <InspectorItem label="Client">
        <InspectorText defaultValue="In house" />
      </InspectorItem>
      <InspectorItem label="ID">
        <InspectorValue>P-101</InspectorValue>
      </InspectorItem>
      <InspectorItem label="Created">
        <InspectorValue>3 Nov 2026</InspectorValue>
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
  const name = long ? `Website refresh${longer}` : "Website refresh"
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
  const nav: AppShellNavItem[] = sections.map(({ label, icon }) => ({ label, icon, active: label === "Projects" }))

  return (
    <AppShell
      id="starter-detail"
      contentAlign="top"
      brand={{ name: "Workspace", logo: <AsteriskIcon /> }}
      nav={nav}
      settings={{ label: "Settings", icon: SettingsIcon }}
      breadcrumb={
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbSection>
              <BreadcrumbLink href="#">Projects</BreadcrumbLink>
            </BreadcrumbSection>
            <BreadcrumbPage>{name}</BreadcrumbPage>
          </BreadcrumbList>
        </Breadcrumb>
      }
      header={
        <PageHeader look="toprow">
          <PageHeaderActions secondary={[{ label: "Share" }]} more={[{ label: "Archive", variant: "destructive" }]} primary={{ label: "Mark done" }} />
        </PageHeader>
      }
      aside={aside === null ? undefined : (aside ?? { title: "Details", closable: true, children: <StarterDetailInspector /> })}
    >
      {state === "error" ? (
        <ErrorState>
          <ErrorStateHeader>
            <ErrorStateMedia>
              <TriangleAlertIcon />
            </ErrorStateMedia>
            <ErrorStateTitle>The project did not load</ErrorStateTitle>
            <ErrorStateDescription>Nothing is lost. Check the connection and try again.</ErrorStateDescription>
          </ErrorStateHeader>
          <ErrorStateContent>
            <Button variant="outline">Try again</Button>
          </ErrorStateContent>
        </ErrorState>
      ) : (
      <div className="flex min-w-0 flex-col gap-8">
        <Card look="section">
          <CardHeader>
            <CardTitle>Summary</CardTitle>
          </CardHeader>
          <CardContent>
            {empty ? (
              nothing("No summary yet", "A few lines on what this project is for.")
            ) : (
            <Text variant="reading">
              A lighter site with fewer pages: a new home page, one page for each service and the contact form moved to the
              top. Photos come from the shoot in November.
              {long &&
                " The old site keeps running until the new one is checked on a phone, on a tablet and on a wide screen, in both themes, by two people who did not build it. Every page that goes is redirected to the page that takes its place, and the list of those is kept with the project so nothing that was linked from outside stops working."}
            </Text>
            )}
          </CardContent>
        </Card>

        <Card look="section">
          <CardHeader>
            <CardTitle>Tasks</CardTitle>
            <CardDescription>
              {ticked} of {tasks.length} done
            </CardDescription>
          </CardHeader>
          <CardContent>
            {empty && nothing("No tasks yet", "Add the first thing to do.")}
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

        <Card look="section">
          <CardHeader>
            <CardTitle>Activity</CardTitle>
          </CardHeader>
          <CardContent>
            {empty && nothing("Nothing has happened yet", "Changes to this project show here.")}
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
