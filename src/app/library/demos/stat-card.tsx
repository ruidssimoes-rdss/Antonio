import { StatCard } from "@/components/ui/stat-card"

import { Row } from "./row"

function StatCardDemo() {
  return (
    <>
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
