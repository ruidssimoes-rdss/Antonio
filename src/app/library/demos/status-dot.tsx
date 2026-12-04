import { StatusDot } from "@/components/ui/status-dot"

import { Row } from "./row"

function StatusDotDemo() {
  return (
    <>
      <Row label="With a label: four status tones and neutral">
        <div className="flex flex-col gap-3">
          <StatusDot tone="success">Confirmed</StatusDot>
          <StatusDot tone="info">Awaiting the school</StatusDot>
          <StatusDot tone="warning">Weather hold</StatusDot>
          <StatusDot tone="destructive">Payment failed</StatusDot>
          <StatusDot>Draft</StatusDot>
        </div>
      </Row>
      <Row label="Dot only, named for screen readers">
        <div className="flex items-center gap-4">
          <StatusDot tone="success" aria-label="Online" />
          <StatusDot tone="info" aria-label="Syncing" />
          <StatusDot tone="warning" aria-label="Away" />
          <StatusDot tone="destructive" aria-label="Offline" />
          <StatusDot aria-label="Unknown" />
        </div>
      </Row>
      <Row label="Fill: not started, in progress, done" id="rings">
        <div className="flex flex-col gap-3">
          <StatusDot tone="info" fill="ring">Not started</StatusDot>
          <StatusDot tone="info" fill="half">In progress</StatusDot>
          <StatusDot tone="info">Done</StatusDot>
        </div>
      </Row>
      <Row label="In a list">
        <ul className="flex w-72 flex-col gap-0.5 text-sm">
          {[
            { name: "Maré 2.4", tone: "info", status: "In review" },
            { name: "Help centre", tone: "success", status: "Live" },
            { name: "Tide sync", tone: "destructive", status: "Failed" },
          ].map((row) => (
            <li key={row.name} className="flex h-7 items-center justify-between">
              <span>{row.name}</span>
              <StatusDot tone={row.tone as "info" | "success" | "destructive"} className="text-muted-foreground">
                {row.status}
              </StatusDot>
            </li>
          ))}
        </ul>
      </Row>
    </>
  )
}

export { StatusDotDemo }
