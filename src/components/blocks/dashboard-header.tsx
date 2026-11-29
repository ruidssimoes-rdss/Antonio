"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import {
  CalendarIcon,
  HomeIcon,
  LogOutIcon,
  SchoolIcon,
  SettingsIcon,
  UserIcon,
  UsersIcon,
  WalletIcon,
  WavesIcon,
} from "@/components/icons"
import { AppShell, type AppShellNavItem } from "@/components/ui/app-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import {
  PageHeader,
  PageHeaderContent,
  PageHeaderDescription,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/ui/page-header"
import { RollingCounter } from "@/components/ui/rolling-counter"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { StatCard } from "@/components/ui/stat-card"

// Dashboard header: the Maré overview inside the App Shell. The Page Header
// carries the range (Today, Week, Month); four Stat Cards follow (bookings,
// revenue on a Rolling Counter, cancellations, average group size) and a
// Chart of bookings across the range. Changing the range rolls the revenue.

type Range = "today" | "week" | "month"

type Numbers = {
  bookings: { value: string; change: string; direction: "up" | "down" }
  revenue: number
  revenueChange: { value: string; direction: "up" | "down" }
  cancellations: { value: string; change: string; direction: "up" | "down" }
  group: { value: string; change: string; direction: "up" | "down" }
  caption: string
  chart: { label: string; bookings: number }[]
}

const ranges: Record<Range, Numbers> = {
  today: {
    bookings: { value: "18", change: "4", direction: "up" },
    revenue: 1020,
    revenueChange: { value: "6%", direction: "up" },
    cancellations: { value: "1", change: "2", direction: "down" },
    group: { value: "4.2", change: "0.3", direction: "up" },
    caption: "since yesterday",
    chart: [
      { label: "08:00", bookings: 3 },
      { label: "09:00", bookings: 5 },
      { label: "10:30", bookings: 4 },
      { label: "12:00", bookings: 2 },
      { label: "14:00", bookings: 3 },
      { label: "16:00", bookings: 1 },
    ],
  },
  week: {
    bookings: { value: "104", change: "35", direction: "up" },
    revenue: 6240,
    revenueChange: { value: "12%", direction: "up" },
    cancellations: { value: "7", change: "3", direction: "down" },
    group: { value: "4.6", change: "0.2", direction: "down" },
    caption: "since last week",
    chart: [
      { label: "Mon", bookings: 12 },
      { label: "Tue", bookings: 9 },
      { label: "Wed", bookings: 14 },
      { label: "Thu", bookings: 11 },
      { label: "Fri", bookings: 16 },
      { label: "Sat", bookings: 24 },
      { label: "Sun", bookings: 18 },
    ],
  },
  month: {
    bookings: { value: "412", change: "58", direction: "down" },
    revenue: 24180,
    revenueChange: { value: "9%", direction: "down" },
    cancellations: { value: "31", change: "6", direction: "up" },
    group: { value: "4.4", change: "0.1", direction: "up" },
    caption: "since October",
    chart: [
      { label: "2 Nov", bookings: 96 },
      { label: "9 Nov", bookings: 110 },
      { label: "16 Nov", bookings: 87 },
      { label: "23 Nov", bookings: 119 },
    ],
  },
}

const rangeNames: Record<Range, string> = { today: "Today", week: "This week", month: "This month" }

const chartConfig = {
  bookings: { label: "Bookings", color: "var(--chart-3)" },
} satisfies ChartConfig

const euros = { style: "currency", currency: "EUR", maximumFractionDigits: 0 } satisfies Intl.NumberFormatOptions

const sections = [
  { label: "Overview", icon: HomeIcon },
  { label: "Bookings", icon: CalendarIcon, count: "104" },
  { label: "Schools", icon: SchoolIcon },
  { label: "Instructors", icon: UsersIcon },
  { label: "Payouts", icon: WalletIcon },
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

function DashboardHeaderBlock() {
  const [range, setRange] = React.useState<Range>("week")
  const numbers = ranges[range]
  const nav: AppShellNavItem[] = sections.map((section) => ({ ...section, active: section.label === "Overview" }))

  return (
    <AppShell
      id="mare-overview"
      brand={{ name: "Maré", detail: "Admin", logo: <WavesIcon /> }}
      nav={nav}
      account={account}
      title="Overview"
      header={
        <PageHeader>
          <PageHeaderRow className="flex-wrap">
            <PageHeaderContent>
              <PageHeaderTitle>Overview</PageHeaderTitle>
              <PageHeaderDescription>Seven schools, from Ericeira to Sagres.</PageHeaderDescription>
            </PageHeaderContent>
            <SegmentedControl
              aria-label="Range"
              value={range}
              onValueChange={(value) => {
                if (value === "today" || value === "week" || value === "month") setRange(value)
              }}
            >
              <SegmentedControlItem value="today">Today</SegmentedControlItem>
              <SegmentedControlItem value="week">Week</SegmentedControlItem>
              <SegmentedControlItem value="month">Month</SegmentedControlItem>
            </SegmentedControl>
          </PageHeaderRow>
        </PageHeader>
      }
    >
      <div className="flex flex-col gap-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            className="w-full"
            label="Bookings"
            value={numbers.bookings.value}
            change={{ value: numbers.bookings.change, direction: numbers.bookings.direction }}
            caption={numbers.caption}
          />
          <StatCard
            className="w-full"
            label="Revenue"
            value={<RollingCounter value={numbers.revenue} format={euros} />}
            change={numbers.revenueChange}
            caption={numbers.caption}
          />
          <StatCard
            className="w-full"
            label="Cancellations"
            value={numbers.cancellations.value}
            change={{ value: numbers.cancellations.change, direction: numbers.cancellations.direction, good: "down" }}
            caption={numbers.caption}
          />
          <StatCard
            className="w-full"
            label="Average group"
            value={numbers.group.value}
            change={{ value: numbers.group.change, direction: numbers.group.direction }}
            caption="students a lesson"
          />
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Bookings</CardTitle>
            <CardDescription>{rangeNames[range]}, every school</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="aspect-auto h-64 w-full">
              <BarChart accessibilityLayer data={numbers.chart}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="label" tickLine={false} tickMargin={10} axisLine={false} />
                <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                <Bar dataKey="bookings" fill="var(--color-bookings)" radius={4} isAnimationActive={false} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  )
}

export { DashboardHeaderBlock }
