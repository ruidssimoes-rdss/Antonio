"use client"

import * as React from "react"

import { StatCard, StatCardTabs } from "@/components/ui/stat-card"

import { Row } from "./row"

const tabs = [
  { value: "bookings", label: "Bookings", figure: "4,120", change: { value: "12%", direction: "up" as const } },
  { value: "revenue", label: "Revenue", figure: "€218,460", change: { value: "9%", direction: "up" as const } },
  { value: "cancellations", label: "Cancellations", figure: "186", change: { value: "3%", direction: "up" as const, good: "down" as const } },
]

function StatCardDemo() {
  const [tab, setTab] = React.useState("bookings")
  return (
    <>
      <Row label="Tabs: one metric chosen, arrow keys move">
        <StatCardTabs aria-label="Metric" value={tab} onValueChange={setTab} className="w-xl max-w-full">
          {tabs.map((each) => (
            <StatCard key={each.value} look="tab" tabValue={each.value} label={each.label} value={each.figure} change={each.change} />
          ))}
        </StatCardTabs>
      </Row>
      <Row label="With a sparkline: up, and down where down is good">
        <StatCard
          label="Bookings"
          value="104"
          change={{ value: "35", direction: "up" }}
          caption="since Monday"
          sparkline={[41, 44, 52, 63, 68, 81, 104]}
        />
        <StatCard
          label="Open tickets"
          value="12"
          change={{ value: "8", direction: "down", good: "down" }}
          caption="since Monday"
          sparkline={[20, 19, 17, 18, 15, 13, 12]}
        />
      </Row>
      <Row label="Without a sparkline: down, and value only">
        <StatCard label="Lessons run" value="96.4%" change={{ value: "1.2%", direction: "down" }} caption="since last week" />
        <StatCard label="Payouts due" value="€1,240.00" />
      </Row>
    </>
  )
}

export { StatCardDemo }
