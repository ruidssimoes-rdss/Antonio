import * as React from "react"
import { cn } from "cn"

// Stat Row: a few figures, each a value over its label, as one quiet row.
// look "plain" (the default) sets them in a grid of two with no frame, for
// inside a card (Intro Card's floating card); look "framed" draws them as
// one strip of cells on thin rules, two across on a phone and every one in a
// row from 640. Values in the text colour at the lead step (the heading step
// framed), labels muted at 13. It is a description list, so a screen reader reads each label with
// its value.

type StatRowItem = { value: React.ReactNode; label: string }

function StatRow({
  items,
  look = "plain",
  className,
  ...props
}: Omit<React.ComponentProps<"dl">, "children"> & { items: StatRowItem[]; look?: "plain" | "framed" }) {
  return (
    <dl
      data-slot="stat-row"
      data-look={look}
      className={cn(
        look === "plain" && "grid grid-cols-2 gap-x-4 gap-y-3",
        look === "framed" && "grid grid-cols-2 gap-px overflow-hidden rounded-(--frame-radius,var(--radius-lg)) border border-(--frame-edge,var(--border)) bg-border sm:grid-flow-col sm:auto-cols-fr sm:grid-cols-none",
        className
      )}
      {...props}
    >
      {items.map((item) => (
        <div key={item.label} className={cn("flex flex-col-reverse gap-0.5", look === "framed" && "bg-(--ground-fill,var(--background)) p-4")}>
          <dt className="text-sm text-muted-foreground">{item.label}</dt>
          <dd className={cn("text-foreground tabular-nums", look === "framed" ? "text-[length:var(--text-heading)] leading-(--text-heading--line-height) tracking-(--text-heading--letter-spacing) weight-display" : "text-[length:var(--text-lead)] leading-(--text-lead--line-height) tracking-(--text-lead--letter-spacing) font-medium")}>{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export { StatRow, type StatRowItem }
