"use client"

import * as React from "react"

import {
  BellIcon,
  CalendarIcon,
  CreditCardIcon,
  HomeIcon,
  LogOutIcon,
  SchoolIcon,
  SettingsIcon,
  TriangleAlertIcon,
  UserIcon,
  UsersIcon,
  WalletIcon,
  WavesIcon,
} from "@/components/icons"
import { ActionBar } from "@/components/ui/action-bar"
import { AppShell, type AppShellNavItem } from "@/components/ui/app-shell"
import { Button } from "@/components/ui/button"
import { DescriptionDetails, DescriptionItem, DescriptionList, DescriptionTerm } from "@/components/ui/description-list"
import { DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/field"
import { HoldToConfirm } from "@/components/ui/hold-to-confirm"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import { NavItem, NavList } from "@/components/ui/nav-item"
import {
  PageHeader,
  PageHeaderContent,
  PageHeaderDescription,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/ui/page-header"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"

// Settings: the school's settings inside the App Shell. A section nav (Nav
// items) beside the section: Profile and Lessons as fields, Notifications
// as Switch rows, Billing as a Description List, Danger zone with Hold to
// Confirm. Any change brings up the save bar (Action Bar) at the foot of the
// page, with Save and Discard; Esc in the bar discards.

type SectionId = "profile" | "notifications" | "lessons" | "billing" | "danger"

const settingsSections: { id: SectionId; label: string; icon: typeof UserIcon; line: string }[] = [
  { id: "profile", label: "Profile", icon: UserIcon, line: "How the school shows in the Maré app." },
  { id: "notifications", label: "Notifications", icon: BellIcon, line: "What reaches the school's inbox." },
  { id: "lessons", label: "Lessons", icon: CalendarIcon, line: "Defaults for every new lesson slot." },
  { id: "billing", label: "Billing", icon: CreditCardIcon, line: "The plan, the card and the next invoice." },
  { id: "danger", label: "Danger zone", icon: TriangleAlertIcon, line: "Changes that cannot be undone." },
]

type Values = {
  name: string
  email: string
  newBooking: boolean
  weatherHold: boolean
  weekly: boolean
  length: string
  cancel: string
}

const saved: Values = {
  name: "Maré Ericeira",
  email: "ericeira@mare.pt",
  newBooking: true,
  weatherHold: true,
  weekly: false,
  length: "90",
  cancel: "24",
}

const lengths = [
  { value: "60", label: "60 minutes" },
  { value: "90", label: "90 minutes" },
  { value: "120", label: "2 hours" },
]

const windows = [
  { value: "12", label: "12 hours before" },
  { value: "24", label: "24 hours before" },
  { value: "48", label: "48 hours before" },
]

const notifications: { key: "newBooking" | "weatherHold" | "weekly"; label: string; line: string }[] = [
  { key: "newBooking", label: "New bookings", line: "An email for every lesson booked." },
  { key: "weatherHold", label: "Weather holds", line: "When a lesson moves for the swell or the wind." },
  { key: "weekly", label: "Weekly summary", line: "Bookings and payouts, every Monday at 08:00." },
]

const sections = [
  { label: "Overview", icon: HomeIcon },
  { label: "Bookings", icon: CalendarIcon, count: "104" },
  { label: "Schools", icon: SchoolIcon },
  { label: "Instructors", icon: UsersIcon },
  { label: "Payouts", icon: WalletIcon },
  { label: "Settings", icon: SettingsIcon },
]

const account = {
  name: "António Ferreira",
  detail: "Head of Product",
  initials: "AF",
  menu: (
    <>
      <DropdownMenuGroup>
        <DropdownMenuItem>
          <UserIcon />
          Profile
        </DropdownMenuItem>
        <DropdownMenuItem>
          <SettingsIcon />
          Settings
        </DropdownMenuItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuItem>
        <LogOutIcon />
        Sign out
      </DropdownMenuItem>
    </>
  ),
}

function changesBetween(a: Values, b: Values) {
  return (Object.keys(a) as (keyof Values)[]).filter((key) => a[key] !== b[key]).length
}

function SettingsBlock() {
  const [section, setSection] = React.useState<SectionId>("profile")
  const [base, setBase] = React.useState(saved)
  const [values, setValues] = React.useState(saved)
  const changes = changesBetween(base, values)
  const current = settingsSections.find((each) => each.id === section) ?? settingsSections[0]
  const nav: AppShellNavItem[] = sections.map((each) => ({ ...each, active: each.label === "Settings" }))

  function set<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((old) => ({ ...old, [key]: value }))
  }

  return (
    <AppShell
      id="mare-settings"
      brand={{ name: "Maré", detail: "Admin", logo: <WavesIcon /> }}
      nav={nav}
      account={account}
      title="Settings"
      header={
        <PageHeader>
          <PageHeaderRow>
            <PageHeaderContent>
              <PageHeaderTitle>Settings</PageHeaderTitle>
              <PageHeaderDescription>Maré Ericeira, one of seven schools.</PageHeaderDescription>
            </PageHeaderContent>
          </PageHeaderRow>
        </PageHeader>
      }
    >
      <div className="flex flex-1 flex-col gap-8 md:flex-row">
        <NavList aria-label="Settings sections" className="md:w-48 md:shrink-0">
          {settingsSections.map(({ id, label, icon: Icon }) => (
            <NavItem key={id} render={<button type="button" />} active={id === section} onClick={() => setSection(id)}>
              <Icon />
              {label}
            </NavItem>
          ))}
        </NavList>

        <section aria-labelledby="settings-section" className="flex max-w-xl min-w-0 flex-1 flex-col gap-6 pb-16">
          <PageHeader size="section">
            <PageHeaderContent>
              <PageHeaderTitle id="settings-section">{current.label}</PageHeaderTitle>
              <PageHeaderDescription>{current.line}</PageHeaderDescription>
            </PageHeaderContent>
          </PageHeader>

          {section === "profile" && (
            <FieldGroup>
              <Field>
                <InputGroup>
                  <InputGroupInput id="settings-name" value={values.name} onChange={(event) => set("name", event.target.value)} />
                  <InputGroupAddon align="block-start">
                    <Label htmlFor="settings-name">School name</Label>
                  </InputGroupAddon>
                </InputGroup>
              </Field>
              <Field>
                <InputGroup>
                  <InputGroupInput
                    id="settings-email"
                    type="email"
                    value={values.email}
                    onChange={(event) => set("email", event.target.value)}
                  />
                  <InputGroupAddon align="block-start">
                    <Label htmlFor="settings-email">Contact email</Label>
                  </InputGroupAddon>
                </InputGroup>
                <FieldDescription>Students write here about a lesson.</FieldDescription>
              </Field>
            </FieldGroup>
          )}

          {section === "notifications" && (
            <FieldGroup>
              {notifications.map(({ key, label, line }, index) => (
                <React.Fragment key={key}>
                  {index > 0 && <FieldSeparator />}
                  <Field orientation="horizontal">
                    <FieldContent>
                      <FieldLabel htmlFor={`settings-${key}`}>{label}</FieldLabel>
                      <FieldDescription>{line}</FieldDescription>
                    </FieldContent>
                    <Switch id={`settings-${key}`} checked={values[key]} onCheckedChange={(checked) => set(key, checked)} />
                  </Field>
                </React.Fragment>
              ))}
            </FieldGroup>
          )}

          {section === "lessons" && (
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="settings-length">Lesson length</FieldLabel>
                <Select items={lengths} value={values.length} onValueChange={(value) => value && set("length", value)}>
                  <SelectTrigger id="settings-length" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {lengths.map((each) => (
                      <SelectItem key={each.value} value={each.value}>
                        {each.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field>
                <FieldLabel htmlFor="settings-cancel">Free cancellation</FieldLabel>
                <Select items={windows} value={values.cancel} onValueChange={(value) => value && set("cancel", value)}>
                  <SelectTrigger id="settings-cancel" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {windows.map((each) => (
                      <SelectItem key={each.value} value={each.value}>
                        {each.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FieldDescription>Later than this, the lesson is paid in full.</FieldDescription>
              </Field>
            </FieldGroup>
          )}

          {section === "billing" && (
            <div className="flex flex-col gap-6">
              <DescriptionList layout="columns">
                <DescriptionItem>
                  <DescriptionTerm>Plan</DescriptionTerm>
                  <DescriptionDetails>School, up to 12 instructors</DescriptionDetails>
                </DescriptionItem>
                <DescriptionItem>
                  <DescriptionTerm>Card</DescriptionTerm>
                  <DescriptionDetails className="tabular-nums">Ending 4821, expires 08/28</DescriptionDetails>
                </DescriptionItem>
                <DescriptionItem>
                  <DescriptionTerm>Next invoice</DescriptionTerm>
                  <DescriptionDetails className="tabular-nums">€49.00 on Tue 1 Dec</DescriptionDetails>
                </DescriptionItem>
              </DescriptionList>
              <div className="flex gap-2">
                <Button variant="outline">Change card</Button>
                <Button variant="ghost">See invoices</Button>
              </div>
            </div>
          )}

          {section === "danger" && (
            <Field>
              <FieldContent>
                <FieldLabel>Delete Maré Ericeira</FieldLabel>
                <FieldDescription>
                  Removes the school, its 41 upcoming lessons and their bookings. Students are refunded in full.
                </FieldDescription>
              </FieldContent>
              <HoldToConfirm
                tone="danger"
                aria-label="Hold to delete the school"
                doneLabel="School deleted"
                className="self-start"
              >
                Hold to delete school
              </HoldToConfirm>
            </Field>
          )}
        </section>
      </div>

      {/* Sticks to the foot of the page while it scrolls. */}
      <div className="sticky bottom-0 h-0">
        <ActionBar
          count={changes}
          noun={changes === 1 ? "unsaved change" : "unsaved changes"}
          aria-label="Unsaved changes"
          onClear={() => setValues(base)}
        >
          <Button variant="ghost" onClick={() => setValues(base)}>
            Discard
          </Button>
          <Button onClick={() => setBase(values)}>Save</Button>
        </ActionBar>
      </div>
    </AppShell>
  )
}

export { SettingsBlock }
