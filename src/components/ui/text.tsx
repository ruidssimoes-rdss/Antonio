import * as React from "react"
import { cn } from "cn"

// Text: a line of quiet text in the body size, muted, for the lines around
// a form or a list that are not a label, a description or an error: "New
// to Maré? Create an account", a sent message. A Link inside keeps its own
// colour. While empty (a live region waiting for its message) it takes no
// room in the layout, so the lines after it do not sit a gap lower.
// Three more variants for a site's pages: strong, in the text colour at
// weight 500 (an app's name beside its Brand Mark, a column's heading);
// small, the 12px size (the small print under a footer); figure, one large
// number in tabular figures, as a Stat Card shows it (a plan's price).

const textVariants = {
  default: "text-sm text-muted-foreground",
  strong: "text-sm font-medium text-foreground",
  small: "text-xs text-muted-foreground",
  figure: "text-2xl font-medium text-foreground tabular-nums",
} as const

function Text({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"p"> & { variant?: keyof typeof textVariants }) {
  return (
    <p
      data-slot="text"
      data-variant={variant}
      className={cn("empty:absolute", textVariants[variant], className)}
      {...props}
    />
  )
}

export { Text }
