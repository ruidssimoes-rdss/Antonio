import * as React from "react"
import { cn } from "cn"

// Text: a line of text in the body step (--text-body: 13 on 16, 15 on 24
// on a site), in the text colour, for the lines
// around a form or a list that are not a label, a description or an error:
// "New to Maré? Create an account", a sent message. Ink is the default:
// muted is asked for (variant muted, or tone muted inline), and kept for
// metadata only: dates, counts, captions, help text. A Link inside keeps its own
// colour. While empty (a live region waiting for its message) it takes no
// room in the layout, so the lines after it do not sit a gap lower.
// Three more variants for a site's pages: strong, in the text colour at
// weight 500 (an app's name beside its Brand Mark, a column's heading);
// small, the 12px size (the small print under a footer); figure, one large
// number in tabular figures at the display weight, as a Stat Card shows it,
// at 28 on 32 (the figure step, --text-figure; 32 on 40 on a site). The figure takes size "display" for the
// display step, 32 (the one key figure a page leads with); other variants
// ignore size. trim starts the line at the
// top of its capitals instead of the top of its line, so the words line up
// with a box beside them (a footer's column names with the Brand Mark).
// eyebrow is the small label that sits above a title: 12, weight 500, the
// quiet colour, sentence case as written (no uppercase, no letter spacing).
// reading is the body size on a taller line, 13 on 20 (--text-reading; 15
// on 24 on a site), in the text colour, for text of two lines or more.
// title, the lead step at weight 500 in the text colour, 15 on 20 (20 on
// 28 on a site): a person's or a record's name at the top of a panel; quiet, 12 in the secondary
// colour (a line under a name, a key hint, a count; text has two greys,
// --quiet-foreground is for marks only). Any
// variant takes mono, Geist Mono for codes, times, counts and log lines,
// and tone, one of the status inks or cobalt for a word that carries a
// status (a rise, a log level, a mention). inline draws it as a span, for a
// word inside a sentence or a value: it takes the size and colour around it
// unless a variant is given. tone muted is the quiet half of a two-tone
// heading: the claim in the text colour, the rest muted at the same size.
// italic sets one word in Inter's italic, never a whole line.
// accent sets one word in a colour of the site's own (its brand colour, as
// Brand Sphere takes it), the accented piece of a hero; in Night it is
// lifted a third toward white so it holds its contrast on the dark page.

const textVariants = {
  default: "text-[length:var(--text-body)] leading-(--text-body--line-height) text-foreground",
  muted: "text-[length:var(--text-body)] leading-(--text-body--line-height) text-muted-foreground",
  strong: "text-[length:var(--text-body)] leading-(--text-body--line-height) font-medium text-foreground",
  small: "text-xs text-muted-foreground",
  figure:
    "text-[length:var(--text-figure)] leading-(--text-figure--line-height) tracking-(--text-figure--letter-spacing) weight-display text-foreground tabular-nums",
  eyebrow: "text-xs font-medium text-muted-foreground",
  reading: "text-[length:var(--text-reading)] leading-(--text-reading--line-height) text-foreground",
  title: "text-[length:var(--text-lead)] leading-(--text-lead--line-height) tracking-(--text-lead--letter-spacing) font-medium text-foreground",
  quiet: "text-xs text-muted-foreground",
} as const

const textTones = {
  success: "text-success-ink",
  warning: "text-warning-ink",
  destructive: "text-destructive-ink",
  cobalt: "text-cobalt",
  muted: "text-muted-foreground",
} as const

// The display step's own tokens, spelled out: the class merger reads
// "text-display" as a colour and drops it beside text-foreground.
const figureDisplay =
  "text-[length:var(--text-display)] leading-(--text-display--line-height) tracking-(--text-display--letter-spacing) weight-display text-foreground tabular-nums"

function Text({
  className,
  variant,
  size = "default",
  trim = false,
  mono = false,
  tone,
  inline = false,
  italic = false,
  accent,
  style,
  ...props
}: React.ComponentProps<"p"> & {
  variant?: keyof typeof textVariants
  size?: "default" | "display"
  trim?: boolean
  mono?: boolean
  tone?: keyof typeof textTones
  inline?: boolean
  italic?: boolean
  accent?: string
}) {
  const Tag = inline ? "span" : "p"
  const look = variant ?? (inline ? undefined : "default")
  return (
    <Tag
      data-slot="text"
      data-variant={look}
      className={cn(
        "empty:absolute",
        look === "figure" && size === "display" ? figureDisplay : look && textVariants[look],
        trim && "[text-box:trim-start_cap_alphabetic]",
        mono && "font-mono",
        italic && "italic",
        tone && textTones[tone],
        accent && "text-(--text-accent) dark:text-[color-mix(in_oklab,var(--text-accent),white_35%)]",
        className
      )}
      style={accent ? ({ "--text-accent": accent, ...style } as React.CSSProperties) : style}
      {...props}
    />
  )
}

export { Text }
