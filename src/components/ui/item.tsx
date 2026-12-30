import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { asChild, type AsChild } from "@/components/ui/as-child"
import { Separator } from "@/components/ui/separator"

// No list role: items are often links or buttons, which a list item role
// would hide, and a list may hold only list items.
// variant "outline" (added): a bordered row list, one frame with the card's
// line and a 6 corner, the rows touching with a hairline between them. Its
// rows drop their own frame and corners; a row that is a link or a button
// keeps its hover, clipped by the frame. Size sm makes the rows 32.
// variant "block" (added): one group of a list that has several, held in a
// quiet fill with its heading (ItemGroupHead) on its own rows and a hairline
// over each. On a Clear Panel the fill is lighter than the glass, so grey
// words read. Blocks stand 8 apart, 12 from the edge of the panel.
function ItemGroup({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & { variant?: "default" | "outline" | "block" }) {
  return (
    <div
      data-slot="item-group"
      data-variant={variant}
      className={cn(
        "group/item-group flex w-full flex-col",
        variant === "block" &&
          "gap-0 overflow-hidden rounded-2xl bg-foreground/3 in-data-[slot=clear-panel]:bg-background/60 in-data-[slot=clear-panel]:ring-1 in-data-[slot=clear-panel]:ring-foreground/6 dark:bg-foreground/3 dark:in-data-[slot=clear-panel]:bg-foreground/3 dark:in-data-[slot=clear-panel]:ring-0 *:data-[slot=item]:rounded-none *:data-[slot=item]:border-0 *:data-[slot=item]:not-first:border-t *:data-[slot=item]:border-foreground/10 dark:*:aria-pressed:bg-foreground/8",
        variant === "outline"
          ? "gap-0 overflow-hidden rounded-lg border *:data-[slot=item]:rounded-none *:data-[slot=item]:border-0 *:data-[slot=item]:border-border *:data-[slot=item]:not-last:border-b"
          : variant === "default" && "gap-4 has-data-[size=sm]:gap-2.5 has-data-[size=xs]:gap-2",
        className
      )}
      {...props}
    />
  )
}

// The heading of a block: what its rows share, and how many there are.
function ItemGroupHead({ count, className, children, ...props }: React.ComponentProps<"h3"> & { count?: React.ReactNode }) {
  return (
    <h3 data-slot="item-group-head" className={cn("flex items-baseline justify-between gap-2 px-3 py-2 text-sm leading-5 font-medium has-[~[data-size=sm]]:px-2.5", className)} {...props}>
      {children}
      {count !== undefined && <span className="font-normal text-muted-foreground tabular-nums">{count}</span>}
    </h3>
  )
}

function ItemSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="item-separator"
      orientation="horizontal"
      className={cn("my-2", className)}
      {...props}
    />
  )
}

const itemVariants = cva(
  "group/item flex w-full flex-wrap items-center rounded-lg border text-sm transition-colors duration-quick outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [a]:transition-colors [a]:hover:bg-accent [button]:cursor-pointer [button]:text-left [button]:hover:bg-accent",
  {
    variants: {
      variant: {
        default: "border-transparent",
        outline: "border-border",
        muted: "border-transparent bg-muted/50",
        // An action that removes or ends something; its icon and
        // words in the destructive ink.
        destructive: "border-transparent text-destructive-ink",
      },
      size: {
        default: "gap-2.5 px-3 py-2.5",
        sm: "min-h-(--size-row-lg) gap-2.5 px-2.5 py-1.5",
        xs: "min-h-(--size-row) gap-2.5 px-2.5 py-1 in-data-[slot=dropdown-menu-content]:p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Item({
  className,
  variant = "default",
  size = "default",
  ...rest
}: AsChild<useRender.ComponentProps<"div">> & VariantProps<typeof itemVariants>) {
  const { render, ...props } = asChild(rest)
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(itemVariants({ variant, size, className })),
      },
      props
    ),
    render,
    state: {
      slot: "item",
      variant,
      size,
    },
  })
}

const itemMediaVariants = cva(
  "flex shrink-0 items-center justify-center gap-2 group-has-data-[slot=item-description]/item:translate-y-0.5 group-has-data-[slot=item-description]/item:self-start [&_svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        icon: "[&_svg:not([class*='size-'])]:size-4",
        // A number or a letter the row is known by, in a column of its own.
        // Left empty, it is a dashed place: nothing has been given yet.
        tile: "size-7 rounded-md bg-foreground/8 text-sm font-medium tabular-nums group-has-data-[slot=item-description]/item:translate-y-0 group-has-data-[slot=item-description]/item:self-center empty:border empty:border-dashed empty:border-warning-ink/60 empty:bg-transparent",
        image:
          "size-10 overflow-hidden rounded-sm group-data-[size=sm]/item:size-8 group-data-[size=xs]/item:size-6 [&_img]:size-full [&_img]:object-cover",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function ItemMedia({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof itemMediaVariants>) {
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      className={cn(itemMediaVariants({ variant, className }))}
      {...props}
    />
  )
}

// How long until a row, or how many: a figure in the media's place, its unit
// under it. current is the one that is now, in the accent.
function ItemCount({ value, unit, current, className, ...props }: Omit<React.ComponentProps<"div">, "children"> & { value: React.ReactNode; unit?: React.ReactNode; current?: boolean }) {
  return (
    <div data-slot="item-count" className={cn("flex w-10 shrink-0 flex-col items-center", className)} {...props}>
      <span className={cn("text-heading tabular-nums", current && "text-info-ink")}>{value}</span>
      {unit && <span className="text-xs text-muted-foreground">{unit}</span>}
    </div>
  )
}

function ItemContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-content"
      className={cn(
        "flex flex-1 flex-col gap-1 group-data-[size=xs]/item:gap-0 [&+[data-slot=item-content]]:flex-none",
        className
      )}
      {...props}
    />
  )
}

function ItemTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-title"
      className={cn(
        "flex w-fit items-center gap-2 text-sm leading-5 font-medium underline-offset-4",
        className
      )}
      {...props}
    />
  )
}

function ItemDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="item-description"
      className={cn(
        "text-left text-sm leading-5 font-normal text-muted-foreground group-data-[size=xs]/item:text-xs [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        className
      )}
      {...props}
    />
  )
}

function ItemActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-actions"
      className={cn("flex max-w-full flex-wrap items-center gap-2", className)}
      {...props}
    />
  )
}

function ItemHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-header"
      className={cn(
        "flex basis-full items-center justify-between gap-2",
        className
      )}
      {...props}
    />
  )
}

function ItemFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="item-footer"
      className={cn(
        "flex basis-full items-center justify-between gap-2",
        className
      )}
      {...props}
    />
  )
}

export {
  Item,
  ItemGroupHead,
  ItemMedia,
  ItemCount,
  ItemContent,
  ItemActions,
  ItemGroup,
  ItemSeparator,
  ItemTitle,
  ItemDescription,
  ItemHeader,
  ItemFooter,
}
