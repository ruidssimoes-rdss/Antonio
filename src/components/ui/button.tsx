import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { asChild, type AsChild } from "@/components/ui/as-child"
import { Spinner } from "@/components/ui/spinner"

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
        chip: "relative h-6 touch-target max-w-full min-w-0 gap-1 rounded-md px-2 font-normal text-foreground hover:bg-accent aria-expanded:bg-selected has-data-[icon=inline-end]:pr-1.5 data-empty:border-dashed data-empty:border-control-edge data-empty:text-muted-foreground data-attention:border-dashed data-attention:border-warning data-attention:text-warning-ink [&_svg:not([class*='size-'])]:size-3.5 [&_svg]:text-muted-foreground data-attention:[&_svg]:text-warning-ink",
      },
      size: {
        default:
          "relative h-(--size-control) touch-target gap-1.5 pointer-coarse:text-(length:--size-control-text) px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "relative h-5 touch-target gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "relative h-6 touch-target gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "relative h-(--size-control-lg) touch-target gap-1.5 pointer-coarse:text-(length:--size-control-text) px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        // Added: a task's main action, 36 tall on every screen and 44 to a finger.
        xl: "relative h-9 touch-target gap-2 px-4 text-[length:var(--text-touch)] leading-(--text-touch--line-height) has-data-[icon=inline-end]:pr-3.5 has-data-[icon=inline-start]:pl-3.5",
        // On its own an icon button keeps its size under a finger and answers
        // in the area around it; joined to others it stands as tall as they do.
        icon: "relative size-7 touch-target in-data-[slot=button-group]:h-(--size-control)",
        "icon-xs":
          "relative size-5 touch-target rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "relative size-6 touch-target rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "relative size-8 touch-target in-data-[slot=button-group]:h-(--size-control-lg)",
        "icon-xl": "relative size-9 touch-target",
        // Round, 44 across, for a face that opens something.
        face: "size-11 rounded-full",
      },
    },
    // An icon button with a fill or an edge stands beside the others, so under
    // a finger it grows with them; a ghost one, in a bar or a row, does not.
    compoundVariants: (["default", "outline", "secondary", "surface", "destructive"] as const).flatMap((variant) => [
      { variant, size: "icon" as const, className: "size-(--size-control)" },
      { variant, size: "icon-lg" as const, className: "size-(--size-control-lg)" },
    ]),
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

// The dots of a working button, by its size: small beside small text.
const spinnerSize = (size: VariantProps<typeof buttonVariants>["size"]) =>
  size === "xs" || size === "icon-xs" ? "size-3" : size === "sm" || size === "icon-sm" ? "size-3.5" : size === "xl" || size === "icon-xl" ? "size-5" : "size-4"

// A working button's content: the label stays, unseen, so the width and the
// name stay with it, and the dots stand in its place.
function Working({ size, children }: { size: VariantProps<typeof buttonVariants>["size"]; children?: React.ReactNode }) {
  return (
    <>
      <span data-slot="button-label" className="inline-flex max-w-full min-w-0 items-center justify-center gap-[inherit] opacity-0">
        {children}
      </span>
      <Spinner role={undefined} aria-label={undefined} aria-hidden="true" className={cn("absolute inset-0 m-auto", spinnerSize(size))} />
    </>
  )
}

function Button({
  className,
  variant = "default",
  size = "default",
  empty,
  attention,
  busy = false,
  ...own
}: AsChild<ButtonPrimitive.Props & VariantProps<typeof buttonVariants>> & {
  // The chip's states (variant "chip").
  empty?: boolean
  attention?: boolean
  // Working on what it was pressed for (added): dots take the label's place
  // at the same width, more presses and submits do nothing, and focus stays
  // where it is.
  busy?: boolean
}) {
  const classes = cn(
    buttonVariants({ variant, size: variant === "chip" ? null : size, className }),
    busy && "cursor-default active:translate-y-0!",
    // Placed, for the dots, unless the caller places it.
    busy && !(typeof className === "string" && /(^|\s)(absolute|fixed|sticky)(\s|$)/.test(className)) && "relative"
  )
  const props = {
    ...own,
    "data-variant": variant,
    ...(empty ? { "data-empty": "" } : {}),
    ...(attention ? { "data-attention": "" } : {}),
    ...(busy ? { "data-busy": "", "aria-busy": true } : {}),
  }
  const working = (children: React.ReactNode) => <Working size={variant === "chip" ? "sm" : size}>{children}</Working>
  // asChild on a link (or anything but a button) keeps it what it is: a
  // link that looks like a Button, never a link playing a button.
  const { asChild: on, ...rest } = props
  if (on && React.isValidElement(rest.children) && rest.children.type !== "button") {
    const { children, ...others } = rest
    if (!busy) return <ButtonLook element={children} className={classes} props={others} />
    const link = children as React.ReactElement<{ children?: React.ReactNode }>
    const wait = (event: React.MouseEvent) => {
      event.preventDefault()
      event.stopPropagation()
    }
    return (
      <ButtonLook
        element={React.cloneElement(link, undefined, working(link.props.children))}
        className={classes}
        props={{ ...others, "aria-disabled": true, onClickCapture: wait }}
      />
    )
  }
  if (!busy) return <ButtonPrimitive data-slot="button" className={classes} {...asChild(props)} />
  // The label sits in the button, or in the button it is handed to.
  const { render, children, ...button } = asChild(props)
  const inner = React.isValidElement<{ children?: React.ReactNode }>(render) && children === undefined ? render.props.children : children
  return (
    <ButtonPrimitive data-slot="button" className={classes} {...button} render={render} disabled focusableWhenDisabled>
      {working(inner)}
    </ButtonPrimitive>
  )
}

function ButtonLook({ element, className, props }: { element: React.ReactElement; className: string; props: object }) {
  return useRender({
    render: element,
    props: mergeProps<"a">({ className, "data-slot": "button" } as React.ComponentProps<"a">, props as React.ComponentProps<"a">),
  })
}

export { Button, buttonVariants }
