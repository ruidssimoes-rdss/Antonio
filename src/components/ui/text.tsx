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
// number in tabular figures, as a Stat Card shows it, at 16 on 20 (the
// figure step, --text-figure). The figure takes size "display" for the
// display step, 32 (a plan's price on a pricing page); other variants
// ignore size. trim starts the line at the
// top of its capitals instead of the top of its line, so the words line up
// with a box beside them (a footer's column names with the Brand Mark).
// eyebrow is the small label that sits above a title: 12, weight 500, the
// quiet colour, sentence case as written (no uppercase, no letter spacing).
// reading is the default on a taller line, 13 on 20 (--text-reading), for
// text of two lines or more.

const textVariants = {
  default: "text-sm text-muted-foreground",
  strong: "text-sm font-medium text-foreground",
  small: "text-xs text-muted-foreground",
  figure:
    "text-[length:var(--text-figure)] leading-(--text-figure--line-height) font-medium text-foreground tabular-nums",
  eyebrow: "text-xs font-medium text-muted-foreground",
  reading: "text-[length:var(--text-reading)] leading-(--text-reading--line-height) text-muted-foreground",
} as const

// The display step's own tokens, spelled out: the class merger reads
// "text-display" as a colour and drops it beside text-foreground.
const figureDisplay =
  "text-[length:var(--text-display)] leading-(--text-display--line-height) tracking-(--text-display--letter-spacing) font-medium text-foreground tabular-nums"

function Text({
  className,
  variant = "default",
  size = "default",
  trim = false,
  ...props
}: React.ComponentProps<"p"> & {
  variant?: keyof typeof textVariants
  size?: "default" | "display"
  trim?: boolean
}) {
  return (
    <p
      data-slot="text"
      data-variant={variant}
      className={cn(
        "empty:absolute",
        variant === "figure" && size === "display" ? figureDisplay : textVariants[variant],
        trim && "[text-box:trim-start_cap_alphabetic]",
        className
      )}
      {...props}
    />
  )
}

export { Text }
