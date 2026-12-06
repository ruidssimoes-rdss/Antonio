import { Meter } from "@/components/ui/meter"

import { demoColumns, Row } from "./row"

function MeterDemo() {
  return (
    <div className={demoColumns.md}>
      <Row label="Storage used">
        <Meter label="Storage" value={6.4} max={10} valueText="6.4 of 10 GB" warning={7.5} danger={9} />
      </Row>
      <Row label="Quota with label and value">
        <Meter label="Places booked, Ericeira" value={42} max={100} valueText="42 of 100" warning={75} danger={90} />
      </Row>
      <Row label="Thresholds at 75% and 90%">
        <div className="flex w-full flex-col gap-5">
          <Meter label="Wetsuits out" value={78} valueText="78 of 100" warning={75} danger={90} />
          <Meter label="Storage" value={9.2} max={10} valueText="9.2 of 10 GB" warning={7.5} danger={9} />
        </div>
      </Row>
      <Row label="Blocks">
        <div className="flex w-full flex-col gap-5">
          <Meter look="blocks" label="Storage" value={6.4} max={10} valueText="6.4 of 10 GB" warning={7.5} danger={9} />
          <Meter look="blocks" label="Wetsuits out" value={78} valueText="78 of 100" warning={75} danger={90} />
          <Meter look="blocks" label="Storage" value={9.2} max={10} valueText="9.2 of 10 GB" warning={7.5} danger={9} />
        </div>
      </Row>
      <Row label="Percentage, no thresholds">
        <Meter label="Lessons run in November" value={96} valueText="96%" />
      </Row>
    </div>
  )
}

export { MeterDemo }
