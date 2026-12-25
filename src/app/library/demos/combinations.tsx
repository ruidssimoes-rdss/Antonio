"use client"

import type { ComponentType } from "react"
import { AreaChart, CartesianGrid, XAxis } from "recharts"

import { Examples } from "@/app/system/example"
import { BellIcon, CircleHelpIcon, LogOutIcon, MoreHorizontalIcon, PencilIcon, PlusIcon, SearchIcon, SettingsIcon, TrashIcon, UserIcon } from "@/components/icons"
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartArea, ChartContainer, ChartMarker, ChartPoint } from "@/components/ui/chart"
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item"
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, navigationMenuTriggerStyle } from "@/components/ui/navigation-menu"
import { PageHeader, PageHeaderActions, PageHeaderContent, PageHeaderRow, PageHeaderTitle } from "@/components/ui/page-header"
import { SearchInput } from "@/components/ui/search-input"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Toolbar, ToolbarButton } from "@/components/ui/toolbar"

import { Row } from "./row"

// One working example for each combination (src/catalogue/combinations.ts):
// only pieces and their props, so what is shown is what is copied.

const links = ["Bookings", "Schools", "Payouts"]
const settings = [
  { name: "Booking emails", line: "When someone books or cancels.", on: true },
  { name: "Weather holds", line: "The evening before a lesson.", on: true },
  { name: "Weekly summary", line: "Every Monday at 08:00.", on: false },
]
const schools = [
  { name: "Ericeira", lessons: 6 },
  { name: "Carcavelos", lessons: 4 },
  { name: "Sagres", lessons: 1 },
]
const months = [
  { month: "Jul", before: 82 },
  { month: "Aug", before: 104 },
  { month: "Sep", before: 71 },
  { month: "Oct", before: 74, lessons: 74 },
  { month: "Nov", lessons: 131 },
  { month: "Dec", lessons: 152, expected: 152 },
  { month: "Jan", expected: 170 },
]

function TopBarDemo() {
  return (
    <Row label="Top bar">
      <div className="flex w-120 max-w-full items-center justify-between gap-4">
        <NavigationMenu aria-label="Maré">
          <NavigationMenuList>
            {links.map((link, index) => (
              <NavigationMenuItem key={link}>
                <NavigationMenuLink href="#" active={index === 0} className={navigationMenuTriggerStyle()}>
                  {link}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
        <div className="flex items-center gap-3">
          <Toolbar aria-label="Tools">
            <ToolbarButton size="icon" aria-label="Search">
              <SearchIcon />
            </ToolbarButton>
            <ToolbarButton size="icon" aria-label="Notifications">
              <BellIcon />
            </ToolbarButton>
            <ToolbarButton size="icon" aria-label="Help">
              <CircleHelpIcon />
            </ToolbarButton>
          </Toolbar>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="Account" />}>
              <Avatar size="sm">
                <AvatarFallback>AF</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuItem>Sign out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </Row>
  )
}

function ListControlsDemo() {
  return (
    <Row label="List controls">
      <div className="flex w-150 max-w-full flex-wrap items-center gap-3">
        <SearchInput aria-label="Search bookings" placeholder="Search bookings" className="w-56" />
        <SegmentedControl aria-label="Show" defaultValue="all">
          <SegmentedControlItem value="all">All</SegmentedControlItem>
          <SegmentedControlItem value="today">Today</SegmentedControlItem>
          <SegmentedControlItem value="pending">Pending</SegmentedControlItem>
        </SegmentedControl>
        <Button className="ml-auto">
          <PlusIcon data-icon="inline-start" />
          New booking
        </Button>
      </div>
    </Row>
  )
}

function PageTabsDemo() {
  return (
    <Row label="Page tabs">
      <div className="flex w-140 max-w-full flex-col gap-4">
        <PageHeader>
          <PageHeaderRow>
            <PageHeaderContent>
              <PageHeaderTitle level={2}>Ericeira</PageHeaderTitle>
            </PageHeaderContent>
            <PageHeaderActions primary={{ label: "New lesson" }} />
          </PageHeaderRow>
        </PageHeader>
        <Tabs defaultValue="lessons">
          <TabsList>
            <TabsTrigger value="lessons">
              Lessons
              <Badge variant="secondary">6</Badge>
            </TabsTrigger>
            <TabsTrigger value="instructors">Instructors</TabsTrigger>
            <TabsTrigger value="payouts">Payouts</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
    </Row>
  )
}

function AccountMenuDemo() {
  return (
    <Row label="Account menu">
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost" />}>
          <Avatar size="sm">
            <AvatarFallback>AF</AvatarFallback>
          </Avatar>
          António Ferreira
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-48">
          <DropdownMenuItem>
            <UserIcon />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem>
            <SettingsIcon />
            Settings
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <LogOutIcon />
            Sign out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </Row>
  )
}

function SettingRowDemo() {
  return (
    <Row label="Setting row">
      <ItemGroup variant="outline" className="w-100 max-w-full">
        {settings.map(({ name, line, on }) => (
          <Item key={name} size="sm">
            <ItemContent>
              <ItemTitle>{name}</ItemTitle>
              <ItemDescription>{line}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Switch aria-label={name} defaultChecked={on} />
            </ItemActions>
          </Item>
        ))}
      </ItemGroup>
    </Row>
  )
}

function FormWindowDemo() {
  return (
    <Row label="Form in a window">
      <Dialog>
        <DialogTrigger render={<Button />}>New instructor</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New instructor</DialogTitle>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="combination-name">Name</FieldLabel>
              <Input id="combination-name" />
            </Field>
            <Field>
              <FieldLabel htmlFor="combination-school">School</FieldLabel>
              <Select defaultValue="Ericeira">
                <SelectTrigger id="combination-school" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {schools.map(({ name }) => (
                    <SelectItem key={name} value={name}>
                      {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="secondary" />}>Cancel</DialogClose>
            <DialogClose render={<Button />}>Add instructor</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Row>
  )
}

function RowActionsDemo() {
  return (
    <Row label="Row actions">
      <div className="w-100 max-w-full">
        <Table bordered>
          <TableHeader>
            <TableRow>
              <TableHead>School</TableHead>
              <TableHead className="text-right">Lessons</TableHead>
              <TableHead className="w-10" aria-label="Actions" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {schools.map(({ name, lessons }) => (
              <TableRow key={name}>
                <TableCell>{name}</TableCell>
                <TableCell className="text-right tabular-nums">{lessons}</TableCell>
                <TableCell>
                  <AlertDialog>
                    <DropdownMenu>
                      <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label={`Actions for ${name}`} />}>
                        <MoreHorizontalIcon />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <PencilIcon />
                          Edit
                        </DropdownMenuItem>
                        <AlertDialogTrigger nativeButton={false} render={<DropdownMenuItem variant="destructive" />}>
                          <TrashIcon />
                          Delete
                        </AlertDialogTrigger>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    <AlertDialogContent size="sm">
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete {name}?</AlertDialogTitle>
                        <AlertDialogDescription>Its lessons go with it. This cannot be undone.</AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Row>
  )
}

function ChartCardDemo() {
  return (
    <Row label="Chart card">
      <Card className="w-100 max-w-full">
        <CardHeader>
          <CardTitle>152 lessons in December</CardTitle>
          <CardDescription>Twice October, when Ericeira opened.</CardDescription>
          <CardAction>
            <SegmentedControl aria-label="Period" defaultValue="months">
              <SegmentedControlItem value="weeks">Weeks</SegmentedControlItem>
              <SegmentedControlItem value="months">Months</SegmentedControlItem>
            </SegmentedControl>
          </CardAction>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{ before: { label: "Before" }, lessons: { label: "Lessons", color: "var(--foreground)" }, expected: { label: "Expected", color: "var(--foreground)" } }}
            className="h-40 w-full"
            aria-label="Lessons a month: 74 in October when Ericeira opened, 152 in December, 170 expected in January."
          >
            <AreaChart data={months} margin={{ top: 8, left: 16, right: 16 }}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <ChartArea dataKey="before" look="quiet" />
              <ChartArea dataKey="lessons" look="line" />
              <ChartArea dataKey="expected" look="forecast" />
              <ChartMarker x="Oct" side="start" label="Ericeira opens" />
              <ChartPoint x="Dec" y={152} label="152" />
            </AreaChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </Row>
  )
}

// The window as it stands open, for a tile and for Search: the example shows
// only its button until it is pressed.
function FormWindowPicture() {
  return (
    <Dialog>
      <div className="grid w-80 gap-4 rounded-xl bg-popover p-4 text-sm text-popover-foreground shadow-paper">
        <DialogHeader>
          <DialogTitle>New instructor</DialogTitle>
        </DialogHeader>
        <FieldGroup>
          <Field>
            <FieldLabel>Name</FieldLabel>
            <Input aria-label="Name" />
          </Field>
          <Field>
            <FieldLabel>School</FieldLabel>
            <Select defaultValue="Ericeira">
              <SelectTrigger aria-label="School" className="w-full">
                <SelectValue />
              </SelectTrigger>
            </Select>
          </Field>
        </FieldGroup>
        <DialogFooter>
          <Button variant="secondary">Cancel</Button>
          <Button>Add instructor</Button>
        </DialogFooter>
      </div>
    </Dialog>
  )
}

const combinationDemos: Record<string, ComponentType> = {
  "top-bar": TopBarDemo,
  "list-controls": ListControlsDemo,
  "page-tabs": PageTabsDemo,
  "account-menu": AccountMenuDemo,
  "setting-row": SettingRowDemo,
  "form-window": FormWindowDemo,
  "row-actions": RowActionsDemo,
  "chart-card": ChartCardDemo,
}

const bare = { list: [], only: 0, bare: true, fallback: "", title: "" }
const combinationPictures: Record<string, ComponentType> = {
  ...Object.fromEntries(
    Object.entries(combinationDemos).map(([slug, Demo]) => [
      slug,
      function Drawn() {
        return (
          <Examples.Provider value={bare}>
            <Demo />
          </Examples.Provider>
        )
      },
    ])
  ),
  "form-window": FormWindowPicture,
}

function CombinationDemo({ slug }: { slug: string }) {
  const Demo = combinationDemos[slug]
  return Demo ? <Demo /> : null
}

export { CombinationDemo, combinationPictures }
