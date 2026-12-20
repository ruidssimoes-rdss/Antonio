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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { AppShell, type AppShellAside, type AppShellNavItem } from "@/components/ui/app-shell"
import { Breadcrumb, BreadcrumbList, BreadcrumbPage, BreadcrumbSection } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import { PageHeader, PageHeaderActions } from "@/components/ui/page-header"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

// Settings starter: every setting on one page, in sections, a bare screen
// to start an app from, with no domain in it. The top strip holds the trail
// ("Settings / General"). The panel's top row holds Save, the page's one
// action, so it is in the same place however far down the page is read.
// The sections sit on thin rules (Card's section look), never in boxes:
// each a title and a line saying what it covers, then its fields, 400px
// wide at most, labels inside the fields. Anything that cannot be undone
// sits last, behind an Alert Dialog.

const languages = [
  { value: "en-GB", label: "English (UK)" },
  { value: "pt-PT", label: "Português (Portugal)" },
]

const zones = [
  { value: "Europe/Lisbon", label: "Lisbon (GMT+0)" },
  { value: "Europe/Amsterdam", label: "Amsterdam (GMT+1)" },
]

const notifications = [
  { key: "mentions", label: "Mentions", line: "An email when someone mentions you.", on: true },
  { key: "assigned", label: "Assigned to you", line: "An email when a record is given to you.", on: true },
  { key: "weekly", label: "Weekly summary", line: "What changed, every Monday at 08:00.", on: false },
]

const sections: { label: string; icon: IconComponent }[] = [
  { label: "Overview", icon: HomeIcon },
  { label: "Projects", icon: FolderIcon },
  { label: "Inbox", icon: InboxIcon },
  { label: "People", icon: UsersIcon },
  { label: "Reports", icon: BarChartIcon },
]

// aside puts a docked aside beside the page (an App Shell aside); the
// starter has none of its own.
function StarterSettingsBlock({ aside }: { aside?: AppShellAside | null }) {
  const nav: AppShellNavItem[] = sections.map(({ label, icon }) => ({ label, icon }))

  return (
    <AppShell
      id="starter-settings"
      aside={aside ?? undefined}
      contentAlign="top"
      brand={{ name: "Workspace", logo: <AsteriskIcon /> }}
      nav={nav}
      settings={{ label: "Settings", icon: SettingsIcon, active: true }}
      breadcrumb={
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbSection>Settings</BreadcrumbSection>
            <BreadcrumbPage>General</BreadcrumbPage>
          </BreadcrumbList>
        </Breadcrumb>
      }
      header={
        <PageHeader look="toprow">
          <PageHeaderActions primary={{ label: "Save changes" }} />
        </PageHeader>
      }
    >
      <form className="mx-auto flex w-full max-w-100 min-w-0 flex-col gap-8" onSubmit={(event) => event.preventDefault()}>
        <Card look="section">
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>How the workspace shows to the people in it.</CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup className="gap-3">
              <Field>
                <InputGroup>
                  <InputGroupInput id="starter-settings-name" label="Workspace name" defaultValue="Workspace" />
                </InputGroup>
              </Field>
              <Field>
                <InputGroup>
                  <InputGroupInput id="starter-settings-email" label="Contact email" type="email" defaultValue="hello@example.com" />
                </InputGroup>
              </Field>
            </FieldGroup>
          </CardContent>
        </Card>

        <Card look="section">
          <CardHeader>
            <CardTitle>Region</CardTitle>
            <CardDescription>The language, and the time zone dates are shown in.</CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup className="gap-3">
              <Field>
                <FieldLabel htmlFor="starter-settings-language">Language</FieldLabel>
                <Select items={languages} defaultValue="en-GB">
                  <SelectTrigger id="starter-settings-language" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map((each) => (
                      <SelectItem key={each.value} value={each.value}>
                        {each.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <FieldLabel htmlFor="starter-settings-zone">Time zone</FieldLabel>
                <Select items={zones} defaultValue="Europe/Lisbon">
                  <SelectTrigger id="starter-settings-zone" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {zones.map((each) => (
                      <SelectItem key={each.value} value={each.value}>
                        {each.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            </FieldGroup>
          </CardContent>
        </Card>

        <Card look="section">
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>Which emails the workspace sends you.</CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup className="gap-3">
              {notifications.map(({ key, label, line, on }, index) => (
                <React.Fragment key={key}>
                  {index > 0 && <FieldSeparator />}
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldLabel htmlFor={`starter-settings-${key}`}>{label}</FieldLabel>
                      <FieldDescription>{line}</FieldDescription>
                    </FieldContent>
                    <Switch id={`starter-settings-${key}`} defaultChecked={on} />
                  </Field>
                </React.Fragment>
              ))}
            </FieldGroup>
          </CardContent>
        </Card>

        <Card look="section">
          <CardHeader>
            <CardTitle>Delete workspace</CardTitle>
            <CardDescription>Removes the workspace and everything in it. This cannot be undone.</CardDescription>
          </CardHeader>
          <CardContent>
            <AlertDialog>
              <AlertDialogTrigger render={<Button variant="destructive" />}>Delete workspace</AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete Workspace?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Every project, file and person in it is removed for good. This cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Keep workspace</AlertDialogCancel>
                  <AlertDialogAction variant="destructive">Delete workspace</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>
      </form>
    </AppShell>
  )
}

export { StarterSettingsBlock }
