"use client"

import * as React from "react"

import {
  AsteriskIcon,
  BarChartIcon,
  FolderIcon,
  HomeIcon,
  InboxIcon,
  SettingsIcon,
  UsersIcon,
  type IconComponent,
} from "@/components/icons"
import { AppShell, type AppShellNavItem } from "@/components/ui/app-shell"
import { Breadcrumb, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSection } from "@/components/ui/breadcrumb"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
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

const tasks = [
  { id: "t1", label: "Agree the page list", done: true },
  { id: "t2", label: "Write the new home page", done: true },
  { id: "t3", label: "Pick the photos", done: false },
  { id: "t4", label: "Review with the team", done: false },
  { id: "t5", label: "Publish", done: false },
]

const activity = [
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

function StarterDetailBlock() {
  const [done, setDone] = React.useState<Record<string, boolean>>(() => Object.fromEntries(tasks.map((task) => [task.id, task.done])))
  const ticked = Object.values(done).filter(Boolean).length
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
            <BreadcrumbPage>Website refresh</BreadcrumbPage>
          </BreadcrumbList>
        </Breadcrumb>
      }
      header={
        <PageHeader look="toprow">
          <PageHeaderActions secondary={[{ label: "Share" }]} more={[{ label: "Archive", variant: "destructive" }]} primary={{ label: "Mark done" }} />
        </PageHeader>
      }
      aside={{
        title: "Details",
        closable: true,
        children: (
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
        ),
      }}
    >
      <div className="flex min-w-0 flex-col gap-8">
        <Card look="section">
          <CardHeader>
            <CardTitle>Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <Text variant="reading">
              A lighter site with fewer pages: a new home page, one page for each service and the contact form moved to the
              top. Photos come from the shoot in November.
            </Text>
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
            <ItemGroup className="-mx-2.5 w-auto">
              {activity.map((each) => (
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
          </CardContent>
        </Card>
      </div>
    </AppShell>
  )
}

export { StarterDetailBlock }
