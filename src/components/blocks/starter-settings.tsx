"use client"

import * as React from "react"

import { AsteriskIcon } from "@/components/icons"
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
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldSeparator, FieldTitle } from "@/components/ui/field"
import { InlineEdit } from "@/components/ui/inline-edit"
import { FocusedColumn } from "@/components/ui/page-column"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

// Settings starter: an app's settings, a screen to start from. Every setting
// is one quiet row: its name at the start, its value at the end, a line
// under the name only where the name is not enough. The value is the
// control: text opens to a field, a choice to its list, both where they
// stand, and each saves by itself, so there is no form and no Save. Rows sit
// between hairlines in a Focused Column, in sections with a title and more
// room around them than between their rows. What cannot be undone sits last,
// behind an Alert Dialog. Swap the school's settings for the app's own.
// state "page" (the default) shows every section on one page, for a handful
// of them; "sections" shows one at a time, picked from the pages under
// Settings in the list, for more.

type StarterSettingsState = "page" | "sections"

type SectionId = "basics" | "weather" | "money" | "close"

type Setting = { id: string; label: string; line?: string } & (
  | { kind: "text"; value: string }
  | { kind: "choice"; value: string; options: string[] }
  | { kind: "switch"; on: boolean }
)

const parts: { id: SectionId; label: string; settings: Setting[] }[] = [
  {
    id: "basics",
    label: "Basics",
    settings: [
      { id: "name", label: "Name", kind: "text", value: "Maré" },
      { id: "email", label: "Contact email", kind: "text", value: "ola@mare.example" },
      { id: "language", label: "Language", kind: "choice", value: "English", options: ["English", "Português"] },
      { id: "zone", label: "Time zone", kind: "choice", value: "Lisbon", options: ["Lisbon", "Azores", "Amsterdam"] },
    ],
  },
  {
    id: "weather",
    label: "Bad weather",
    settings: [
      { id: "wind", label: "Hold lessons above", line: "Beginners only, everyone else decides on the day.", kind: "choice", value: "30 km/h", options: ["20 km/h", "25 km/h", "30 km/h", "35 km/h"] },
      { id: "offer", label: "Offer a new time by itself", line: "Students say yes before anything moves.", kind: "switch", on: true },
      { id: "tell", label: "Tell the instructors", kind: "switch", on: true },
    ],
  },
  {
    id: "money",
    label: "Money",
    settings: [
      { id: "payouts", label: "Payouts", line: "The next one is €1,240 on Friday.", kind: "choice", value: "Every Friday", options: ["Every day", "Every Friday", "Every month"] },
      { id: "account", label: "Bank account", kind: "text", value: "PT50 ending 4821" },
    ],
  },
  { id: "close", label: "Close the school", settings: [] },
]

const sections: { label: string; group: string; count?: string }[] = [
  { label: "Overview", group: "Day" },
  { label: "Bookings", group: "Day", count: "10" },
  { label: "Calendar", group: "Day" },
  { label: "Messages", group: "Day", count: "3" },
  { label: "Assistant", group: "Day" },
  { label: "Students", group: "People" },
  { label: "Instructors", group: "People" },
  { label: "Schools", group: "People" },
  { label: "Payouts", group: "Money" },
  { label: "Reports", group: "Money" },
]

function SettingValue({ setting }: { setting: Setting }) {
  const id = `starter-settings-${setting.id}`
  if (setting.kind === "switch") return <Switch id={id} defaultChecked={setting.on} />
  if (setting.kind === "text") return <InlineEdit align="end" aria-label={setting.label} defaultValue={setting.value} className="mx-0 -me-2 w-1/2" />
  return (
    <Select defaultValue={setting.value}>
      <SelectTrigger look="quiet" aria-label={setting.label} className="-me-2.5">
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end">
        {setting.options.map((option) => (
          <SelectItem key={option} value={option}>
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function Section({ label, settings }: { label: string; settings: Setting[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{label}</CardTitle>
      </CardHeader>
      <CardContent>
        <FieldGroup className="gap-1.5">
          {settings.map((setting, index) => (
            <React.Fragment key={setting.id}>
              {index > 0 && <FieldSeparator />}
              <Field orientation="horizontal" className="min-h-10 has-[>[data-slot=field-content]]:items-center">
                <FieldContent>
                  {setting.kind === "switch" ? <FieldLabel htmlFor={`starter-settings-${setting.id}`}>{setting.label}</FieldLabel> : <FieldTitle>{setting.label}</FieldTitle>}
                  {setting.line && <FieldDescription>{setting.line}</FieldDescription>}
                </FieldContent>
                <SettingValue setting={setting} />
              </Field>
            </React.Fragment>
          ))}
        </FieldGroup>
      </CardContent>
    </Card>
  )
}

function Close() {
  return (
    <Card>
      <CardContent>
        <Field orientation="horizontal" className="has-[>[data-slot=field-content]]:items-center">
          <FieldContent>
            <FieldTitle>Close the school</FieldTitle>
            <FieldDescription>Students keep their receipts. This cannot be undone.</FieldDescription>
          </FieldContent>
          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="destructive" />}>Close Maré</AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Close Maré?</AlertDialogTitle>
                <AlertDialogDescription>
                  10 bookings are cancelled and refunded, and nobody can book again. This cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep it open</AlertDialogCancel>
                <AlertDialogAction variant="destructive">Close Maré</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </Field>
      </CardContent>
    </Card>
  )
}

// aside puts a docked aside beside the page (an App Shell aside); the
// starter has none of its own.
function StarterSettingsBlock({ state = "page", aside }: { state?: StarterSettingsState; aside?: AppShellAside | null }) {
  const [section, setSection] = React.useState<SectionId>("basics")
  const nav: AppShellNavItem[] = sections
  const split = state === "sections"
  const shown = split ? parts.filter(({ id }) => id === section) : parts

  return (
    <AppShell
      id="starter-settings"
      look="list"
      aside={aside ?? undefined}
      contentAlign="top"
      brand={{ name: "Maré", logo: <AsteriskIcon /> }}
      nav={nav}
      settings={{
        label: "Settings",
        active: !split,
        items: split ? parts.map(({ id, label }) => ({ label, active: id === section, onSelect: () => setSection(id) })) : undefined,
      }}
      foot={[{ label: "António Ferreira", detail: "Head of Product" }]}
    >
      <FocusedColumn>
        {shown.map(({ id, label, settings }) => (id === "close" ? <Close key={id} /> : <Section key={id} label={label} settings={settings} />))}
      </FocusedColumn>
    </AppShell>
  )
}

export { StarterSettingsBlock }
