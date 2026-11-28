import { StatusDot } from "@/components/ui/status-dot"

import { Row } from "./row"

function StatusDotDemo() {
  return (
    <>
      <Row label="With a label: four status tones and neutral">
        <div className="flex flex-col gap-3">
          <StatusDot tone="success">Built</StatusDot>
          <StatusDot tone="info">In review</StatusDot>
          <StatusDot tone="warning">Needs a Night check</StatusDot>
          <StatusDot tone="destructive">Build failed</StatusDot>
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
      <Row label="In a list">
        <ul className="flex w-72 flex-col gap-2 text-sm">
          {[
            { name: "Release 1.0", tone: "info", status: "In review" },
            { name: "Docs site", tone: "success", status: "Live" },
            { name: "Icons", tone: "destructive", status: "Failed" },
          ].map((row) => (
            <li key={row.name} className="flex items-center justify-between">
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
