import { Face } from "@/components/faces"
import {
  AsteriskIcon,
  BarChartIcon,
  CalendarCheckIcon,
  CalendarIcon,
  FileTextIcon,
  HomeIcon,
  LifeRingIcon,
  MessagesIcon,
  ReceiptIcon,
  SchoolIcon,
  ServiceBellIcon,
  SettingsIcon,
  UsersIcon,
  WalletIcon,
  type IconComponent,
} from "@/components/icons"
import type { AppShellNavItem } from "@/components/ui/app-shell"
import { Avatar } from "@/components/ui/avatar"

// The school every example screen belongs to: one window frame, one menu and
// one person signed in, so the screens read as one app. A screen spreads
// school("Bookings") on its App Shell and brings only its own page. An app
// replaces this file with its own menu.

const pages: { label: string; icon: IconComponent; group: string; count?: string }[] = [
  { label: "Overview", icon: HomeIcon, group: "Day" },
  { label: "Bookings", icon: CalendarCheckIcon, group: "Day", count: "10" },
  { label: "Calendar", icon: CalendarIcon, group: "Day" },
  { label: "Messages", icon: MessagesIcon, group: "Day", count: "3" },
  { label: "Assistant", icon: ServiceBellIcon, group: "Day" },
  { label: "Students", icon: UsersIcon, group: "People" },
  { label: "Instructors", icon: LifeRingIcon, group: "People" },
  { label: "Schools", icon: SchoolIcon, group: "People" },
  { label: "Invoices", icon: ReceiptIcon, group: "Money" },
  { label: "Payouts", icon: WalletIcon, group: "Money" },
  { label: "Bills", icon: FileTextIcon, group: "Money" },
  { label: "Reports", icon: BarChartIcon, group: "Money" },
]

// A person's face in an Avatar.
function Person({ name, size }: { name: string; size?: "sm" | "lg" }) {
  return (
    <Avatar size={size}>
      <Face name={name} />
    </Avatar>
  )
}

// A person in a table's cell or a line of text: their face, then their name.
function PersonName({ name }: { name: string }) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <Person name={name} size="sm" />
      <span className="truncate">{name}</span>
    </span>
  )
}

// active is the page someone is on. counts changes what waits on a page, and
// 0 takes the number away. items are the pages inside Settings.
function school(active: string, { counts = {}, items }: { counts?: Record<string, number>; items?: AppShellNavItem[] } = {}) {
  return {
    look: "list" as const,
    brand: { name: "Maré", logo: <AsteriskIcon /> },
    list: { icons: true },
    nav: pages.map(({ count, ...page }): AppShellNavItem => {
      const own = counts[page.label]
      return { ...page, count: own === undefined ? count : own ? String(own) : undefined, active: page.label === active }
    }),
    settings: { label: "Settings", icon: SettingsIcon, active: active === "Settings" && !items, items },
    foot: [{ label: "António Ferreira", detail: "Head of Product", face: <Person name="António Ferreira" /> }],
  }
}

export { Person, PersonName, pages as schoolPages, school }
