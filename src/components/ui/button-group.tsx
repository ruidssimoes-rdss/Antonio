import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { Separator } from "@/components/ui/separator"

const buttonGroupVariants = cva(
  "flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10 has-[>[data-slot=button-group]]:gap-2 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-lg [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
  {
    variants: {
      orientation: {
        horizontal:
          "*:data-slot:rounded-r-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-r-lg! [&>[data-slot]~[data-slot]]:rounded-l-none [&>[data-slot]~[data-slot]]:border-l-0",
        vertical:
          "flex-col *:data-slot:rounded-b-none [&>[data-slot]:not(:has(~[data-slot]))]:rounded-b-lg! [&>[data-slot]~[data-slot]]:rounded-t-none [&>[data-slot]~[data-slot]]:border-t-0",
      },
    },
    defaultVariants: {
      orientation: "horizontal",
    },
  }
)

// look "tray": the buttons stay apart on one secondary tray, 4px in, 4px
// apart, so a site header can hold its links as one control. Inside it an
// outline button is raised on the page colour with no edge, and ghost
// buttons darken the tray's own fill on hover. On touch each button reaches
// 44px tall through an invisible margin.
const trayLook =
  "items-center gap-1 rounded-lg bg-secondary p-1 *:data-[slot=button]:relative *:data-[slot=button]:rounded-sm *:data-[slot=button]:after:absolute *:data-[slot=button]:after:inset-x-0 *:data-[slot=button]:after:-inset-y-1.5 pointer-fine:*:data-[slot=button]:after:hidden [&>[data-variant=ghost]]:hover:bg-secondary-hover [&>[data-variant=outline]]:border-transparent [&>[data-variant=outline]]:bg-background [&>[data-variant=outline]]:hover:bg-background [&>[data-variant=outline]]:dark:bg-background"

function ButtonGroup({
  className,
  orientation,
  look = "joined",
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof buttonGroupVariants> & {
    // joined (default): the buttons share edges. tray: they sit apart on one fill.
    look?: "joined" | "tray"
  }) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      data-look={look}
      className={cn(look === "tray" ? cn("flex w-fit", trayLook) : buttonGroupVariants({ orientation }), className)}
      {...props}
    />
  )
}

function ButtonGroupText({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "flex items-center gap-2 rounded-lg border bg-muted px-2.5 text-sm font-medium [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "button-group-text",
    },
  })
}

function ButtonGroupSeparator({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="button-group-separator"
      orientation={orientation}
      className={cn(
        "relative self-stretch bg-input data-horizontal:mx-px data-horizontal:w-auto data-vertical:my-px data-vertical:h-auto",
        className
      )}
      {...props}
    />
  )
}

export {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupVariants,
}
