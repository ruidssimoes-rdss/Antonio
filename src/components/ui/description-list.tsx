import * as React from "react"
import { cn } from "cn"

// Description List: label and value pairs on dl markup. Vertical puts each
// label above its value; columns puts the labels in one column and the values
// in a second. No lines between rows: spacing separates them.

function DescriptionList({
  className,
  layout = "vertical",
  ...props
}: React.ComponentProps<"dl"> & { layout?: "vertical" | "columns" }) {
  return (
    <dl
      data-slot="description-list"
      data-layout={layout}
      className={cn(
        "group/description-list text-sm",
        layout === "vertical" ? "flex flex-col gap-4" : "grid grid-cols-[minmax(0,--spacing(40))_minmax(0,1fr)] gap-x-6 gap-y-3",
        className
      )}
      {...props}
    />
  )
}

function DescriptionItem({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="description-item"
      className={cn(
        "flex min-w-0 flex-col gap-1 group-data-[layout=columns]/description-list:col-span-2 group-data-[layout=columns]/description-list:grid group-data-[layout=columns]/description-list:grid-cols-subgrid group-data-[layout=columns]/description-list:items-center group-data-[layout=columns]/description-list:gap-1",
        className
      )}
      {...props}
    />
  )
}

function DescriptionTerm({ className, ...props }: React.ComponentProps<"dt">) {
  return <dt data-slot="description-term" className={cn("text-muted-foreground", className)} {...props} />
}

// numeric: tabular figures, so dates and amounts line up.
function DescriptionDetails({
  className,
  numeric = false,
  ...props
}: React.ComponentProps<"dd"> & { numeric?: boolean }) {
  return (
    <dd
      data-slot="description-details"
      className={cn("flex min-h-5 min-w-0 items-center gap-1.5 text-foreground", numeric && "tabular-nums", className)}
      {...props}
    />
  )
}

export { DescriptionList, DescriptionItem, DescriptionTerm, DescriptionDetails }
