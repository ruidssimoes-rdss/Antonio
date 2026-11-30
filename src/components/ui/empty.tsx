import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

// Empty: a message where content would be, centred, with no box: the icon
// 20 in quiet grey, 20 below it the title (13 at 500 in the text colour), 8
// below that the description (13 quiet grey on the 16 line), at most 360
// wide, then 24 below the action. bordered draws the dashed 1px edge around
// it, where a drop target or a placeholder needs one.
// look "box" (Rui's frame 73:5044) holds the message in a box like Sign in's
// fields: the icon (EmptyMedia) 20 above a 400 wide box (EmptyBox: no fill,
// the field border, corner 6, padding 16) with the title and, 12 under it,
// the line, both centred; 16 under the box the action (EmptyContent), the
// box's full width, with no padding of its own (the panel pads). Put the
// three straight in Empty, in that order.
function Empty({
  className,
  bordered = false,
  look = "default",
  ...props
}: React.ComponentProps<"div"> & { bordered?: boolean; look?: "default" | "box" }) {
  return (
    <div
      data-slot="empty"
      data-look={look}
      className={cn(
        "group/empty flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-6 rounded-xl p-6 text-center text-balance",
        look === "box" && "gap-4 p-0",
        bordered && "border border-dashed",
        className
      )}
      {...props}
    />
  )
}

function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-header"
      className={cn("flex max-w-90 flex-col items-center gap-2", className)}
      {...props}
    />
  )
}

const emptyMediaVariants = cva(
  "mb-2 flex shrink-0 items-center justify-center group-data-[look=box]/empty:mb-1 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "mb-3 bg-transparent text-muted-foreground [&_svg:not([class*='size-'])]:size-5",
        icon: "flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-4",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function EmptyMedia({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>) {
  return (
    <div
      data-slot="empty-icon"
      data-variant={variant}
      className={cn(emptyMediaVariants({ variant, className }))}
      {...props}
    />
  )
}

function EmptyTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-title"
      className={cn(
        "font-heading text-sm leading-4 font-medium text-foreground",
        className
      )}
      {...props}
    />
  )
}

function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <div
      data-slot="empty-description"
      className={cn(
        "text-sm leading-4 text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary",
        className
      )}
      {...props}
    />
  )
}

function EmptyContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-content"
      className={cn(
        "flex w-full max-w-sm min-w-0 flex-col items-center gap-2.5 text-sm text-balance group-data-[look=box]/empty:max-w-100 group-data-[look=box]/empty:items-stretch",
        className
      )}
      {...props}
    />
  )
}

// The box of look "box": the title and the line, 12 apart, centred.
function EmptyBox({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty-box"
      className={cn("flex w-full max-w-100 flex-col items-center gap-3 rounded-md border border-input p-4 text-center", className)}
      {...props}
    />
  )
}

export {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  EmptyMedia,
  EmptyBox,
}
