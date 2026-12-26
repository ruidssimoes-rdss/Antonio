import * as React from "react"
import { cn } from "cn"

// Totals: the sum at the end of an invoice, a quote or an order. Each row is
// a label and an amount, the amounts in tabular figures on one right edge;
// the row marked total is larger and last. A label or a value can hold a
// control (a VAT rate, a discount), and the row grows to its height. It takes
// the width it is given: put it at the end of the lines it adds up. A long
// label wraps; an amount never does.

type TotalsRow = {
  id?: string
  label: React.ReactNode
  value: React.ReactNode
  total?: boolean
}

function Totals({ rows, className, ...props }: Omit<React.ComponentProps<"dl">, "children"> & { rows: TotalsRow[] }) {
  return (
    <dl
      data-slot="totals"
      className={cn("flex w-full flex-col gap-1 text-[length:var(--text-body)] leading-(--text-body--line-height)", className)}
      {...props}
    >
      {rows.map((row, index) => (
        <div
          key={row.id ?? (typeof row.label === "string" ? row.label : index)}
          data-total={row.total || undefined}
          className={cn(
            "flex items-center justify-between gap-4",
            row.total && "pt-2 text-[length:var(--text-heading)] leading-(--text-heading--line-height) font-medium tracking-(--text-heading--letter-spacing)"
          )}
        >
          <dt className={cn("min-w-0 wrap-break-word", row.total ? "text-foreground" : "text-muted-foreground")}>{row.label}</dt>
          <dd className="shrink-0 whitespace-nowrap text-foreground tabular-nums">{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export { Totals, type TotalsRow }
