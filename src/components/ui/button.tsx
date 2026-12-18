import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { asChild, type AsChild } from "@/components/ui/as-child"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active disabled:opacity-100 disabled:bg-disabled disabled:text-disabled-foreground",
        outline:
          "border-border bg-background hover:bg-accent hover:text-foreground aria-expanded:bg-accent aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-accent disabled:opacity-100 disabled:text-disabled-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary-hover active:bg-secondary-active aria-expanded:bg-secondary-active aria-expanded:text-secondary-foreground disabled:opacity-100 disabled:bg-disabled disabled:text-disabled-foreground",
        // For a button on a picture: the page's own colour, never see-through,
        // so it reads over anything in Day and Night.
        surface:
          "bg-background text-foreground hover:bg-background/90 active:bg-background/80 disabled:opacity-100 disabled:bg-disabled disabled:text-disabled-foreground",
        ghost:
          "hover:bg-accent hover:text-foreground active:bg-selected aria-expanded:bg-selected aria-expanded:text-foreground disabled:opacity-100 disabled:text-disabled-foreground",
        destructive:
          "bg-destructive-subtle text-destructive-ink hover:bg-destructive-subtle-hover focus-visible:border-destructive-border focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 disabled:opacity-100 disabled:bg-disabled disabled:text-disabled-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        // A value changed in place (a line's category, a supplier): 24 tall,
        // no fill at rest, the text at 400, the caller's chevron always
        // shown; muted on hover, the selected fill while its menu is open.
        // empty: nothing chosen yet, a dashed edge and the quiet grey.
        // attention: nothing chosen and it is needed: the dashed edge in
        // warning, the label and chevron in warning ink.
        chip: "h-6 max-w-full min-w-0 gap-1 rounded-md px-2 font-normal text-foreground hover:bg-accent aria-expanded:bg-selected has-data-[icon=inline-end]:pr-1.5 data-empty:border-dashed data-empty:border-control-edge data-empty:text-muted-foreground data-attention:border-dashed data-attention:border-warning data-attention:text-warning-ink [&_svg:not([class*='size-'])]:size-3.5 [&_svg]:text-muted-foreground data-attention:[&_svg]:text-warning-ink",
      },
      size: {
        default:
          "h-7 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-5 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-6 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        // Added: 44 tall for a task's main actions on a touch screen.
        xl: "h-11 gap-2 px-5 text-[length:var(--text-touch)] leading-(--text-touch--line-height) has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4",
        icon: "size-7",
        "icon-xs":
          "size-5 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-6 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-8",
        "icon-xl": "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  empty,
  attention,
  ...own
}: AsChild<ButtonPrimitive.Props & VariantProps<typeof buttonVariants>> & {
  // The chip's states (variant "chip").
  empty?: boolean
  attention?: boolean
}) {
  const classes = cn(buttonVariants({ variant, size: variant === "chip" ? null : size, className }))
  const props = {
    ...own,
    "data-variant": variant,
    ...(empty ? { "data-empty": "" } : {}),
    ...(attention ? { "data-attention": "" } : {}),
  }
  // asChild on a link (or anything but a button) keeps it what it is: a
  // link that looks like a Button, never a link playing a button.
  const { asChild: on, ...rest } = props
  if (on && React.isValidElement(rest.children) && rest.children.type !== "button") {
    const { children, ...others } = rest
    return <ButtonLook element={children} className={classes} props={others} />
  }
  return <ButtonPrimitive data-slot="button" className={classes} {...asChild(props)} />
}

function ButtonLook({ element, className, props }: { element: React.ReactElement; className: string; props: object }) {
  return useRender({
    render: element,
    props: mergeProps<"a">({ className, "data-slot": "button" } as React.ComponentProps<"a">, props as React.ComponentProps<"a">),
  })
}

export { Button, buttonVariants }
