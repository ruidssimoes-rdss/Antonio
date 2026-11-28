"use client"

import { FileCodeIcon, FileTextIcon } from "@/components/icons"
import { TreeView, type TreeNode } from "@/components/ui/tree-view"

const files: TreeNode[] = [
  {
    id: "app",
    name: "app",
    children: [
      {
        id: "bookings",
        name: "bookings",
        children: [
          { id: "bookings-page", name: "page.tsx", icon: FileCodeIcon },
          { id: "booking-card", name: "booking-card.tsx", icon: FileCodeIcon },
          { id: "refund", name: "refund.ts", icon: FileCodeIcon },
        ],
      },
      {
        id: "schools",
        name: "schools",
        children: [
          { id: "schools-page", name: "page.tsx", icon: FileCodeIcon },
          { id: "school-card", name: "school-card.tsx", icon: FileCodeIcon },
          { id: "payouts", name: "payouts.ts", icon: FileCodeIcon },
        ],
      },
    ],
  },
  {
    id: "tides",
    name: "lib/tides",
    children: [
      { id: "forecast", name: "forecast.ts", icon: FileCodeIcon },
      { id: "weather-hold", name: "weather-hold.ts", icon: FileCodeIcon },
    ],
  },
  { id: "changelog", name: "CHANGELOG.md", icon: FileTextIcon },
  { id: "package", name: "package.json" },
]

function TreeViewDemo() {
  return (
    <TreeView
      aria-label="mare-app files"
      items={files}
      defaultExpanded={["app", "schools"]}
      defaultSelected="payouts"
      className="w-72"
    />
  )
}

export { TreeViewDemo }
