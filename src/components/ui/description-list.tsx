import * as React from "react"
import { cn } from "cn"

// Description List: label and value pairs on dl markup. Vertical puts each
// label above its value; columns puts the labels in one column and the values
// in a second. No lines between rows: spacing separates them. half (Batch
// 37) is columns in two equal halves, for a narrow panel where a 160 label
// column would wrap the values. icons (added) sets the pairs two to a row,
// each label an icon with its words for a screen reader inside it.

function DescriptionList({
  className,
  layout = "vertical",
  ...props
}: React.ComponentProps<"dl"> & { layout?: "vertical" | "columns" | "half" | "icons" }) {
  return (
    <dl
      data-slot="description-list"
      data-layout={layout}
      className={cn(
        "group/description-list text-sm",
        layout === "vertical"
          ? "flex flex-col gap-4"
          : layout === "icons"
            ? "grid grid-cols-2 gap-x-3 gap-y-4 [&_svg]:size-5"
            : layout === "half"
            ? "grid grid-cols-2 gap-x-6 gap-y-3"
            : "grid grid-cols-[minmax(0,--spacing(40))_minmax(0,1fr)] gap-x-6 gap-y-3",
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
        "group-data-[layout=half]/description-list:col-span-2 group-data-[layout=half]/description-list:grid group-data-[layout=half]/description-list:grid-cols-subgrid group-data-[layout=half]/description-list:items-center group-data-[layout=half]/description-list:gap-1",
        "group-data-[layout=icons]/description-list:flex-row group-data-[layout=icons]/description-list:gap-2.5",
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
