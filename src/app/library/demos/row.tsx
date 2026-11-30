import type { ReactNode } from "react"

// A demo section: its title, one step above the body text in the text
// colour, then the demo 12 under it.
function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div data-slot="demo-row" className="flex flex-col gap-3">
      <p className="text-base font-medium text-foreground">{label}</p>
      <div className="flex flex-wrap items-start gap-3">{children}</div>
    </div>
  )
}

// For the frame a demo renders in: whatever holds demo sections, the frame
// itself or a demo's own column, puts 32 between them, on every page.
const rowStack = "has-[>[data-slot=demo-row]]:gap-y-8 [&_:has(>[data-slot=demo-row])]:gap-y-8"

export { Row, rowStack }
