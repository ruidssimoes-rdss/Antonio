"use client"

import * as React from "react"

import {
  BarChartIcon,
  CalendarCheckIcon,
  CalendarIcon,
  CircleUserIcon,
  HomeIcon,
  MessagesIcon,
  SchoolIcon,
  SettingsIcon,
  StarIcon,
  SurfboardIcon,
  UsersIcon,
  WalletIcon,
  type IconComponent,
} from "@/components/icons"
import { type AppShellNavItem } from "@/components/ui/app-shell"
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// What the Patterns page's worked screens share: Maré's app nav, a section
// on a thin rule, the money format and the dates. The screens are built
// only from pieces and their props, the way an app would build them.

const stripNav = ["Overview", "Bookings", "Calendar", "Schools", "Instructors", "Students", "Lessons", "Payouts", "Reviews", "Messages", "Reports"]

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

function nav(active: string, counts: Record<string, string> = {}): AppShellNavItem[] {
  return stripNav.map((label) => ({ label, icon: stripIcons[label], count: counts[label], active: label === active }))
}

const settings = { label: "Settings", icon: SettingsIcon }

function Section({ title, end, children }: { title: string; end?: React.ReactNode; children: React.ReactNode }) {
  return (
    <Card look="section">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {end && <CardAction>{end}</CardAction>}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  )
}

const euros = new Intl.NumberFormat("en-GB", { style: "currency", currency: "EUR" })

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

// "Mon 30 Nov, 09:00" from "2026-11-30T09:00", read from the text so the
// time zone never shifts it.
function formatDate(value: string) {
  const [day, time] = value.split("T")
  const [year, month, date] = day.split("-").map(Number)
  const weekday = weekdays[new Date(Date.UTC(year, month - 1, date)).getUTCDay()]
  return time ? `${weekday} ${date} ${months[month - 1]}, ${time}` : `${weekday} ${date} ${months[month - 1]}`
}

export { euros, formatDate, nav, Section, settings }
