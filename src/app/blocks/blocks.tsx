import type { ComponentType } from "react"

import {
  ErrorStateIcon,
  KpiCardIcon,
  PasswordFieldIcon,
  SettingsIcon,
  TableIcon,
  type IconComponent,
} from "@/components/icons"
import { DashboardHeaderBlock } from "@/components/blocks/dashboard-header"
import { EmptyStatesBlock } from "@/components/blocks/empty-states"
import { SettingsBlock } from "@/components/blocks/settings"
import { SignInBlock } from "@/components/blocks/sign-in"
import { TableWithFiltersBlock } from "@/components/blocks/table-with-filters"

// A block's props when it has states the stage switches between.
type BlockProps = { state?: string; onStateChange?: (state: string) => void }

type Block = {
  slug: string
  name: string
  // When the block was added or last visibly changed (yyyy-mm-dd): the New
  // or Updated tag shows for 30 days after it.
  added?: string
  updated?: string
  icon: IconComponent
  description: string
  // Its one file, in src/components/blocks.
  file: string
  Block: ComponentType<BlockProps>
  // States the stage's toolbar switches between, first is the default.
  states?: { value: string; label: string }[]
  use: string[]
}

// In the order they were added.
const blocks: Block[] = [
  {
    slug: "sign-in",
    name: "Sign in",
    added: "2026-11-29",
    icon: PasswordFieldIcon,
    description: "Sign in, sign up and reset password, with the brand on top and an error on a wrong password.",
    file: "src/components/blocks/sign-in.tsx",
    Block: SignInBlock as ComponentType<BlockProps>,
    states: [
      { value: "sign-in", label: "Sign in" },
      { value: "sign-up", label: "Sign up" },
      { value: "reset", label: "Reset" },
    ],
    use: [
      "The one screen before an app, on its own page with nothing around it.",
      "Keep the error under the field it is about, and say what to do next.",
    ],
  },
  {
    slug: "settings",
    name: "Settings",
    added: "2026-11-29",
    icon: SettingsIcon,
    description: "Settings in the App Shell: a section nav, fields and switches, a save bar on change, hold to delete.",
    file: "src/components/blocks/settings.tsx",
    Block: SettingsBlock as ComponentType<BlockProps>,
    use: [
      "An account's or a school's settings, a few sections deep.",
      "The save bar shows only while something changed; anything that cannot be undone sits last, behind Hold to Confirm.",
    ],
  },
  {
    slug: "table-with-filters",
    name: "Table with filters",
    added: "2026-11-29",
    icon: TableIcon,
    description: "A list page in the App Shell: count and action, filters, search, a paged table; a row opens the right panel, New booking the takeover.",
    file: "src/components/blocks/table-with-filters.tsx",
    Block: TableWithFiltersBlock as ComponentType<BlockProps>,
    use: [
      "Any long list people search and narrow: bookings, students, payouts.",
      "A row opens its details in the right panel, so the list stays in place behind it.",
    ],
  },
  {
    slug: "dashboard-header",
    name: "Dashboard header",
    added: "2026-11-29",
    icon: KpiCardIcon,
    description: "The top of an overview in the App Shell: a range switch, four Stat Cards and a Chart.",
    file: "src/components/blocks/dashboard-header.tsx",
    Block: DashboardHeaderBlock as ComponentType<BlockProps>,
    use: [
      "The first page after signing in, with the three or four numbers people check daily.",
      "One range for the whole page; the chart answers the same range as the cards.",
    ],
  },
  {
    slug: "empty-states",
    name: "Empty states",
    added: "2026-11-29",
    icon: ErrorStateIcon,
    description: "A list page in the App Shell with nothing to show: first run, no results after a filter, and an error.",
    file: "src/components/blocks/empty-states.tsx",
    Block: EmptyStatesBlock as ComponentType<BlockProps>,
    states: [
      { value: "first-run", label: "First run" },
      { value: "no-results", label: "No results" },
      { value: "error", label: "Error" },
    ],
    use: [
      "Every list page needs all three: before anything exists, after a filter, and when loading fails.",
      "Each keeps the page around it, with one action that moves it on.",
    ],
  },
]

function getBlock(slug: string) {
  return blocks.find((block) => block.slug === slug)
}

export { blocks, getBlock }
export type { Block, BlockProps }
