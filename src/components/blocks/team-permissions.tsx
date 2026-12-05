"use client"

import * as React from "react"

import {
  AsteriskIcon,
  BarChartIcon,
  CalendarCheckIcon,
  CalendarIcon,
  CheckIcon,
  CircleUserIcon,
  HomeIcon,
  MessagesIcon,
  MinusIcon,
  SchoolIcon,
  SettingsIcon,
  StarIcon,
  SurfboardIcon,
  UsersIcon,
  WalletIcon,
  type IconComponent,
} from "@/components/icons"
import { AppShell, type AppShellNavItem } from "@/components/ui/app-shell"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbList, BreadcrumbSection, BreadcrumbSwitcher } from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ConfirmPopover, ConfirmPopoverContent, ConfirmPopoverTrigger } from "@/components/ui/confirm-popover"
import { DataTable, createDataTableColumns } from "@/components/ui/data-table"
import { DescriptionDetails, DescriptionItem, DescriptionList, DescriptionTerm } from "@/components/ui/description-list"
import { DropdownMenuRadioGroup, DropdownMenuRadioItem } from "@/components/ui/dropdown-menu"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item"
import { PageHeader, PageHeaderActions } from "@/components/ui/page-header"
import { SearchInput } from "@/components/ui/search-input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

// Team and permissions: who can do what at Maré, in the App Shell (Strip).
// One job: give the right people the right access. The top row: "Team /
// Members" (the switcher picks Members or Roles), Search (by name or
// email) and Invite people, which takes focus to the invite row. One band
// before the content: the invite row, an email, a role Select and Invite,
// which adds the invite to Pending. Then the members in the framed Data
// Table, two step sign in as its one colour column (only Off takes colour); a row opens the member
// in the right panel, where the role changes (never a Select on every row)
// and Remove from team sits last behind a Confirm Popover. Pending invites
// under a thin rule, each with Resend and Revoke. Roles: what each role
// can do, as a plain Table of ticks.

type Role = "Owner" | "Admin" | "Instructor" | "Front desk"
type View = "members" | "roles"

const roles: { value: Role; label: string; line: string }[] = [
  { value: "Owner", label: "Owner", line: "Everything, billing included. One per account." },
  { value: "Admin", label: "Admin", line: "Everything but billing and deleting the account." },
  { value: "Instructor", label: "Instructor", line: "Their own lessons, students and notes." },
  { value: "Front desk", label: "Front desk", line: "Bookings and students at their schools." },
]

const roleItems = roles.map(({ value, label }) => ({ value, label }))

type Member = {
  id: string
  name: string
  email: string
  role: Role
  schools: string
  // Lisbon time, yyyy-mm-ddThh:mm.
  active: string
  twoStep: boolean
}

const members: Member[] = [
  { id: "m1", name: "António Ferreira", email: "antonio@mare.pt", role: "Owner", schools: "All schools", active: "2026-11-30T11:42", twoStep: true },
  { id: "m2", name: "Joana Barros", email: "joana@mare.pt", role: "Admin", schools: "All schools", active: "2026-11-30T10:05", twoStep: true },
  { id: "m3", name: "Miguel Costa", email: "miguel.costa@mare.pt", role: "Instructor", schools: "Ericeira", active: "2026-11-30T09:12", twoStep: true },
  { id: "m4", name: "Ana Vieira", email: "ana.vieira@mare.pt", role: "Instructor", schools: "Costa da Caparica", active: "2026-11-29T17:30", twoStep: false },
  { id: "m5", name: "Pedro Matos", email: "pedro.matos@mare.pt", role: "Instructor", schools: "Peniche", active: "2026-11-29T16:48", twoStep: true },
  { id: "m6", name: "Rita Fonseca", email: "rita@mare.pt", role: "Front desk", schools: "Ericeira, Peniche", active: "2026-11-29T13:20", twoStep: true },
  { id: "m7", name: "João Freitas", email: "joao.freitas@mare.pt", role: "Instructor", schools: "Carcavelos", active: "2026-11-28T18:02", twoStep: false },
  { id: "m8", name: "Luísa Brito", email: "luisa.brito@mare.pt", role: "Instructor", schools: "Sagres", active: "2026-11-28T08:55", twoStep: true },
  { id: "m9", name: "Vasco Reis", email: "vasco.reis@mare.pt", role: "Instructor", schools: "Nazaré", active: "2026-11-27T15:10", twoStep: true },
  { id: "m10", name: "Beatriz Carvalho", email: "beatriz@mare.pt", role: "Front desk", schools: "Sagres, Nazaré", active: "2026-11-26T12:37", twoStep: false },
]

type Invite = { email: string; role: Role; sent: string }

const firstInvites: Invite[] = [
  { email: "tiago.mendes@mare.pt", role: "Instructor", sent: "sent Mon 30 Nov" },
  { email: "frontdesk.caparica@mare.pt", role: "Front desk", sent: "sent Fri 27 Nov" },
]

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

// "Mon 30 Nov, 11:42", read from the text so the time zone never shifts it.
function formatDate(value: string) {
  const [day, time] = value.split("T")
  const [year, month, date] = day.split("-").map(Number)
  const weekday = weekdays[new Date(Date.UTC(year, month - 1, date)).getUTCDay()]
  return `${weekday} ${date} ${months[month - 1]}, ${time}`
}

const helper = createDataTableColumns<Member>()

const columns = helper.columns([
  helper.accessor("name", { header: "Member", meta: { kind: "person", emphasis: "strong" } }),
  helper.accessor("role", { header: "Role", meta: { kind: "text" } }),
  helper.accessor("twoStep", {
    header: "Two step sign in",
    meta: { kind: "status" },
    cell: ({ getValue }) =>
      getValue() ? (
        "On"
      ) : (
        <Badge look="status" tone="warning">
          Off
        </Badge>
      ),
  }),
  helper.accessor("schools", { header: "Schools", meta: { kind: "text", emphasis: "muted" } }),
  helper.accessor("active", {
    header: "Last active",
    meta: { kind: "date", numeric: true },
    cell: ({ getValue }) => formatDate(getValue()),
  }),
])

// What each role can do, for the Roles view.
const permissions: { label: string; roles: Role[] }[] = [
  { label: "See and change bookings", roles: ["Owner", "Admin", "Front desk"] },
  { label: "Teach and mark lessons", roles: ["Owner", "Admin", "Instructor"] },
  { label: "Message students", roles: ["Owner", "Admin", "Instructor", "Front desk"] },
  { label: "See payouts", roles: ["Owner", "Admin"] },
  { label: "Invite and remove people", roles: ["Owner", "Admin"] },
  { label: "Billing and the plan", roles: ["Owner"] },
]

const views: { value: View; label: string }[] = [
  { value: "members", label: "Members" },
  { value: "roles", label: "Roles" },
]

const stripNav = ["Overview", "Bookings", "Calendar", "Schools", "Instructors", "Students", "Lessons", "Payouts", "Reviews", "Messages", "Reports"]

// Each row's icon, for the folded sidebar.
const stripIcons: Record<string, IconComponent> = {
  Overview: HomeIcon,
  Bookings: CalendarCheckIcon,
  Calendar: CalendarIcon,
  Schools: SchoolIcon,
  Instructors: UsersIcon,
  Students: CircleUserIcon,
  Lessons: SurfboardIcon,
  Payouts: WalletIcon,
  Reviews: StarIcon,
  Messages: MessagesIcon,
  Reports: BarChartIcon,
}

function RoleSelect({ id, value, onValueChange }: { id: string; value: Role; onValueChange: (role: Role) => void }) {
  return (
    <Select
      items={roleItems}
      value={value}
      onValueChange={(next) => {
        const role = roles.find((each) => each.value === next)
        if (role) onValueChange(role.value)
      }}
    >
      <SelectTrigger id={id} className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {roles.map((each) => (
          <SelectItem key={each.value} value={each.value}>
            {each.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function TeamPermissionsBlock() {
  const [view, setView] = React.useState<View>("members")
  const [team, setTeam] = React.useState(members)
  const [invites, setInvites] = React.useState(firstInvites)
  const [search, setSearch] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [inviteRole, setInviteRole] = React.useState<Role>("Instructor")
  const [openId, setOpenId] = React.useState<string | null>(null)
  const [panelRole, setPanelRole] = React.useState<Role>("Instructor")
  const emailField = React.useRef<HTMLInputElement>(null)
  const currentView = views.find((each) => each.value === view) ?? views[0]
  const open = team.find((member) => member.id === openId)
  const text = search.trim().toLowerCase()
  const shown = text ? team.filter((member) => `${member.name} ${member.email}`.toLowerCase().includes(text)) : team
  const nav: AppShellNavItem[] = stripNav.map((label) => ({ label, icon: stripIcons[label], count: label === "Bookings" ? "104" : undefined }))

  const invite = () => {
    const address = email.trim()
    if (!address.includes("@")) {
      emailField.current?.focus()
      return
    }
    setInvites((current) => [{ email: address, role: inviteRole, sent: "sent just now" }, ...current])
    setEmail("")
  }

  return (
    <AppShell
      id="mare-team"
      contentAlign="top"
      brand={{ name: "Maré", logo: <AsteriskIcon /> }}
      nav={nav}
      settings={{ label: "Settings", icon: SettingsIcon, active: true }}
      breadcrumb={
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbSection>Settings</BreadcrumbSection>
            <BreadcrumbSection>Team</BreadcrumbSection>
            <BreadcrumbSwitcher label={currentView.label} aria-label={`Team view: ${currentView.label}`}>
              <DropdownMenuRadioGroup
                value={view}
                onValueChange={(value) => {
                  const next = views.find((each) => each.value === value)
                  if (next) setView(next.value)
                }}
              >
                {views.map((each) => (
                  <DropdownMenuRadioItem key={each.value} value={each.value} closeOnClick>
                    {each.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </BreadcrumbSwitcher>
          </BreadcrumbList>
        </Breadcrumb>
      }
      header={
        <PageHeader look="toprow">
          <PageHeaderActions
            primary={{
              label: "Invite people",
              onClick: () => {
                setView("members")
                requestAnimationFrame(() => emailField.current?.focus())
              },
            }}
          />
        </PageHeader>
      }
      panel={
        open && {
          open: true,
          onOpenChange: (next) => !next && setOpenId(null),
          title: open.name,
          description: open.email,
          children: (
            <div className="flex flex-col gap-6">
              <DescriptionList>
                <DescriptionItem>
                  <DescriptionTerm>Schools</DescriptionTerm>
                  <DescriptionDetails>{open.schools}</DescriptionDetails>
                </DescriptionItem>
                <DescriptionItem>
                  <DescriptionTerm>Last active</DescriptionTerm>
                  <DescriptionDetails numeric>{formatDate(open.active)}</DescriptionDetails>
                </DescriptionItem>
                <DescriptionItem>
                  <DescriptionTerm>Two step sign in</DescriptionTerm>
                  <DescriptionDetails>{open.twoStep ? "On" : "Off, a reminder goes out each week"}</DescriptionDetails>
                </DescriptionItem>
              </DescriptionList>
              <Field>
                <FieldLabel htmlFor="team-member-role">Role</FieldLabel>
                <RoleSelect id="team-member-role" value={panelRole} onValueChange={setPanelRole} />
                <FieldDescription>{roles.find((each) => each.value === panelRole)?.line}</FieldDescription>
              </Field>
              <div className="flex flex-wrap gap-2">
                <Button
                  disabled={panelRole === open.role || open.role === "Owner"}
                  onClick={() => setTeam((current) => current.map((member) => (member.id === open.id ? { ...member, role: panelRole } : member)))}
                >
                  Save role
                </Button>
                {open.role !== "Owner" && (
                  <ConfirmPopover>
                    <ConfirmPopoverTrigger render={<Button variant="ghost" />}>Remove from team</ConfirmPopoverTrigger>
                    <ConfirmPopoverContent
                      align="start"
                      title={`Remove ${open.name}?`}
                      description="Their lessons stay booked and move to Unassigned."
                      confirmLabel="Remove"
                      onConfirm={() => {
                        setTeam((current) => current.filter((member) => member.id !== open.id))
                        setOpenId(null)
                      }}
                    />
                  </ConfirmPopover>
                )}
              </div>
            </div>
          ),
        }
      }
    >
      {view === "members" ? (
        <div className="flex min-w-0 flex-col gap-8">
          <form
            aria-label="Invite people"
            className="flex flex-col gap-2 md:flex-row md:items-center"
            onSubmit={(event) => {
              event.preventDefault()
              invite()
            }}
          >
            <Field className="md:flex-1">
              <InputGroup>
                <InputGroupInput
                  ref={emailField}
                  id="team-invite-email"
                  aria-label="Email to invite"
                  type="email"
                  placeholder="name@mare.pt"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </InputGroup>
            </Field>
            <Field className="md:w-48">
              <FieldLabel htmlFor="team-invite-role" className="sr-only">
                Role
              </FieldLabel>
              <RoleSelect id="team-invite-role" value={inviteRole} onValueChange={setInviteRole} />
            </Field>
            <Button type="submit">Invite</Button>
          </form>

          <DataTable
            id="mare-team-members"
            columns={columns}
            data={shown}
            getRowId={(member) => member.id}
            currentRowId={openId ?? undefined}
            onRowClick={(member) => {
              setOpenId(member.id)
              setPanelRole(member.role)
            }}
            toolbar="columns"
            controls={
              <SearchInput
                aria-label="Search members"
                placeholder="Search members"
                expandable
                value={search}
                onValueChange={setSearch}
                matches={search ? shown.length : undefined}
                total={search ? team.length : undefined}
              />
            }
            pagination={false}
            empty={
              <Empty>
                <EmptyHeader>
                  <EmptyTitle>No one matches that</EmptyTitle>
                  <EmptyDescription>Search by a name or an email address.</EmptyDescription>
                </EmptyHeader>
              </Empty>
            }
            phoneRow={(member) => ({
              title: member.name,
              description: `${member.role}, ${member.schools}`,
              end: member.twoStep ? undefined : (
                <Badge look="status" tone="warning">
                  Two step off
                </Badge>
              ),
            })}
          />

          <Card look="section">
            <CardHeader>
              <CardTitle>Pending invites</CardTitle>
              <CardDescription>Invites last 7 days; resend one to start again.</CardDescription>
              <CardAction>
                <Badge variant="secondary">{invites.length}</Badge>
              </CardAction>
            </CardHeader>
            <CardContent>
              {invites.length ? (
                <ItemGroup>
                  {invites.map((each) => (
                    <Item key={each.email} size="sm">
                      <ItemContent>
                        <ItemTitle>{each.email}</ItemTitle>
                        <ItemDescription>
                          {each.role}, {each.sent}
                        </ItemDescription>
                      </ItemContent>
                      <ItemActions>
                        <Button variant="ghost" size="sm">
                          Resend
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setInvites((current) => current.filter((invite) => invite.email !== each.email))}
                        >
                          Revoke
                        </Button>
                      </ItemActions>
                    </Item>
                  ))}
                </ItemGroup>
              ) : (
                <Empty>
                  <EmptyHeader>
                    <EmptyTitle>No invites out</EmptyTitle>
                    <EmptyDescription>New invites show here until they are accepted.</EmptyDescription>
                  </EmptyHeader>
                </Empty>
              )}
            </CardContent>
          </Card>
        </div>
      ) : (
        <Table bordered aria-label="What each role can do">
          <TableHeader>
            <TableRow>
              <TableHead>Permission</TableHead>
              {roles.map((role) => (
                <TableHead key={role.value}>{role.label}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {permissions.map((permission) => (
              <TableRow key={permission.label}>
                <TableCell emphasis="strong">{permission.label}</TableCell>
                {roles.map((role) => {
                  const can = permission.roles.includes(role.value)
                  const Mark = can ? CheckIcon : MinusIcon
                  return (
                    <TableCell key={role.value} emphasis={can ? undefined : "muted"}>
                      <Mark aria-hidden />
                      <span className="sr-only">{can ? "Yes" : "No"}</span>
                    </TableCell>
                  )
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </AppShell>
  )
}

export { TeamPermissionsBlock }
