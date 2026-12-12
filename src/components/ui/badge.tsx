import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { asChild, type AsChild } from "@/components/ui/as-child"

// Corners are António's control corner (6px). Text sides 8px, an icon side 6px.
// outline: on a selected table row the edge steps up one grey, the paper
// edge, since the selected fill is the border's own grey in Night.
const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit max-w-full shrink-0 items-center justify-center gap-1 overflow-hidden rounded-md border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition focus-visible:ring-3 focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a]:hover:bg-primary-hover",
        secondary:
          "bg-secondary text-secondary-foreground [a]:hover:bg-secondary-hover",
        destructive:
          "bg-destructive-subtle-hover text-destructive-ink focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive-subtle-hover",
        outline:
          "border-border text-foreground [tr[data-state=selected]_&]:border-popover-border [a]:hover:bg-accent [a]:hover:text-muted-foreground",
        ghost:
          "hover:bg-accent hover:text-muted-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

// look "status": a status tag, the Level tag's shape (20 tall, 2 by 8,
// corner 6, 12 at 500) on its tone at 10 percent, no border, the text in
// the tone's colour: success, warning, info (blue, a linked state),
// destructive (red ink) or neutral (added: the quiet grey, for a state
// that is settled and asks nothing, as Refunded or Waitlist).
const statusTones = {
  success: "bg-success-subtle text-success-ink",
  warning: "bg-warning-subtle text-warning-ink",
  info: "bg-info-subtle text-info-ink",
  destructive: "bg-destructive-subtle-hover text-destructive-ink",
  neutral: "bg-muted-foreground/10 text-muted-foreground",
} as const

function Badge({
  className,
  variant = "default",
  look,
  tone = "success",
  ...rest
}: AsChild<useRender.ComponentProps<"span">> &
  VariantProps<typeof badgeVariants> & { look?: "status"; tone?: keyof typeof statusTones }) {
  const { render, ...props } = asChild(rest)
  // Text that does not fit its column ends in an ellipsis instead of being
  // cut mid-word (the badge keeps to its column with max-w-full).
  if (typeof props.children === "string") props.children = <span className="min-w-0 truncate">{props.children}</span>
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: cn(
          look === "status" ? cn(badgeVariants({ variant: null }), statusTones[tone]) : badgeVariants({ variant }),
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant: look === "status" ? undefined : variant,
      look,
    },
  })
}

export { Badge, badgeVariants }
