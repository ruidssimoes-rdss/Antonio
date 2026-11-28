import { StatCard } from "@/components/ui/stat-card"

import { Row } from "./row"

function StatCardDemo() {
  return (
    <>
      <Row label="With a sparkline: up, and down where down is good">
        <StatCard
          label="Pieces built"
          value="104"
          change={{ value: "35", direction: "up" }}
          caption="since Monday"
          sparkline={[41, 44, 52, 63, 68, 81, 104]}
        />
        <StatCard
          label="Open issues"
          value="12"
          change={{ value: "8", direction: "down", good: "down" }}
          caption="since Monday"
          sparkline={[20, 19, 17, 18, 15, 13, 12]}
        />
      </Row>
      <Row label="Without a sparkline: down, and value only">
        <StatCard label="Night contrast passes" value="96.4%" change={{ value: "1.2%", direction: "down" }} caption="since last build" />
        <StatCard label="Tokens" value="1,248" />
      </Row>
    </>
  )
}

export { StatCardDemo }
