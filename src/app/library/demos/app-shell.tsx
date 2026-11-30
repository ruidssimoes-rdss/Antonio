"use client"

import * as React from "react"

import {
  AsteriskIcon,
  CalendarIcon,
  HomeIcon,
  LogOutIcon,
  PlusIcon,
  SchoolIcon,
  SettingsIcon,
  UserIcon,
  UsersIcon,
  WalletIcon,
  WavesIcon,
} from "@/components/icons"
import { AppShell, type AppShellNavItem } from "@/components/ui/app-shell"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbList, BreadcrumbSection, BreadcrumbSwitcher } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { DescriptionDetails, DescriptionItem, DescriptionList, DescriptionTerm } from "@/components/ui/description-list"
import {
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Field, FieldGroup } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import { NavItem, NavList } from "@/components/ui/nav-item"
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderContent,
  PageHeaderDescription,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/ui/page-header"

import { Row } from "./row"

const sections = [
  { label: "Overview", icon: HomeIcon, line: "Today across the seven schools." },
  { label: "Bookings", icon: CalendarIcon, line: "Lessons booked for this week.", count: "104" },
  { label: "Schools", icon: SchoolIcon, line: "Seven schools from Ericeira to Sagres." },
  { label: "Instructors", icon: UsersIcon, line: "Twenty two instructors on the rota." },
  { label: "Payouts", icon: WalletIcon, line: "Paid to schools every Friday." },
]

const bookings = [
  { id: "MR-2041", student: "Marta Silva", school: "Ericeira", lesson: "Beginner", when: "Mon 30 Nov, 09:00", instructor: "Miguel Costa" },
  { id: "MR-2043", student: "Leonor Santos", school: "Costa da Caparica", lesson: "Private", when: "Tue 1 Dec, 08:30", instructor: "Ana Vieira" },
  { id: "MR-2054", student: "Tomás Amaro", school: "Ericeira", lesson: "Beginner", when: "Sun 6 Dec, 12:30", instructor: "Miguel Costa" },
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

// The top row's switcher: the page's views.
const views = [
  { value: "overview", label: "Overview" },
  { value: "upcoming", label: "Upcoming" },
  { value: "past", label: "Past" },
]

const stripNav = ["Overview", "Bookings", "Calendar", "Schools", "Instructors", "Students", "Lessons", "Payouts", "Reviews", "Messages", "Reports"]

// Strip, the default: the Maré admin in a 560 tall box (1440 by 900 at the
// stage's wide width). The nav switches the page, the top row's switcher its
// view, Search opens Command, a booking opens the right panel.
function StripDemo() {
  const [current, setCurrent] = React.useState("Bookings")
  const [view, setView] = React.useState("overview")
  const [picked, setPicked] = React.useState<string | null>(null)
  const booking = bookings.find((each) => each.id === picked)
  const row = (label: string): AppShellNavItem => ({
    label,
    count: label === "Bookings" ? "104" : undefined,
    active: label === current,
    onSelect: () => {
      setCurrent(label)
      setPicked(null)
    },
  })

  return (
    <Row label="Strip: sidebar on the page, one panel">
      <div className="h-140 w-224 max-w-full overflow-hidden rounded-lg border in-data-[stage-width=wide]:h-225 in-data-[stage-width=wide]:w-360">
        <AppShell
          id="mare-strip-demo"
          brand={{ name: "Maré", logo: <AsteriskIcon /> }}
          nav={stripNav.map(row)}
          settings={row("Settings")}
          header={
            <PageHeader look="toprow">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbSection>{current}</BreadcrumbSection>
                  <BreadcrumbSwitcher label={views.find((each) => each.value === view)?.label} aria-label={`${current} view`}>
                    <DropdownMenuRadioGroup value={view} onValueChange={(value) => setView(String(value))}>
                      {views.map((each) => (
                        <DropdownMenuRadioItem key={each.value} value={each.value} closeOnClick>
                          {each.label}
                        </DropdownMenuRadioItem>
                      ))}
                    </DropdownMenuRadioGroup>
                  </BreadcrumbSwitcher>
                </BreadcrumbList>
              </Breadcrumb>
              <PageHeaderActions primary={{ label: "New booking" }} />
            </PageHeader>
          }
          panel={
            booking && {
              open: true,
              onOpenChange: (open) => !open && setPicked(null),
              title: booking.student,
              description: booking.id,
              children: (
                <DescriptionList>
                  <DescriptionItem>
                    <DescriptionTerm>School</DescriptionTerm>
                    <DescriptionDetails>{booking.school}</DescriptionDetails>
                  </DescriptionItem>
                  <DescriptionItem>
                    <DescriptionTerm>When</DescriptionTerm>
                    <DescriptionDetails>{booking.when}</DescriptionDetails>
                  </DescriptionItem>
                </DescriptionList>
              ),
            }
          }
        >
          {current === "Bookings" ? (
            <NavList aria-label="Bookings this week">
              {bookings.map((each) => (
                <NavItem
                  key={each.id}
                  render={<button type="button" />}
                  active={each.id === picked}
                  onClick={() => setPicked(each.id)}
                  className="h-auto min-h-7 py-1.5 text-left"
                >
                  <span className="min-w-0">{each.student}</span>
                  <span className="ml-auto shrink-0 text-muted-foreground">{each.when}</span>
                </NavItem>
              ))}
            </NavList>
          ) : (
            <p className="text-sm text-muted-foreground">Pick Bookings to open one in the right panel.</p>
          )}
        </AppShell>
      </div>
    </Row>
  )
}

// Rail: the Maré admin in a 560 tall box: the nav switches the page, a
// booking opens the right panel, New slot opens the takeover.
function RailDemo() {
  const [current, setCurrent] = React.useState("Bookings")
  const [picked, setPicked] = React.useState<string | null>(null)
  const [adding, setAdding] = React.useState(false)
  const section = sections.find((each) => each.label === current) ?? sections[0]
  const booking = bookings.find((each) => each.id === picked)

  const nav: AppShellNavItem[] = sections.map(({ label, icon, count }) => ({
    label,
    icon,
    count,
    active: label === current,
    onSelect: () => {
      setCurrent(label)
      setPicked(null)
    },
  }))

  return (
    <Row label="Rail: icon sidebar that folds, right panel, takeover">
      <div className="h-140 w-224 max-w-full overflow-hidden rounded-lg border">
        <AppShell
          id="mare-admin-demo"
          look="rail"
          brand={{ name: "Maré", detail: "Admin", logo: <WavesIcon /> }}
          nav={nav}
          account={account}
          title={current}
          header={
            <PageHeader>
              <PageHeaderRow>
                <PageHeaderContent>
                  <PageHeaderTitle>{section.label}</PageHeaderTitle>
                  <PageHeaderDescription>{section.line}</PageHeaderDescription>
                </PageHeaderContent>
                <PageHeaderActions primary={{ label: "New slot", icon: PlusIcon, onClick: () => setAdding(true) }} />
              </PageHeaderRow>
            </PageHeader>
          }
          panel={
            booking && {
              open: Boolean(booking),
              onOpenChange: (open) => !open && setPicked(null),
              title: booking.student,
              description: booking.id,
              children: (
                <DescriptionList>
                  <DescriptionItem>
                    <DescriptionTerm>School</DescriptionTerm>
                    <DescriptionDetails>{booking.school}</DescriptionDetails>
                  </DescriptionItem>
                  <DescriptionItem>
                    <DescriptionTerm>Lesson</DescriptionTerm>
                    <DescriptionDetails>
                      <Badge variant="secondary">{booking.lesson}</Badge>
                    </DescriptionDetails>
                  </DescriptionItem>
                  <DescriptionItem>
                    <DescriptionTerm>When</DescriptionTerm>
                    <DescriptionDetails>{booking.when}</DescriptionDetails>
                  </DescriptionItem>
                  <DescriptionItem>
                    <DescriptionTerm>Instructor</DescriptionTerm>
                    <DescriptionDetails>{booking.instructor}</DescriptionDetails>
                  </DescriptionItem>
                </DescriptionList>
              ),
            }
          }
          takeover={{
            open: adding,
            onOpenChange: setAdding,
            title: "New lesson slot",
            actions: (
              <Button onClick={() => setAdding(false)}>Add slot</Button>
            ),
            children: (
              <FieldGroup>
                <Field>
                  <InputGroup>
                    <InputGroupInput id="slot-school" defaultValue="Ericeira" />
                    <InputGroupAddon align="block-start">
                      <Label htmlFor="slot-school">School</Label>
                    </InputGroupAddon>
                  </InputGroup>
                </Field>
                <Field>
                  <InputGroup>
                    <InputGroupInput id="slot-when" defaultValue="Sat 12 Dec, 09:00" />
                    <InputGroupAddon align="block-start">
                      <Label htmlFor="slot-when">When</Label>
                    </InputGroupAddon>
                  </InputGroup>
                </Field>
              </FieldGroup>
            ),
          }}
        >
          {current === "Bookings" ? (
            <NavList aria-label="Bookings this week">
              {bookings.map((each) => (
                <NavItem
                  key={each.id}
                  render={<button type="button" />}
                  active={each.id === picked}
                  onClick={() => setPicked(each.id)}
                  className="h-auto min-h-7 py-1.5 text-left"
                >
                  <CalendarIcon />
                  {/* On a phone the name wraps rather than cutting off; the day stays whole. */}
                  <span className="min-w-0">{each.student}</span>
                  <span className="ml-auto shrink-0 text-muted-foreground">{each.when}</span>
                </NavItem>
              ))}
            </NavList>
          ) : (
            <p className="text-sm text-muted-foreground">Pick Bookings to open one in the right panel.</p>
          )}
        </AppShell>
      </div>
    </Row>
  )
}

function AppShellDemo() {
  return (
    <div className="flex flex-col gap-8">
      <StripDemo />
      <RailDemo />
    </div>
  )
}

export { AppShellDemo }
