import * as React from "react"
import { cn } from "cn"

// Card: five surfaces by job (default, box, plain, section, paper), slots for the
// rest. One padding on the card itself (20, or 16 for size="sm"), the same
// on all four sides, and the same step between its blocks (media, header,
// content, footer), so everything inside starts on one left edge.
// size="compact" is a low card for one line: 12 above and below, 20 at the
// sides (the landing's wordmark). No band
// behind the title, no strip or rule above the footer. look "plain"
// has no box: no border, no fill and no padding, so a card that
// only tells (a feature, a plan in a grid) sits on the page itself, its
// content on the grid's left edge. Only "default" draws the box, so plain
// and default never look the same. Two slots: CardIcon, a muted tile at the header's end; CardMedia,
// a picture inset inside the padding, its corners at 6.
// look "section" has no box: a part of an app panel, on a thin full width
// rule, the head 16 below it (title at the section step, 15 on 20 in an
// app, at 500, a line under it 4 apart, an action on the title's line), the
// body 16 under the head. A section that holds a framed thing (a Data
// Table) drops its rule: rules divide, boxes contain, never both.
// look "paper": a sheet of paper in the flow, on the surface
// Popover Content uses (the popover fill, its edge and the paper shadow),
// corners 12, padding 20 (a file's page in a preview).
// Where it sits decides the default look: a box on a page, a section in an
// app's panel, a dialog, another card, or a reading or focused page (the
// Surfaces note in globals.css). look "box" keeps the box anywhere.
// onSelect and onOpen make the card a record in a grid of cards, as a table
// row is: a click (or Space) selects it, a double click or Enter opens it.
// selected marks the chosen one. It takes focus, hovers in muted and shows
// selected as a state on the card itself (see the selected look below).
function Card({
  className,
  size = "default",
  look = "default",
  selected,
  onSelect,
  onOpen,
  onClick,
  onDoubleClick,
  onKeyDown,
  ...props
}: Omit<React.ComponentProps<"div">, "onSelect"> & {
  size?: "default" | "sm" | "compact"
  look?: "default" | "box" | "plain" | "section" | "paper"
  selected?: boolean
  onSelect?: () => void
  onOpen?: () => void
}) {
  const interactive = Boolean(onSelect || onOpen)
  return (
    <div
      data-slot="card"
      data-size={size}
      data-look={look}
      data-selectable={interactive ? "" : undefined}
      data-selected={selected ? "" : undefined}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-pressed={interactive ? Boolean(selected) : undefined}
      {...(interactive
        ? {
            onClick: (event: React.MouseEvent<HTMLDivElement>) => {
              onSelect?.()
              onClick?.(event)
            },
            onDoubleClick: (event: React.MouseEvent<HTMLDivElement>) => {
              onOpen?.()
              onDoubleClick?.(event)
            },
            onKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => {
              if (event.target === event.currentTarget) {
                if (event.key === "Enter") {
                  event.preventDefault()
                  if (onOpen) onOpen()
                  else onSelect?.()
                } else if (event.key === " ") {
                  event.preventDefault()
                  onSelect?.()
                }
              }
              onKeyDown?.(event)
            },
          }
        : { onClick, onDoubleClick, onKeyDown })}
      className={cn(
        "group/card flex flex-col gap-(--card-spacing) rounded-xl bg-card p-(--card-spacing) text-[length:var(--text-copy)] leading-(--text-copy--line-height) text-card-foreground ring-1 ring-(--keep-edge,var(--raised-edge)) [--card-spacing:--spacing(5)] data-[size=sm]:[--card-spacing:--spacing(4)] data-[size=compact]:py-3",
        look === "default" && !interactive ? "[overflow:var(--box-clip,hidden)]" : "overflow-hidden",
        (look === "default" || look === "box") && "shadow-(--raised-shadow)",
        look === "default" && !interactive && SURFACED,
        look === "plain" && "overflow-visible rounded-none bg-transparent p-0 ring-0",
        look === "section" && "overflow-visible rounded-none border-t border-border bg-transparent p-0 pt-4 ring-0 [--card-spacing:--spacing(4)] data-[size=sm]:[--card-spacing:--spacing(4)]",
        look === "section" && "has-[[data-slot=data-table]]:border-t-0 has-[[data-slot=data-table]]:pt-0 [&_[data-slot=card-title]]:text-[length:var(--text-section)] [&_[data-slot=card-title]]:leading-(--text-section--line-height) [&_[data-slot=card-title]]:tracking-(--text-section--letter-spacing)",
        look === "paper" && "border border-popover-border bg-popover text-popover-foreground shadow-paper ring-0",
        interactive && SELECTABLE,
        className
      )}
      {...props}
    />
  )
}

// The default look answers the surface it sits on (globals.css, Surfaces). On
// a page it is the box. In a panel, an overlay, another card, or a reading or
// focused page, the surface takes the box away and it is a section. A card
// that is chosen or opened, and look "box", keep the box everywhere.
const SURFACED =
  "gap-(--box-gap,var(--card-spacing)) rounded-(--box-radius,var(--radius-xl)) border-t-(length:--box-rule,0px) bg-(--box-fill,var(--card)) px-(--box-pad,var(--card-spacing)) pt-(--box-top,var(--card-spacing)) pb-(--box-pad,var(--card-spacing)) ring-(--box-edge,var(--raised-edge)) has-[>[data-slot=card-content]>:is([data-slot=data-table],[data-bordered])]:border-t-0 has-[>[data-slot=card-content]>:is([data-slot=data-table],[data-bordered])]:pt-(--box-flush,var(--card-spacing)) [[data-slot=page-sections]>&:first-child]:border-t-0 [[data-slot=page-sections]>&:first-child]:pt-(--box-flush,var(--card-spacing)) [&_[data-slot=card-title]]:text-[length:var(--box-title,var(--text-copy))] [&_[data-slot=card-title]]:leading-(--box-title-line,var(--text-copy--line-height)) [&_[data-slot=card-title]]:tracking-(--box-title-tracking,0)"

// The selected look: the hover fill kept, and the edge one grey up. The full
// selected fill is for a row; over a whole card it is too heavy. Hover is the
// page's muted; focus is the ring, as every control.
const SELECTABLE =
  "cursor-default transition-colors duration-quick outline-none select-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 data-[selected]:bg-accent data-[selected]:ring-foreground/25 motion-reduce:transition-none"

// The header: title, then its description a tight step under it, in the
// first column. CardIcon and CardAction take columns at the end, top aligned.
// The description runs under the action, beside the icon, which spans both
// rows; the second row takes any height the icon adds, so the step between
// title and description stays tight.
function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min grid-cols-[minmax(0,1fr)] items-start gap-x-4 gap-y-1 has-data-[slot=card-description]:grid-rows-[auto_1fr]",
        "has-data-[slot=card-action]:grid-cols-[minmax(0,1fr)_auto] has-data-[slot=card-icon]:grid-cols-[minmax(0,1fr)_auto] has-data-[slot=card-icon]:has-data-[slot=card-action]:grid-cols-[minmax(0,1fr)_auto_auto]",
        className
      )}
      {...props}
    />
  )
}

// A Badge in the title row (a plan's Popular) keeps the row at the title's
// 16 line: the 20 badge reaches 2 above and below it.
function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn("col-start-1 row-start-1 min-w-0 text-pretty text-[length:var(--text-copy)] leading-(--text-copy--line-height) font-medium *:data-[slot=badge]:-my-0.5", className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("col-[1/-1] row-start-2 text-muted-foreground group-has-data-[slot=card-icon]/card-header:col-[1/2]", className)}
      {...props}
    />
  )
}

// The header action: the last column, on the title's line. A 28 control is
// centred on the 16 title line, so the title to description step stays tight.
function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn("relative col-start-[-2] row-start-1 -my-1.5 flex items-center justify-self-end pointer-coarse:my-0 pointer-coarse:h-4", className)}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={className} {...props} />
}

// The footer: a row inside the padding. Text buttons share the row's width;
// an icon button (one with an aria-label, as every icon only button has)
// keeps its square. The order is the consumer's.
function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center gap-1.5 *:not-[[aria-label]]:flex-1", className)}
      {...props}
    />
  )
}

// The icon slot: a 44 tile on the muted fill at the header's end, top
// aligned with the title, the 16 icon centred. Put it in CardHeader; it is
// decoration beside the title.
function CardIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="card-icon"
      aria-hidden="true"
      className={cn(
        "col-start-2 row-[1/-1] flex size-11 shrink-0 items-center justify-center rounded-md bg-muted text-foreground [&_svg]:size-4",
        className
      )}
      {...props}
    />
  )
}

// The media slot: a picture inset inside the card's padding, the content's
// full width, corners at 6. Put it first in Card, before CardHeader; size
// the picture inside it (about 112 tall). Until a picture covers it (or with
// an icon in place of one) it shows the muted fill, an icon in the muted
// text colour.
function CardMedia({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-media"
      className={cn("overflow-hidden rounded-md bg-muted text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Card,
  CardIcon,
  CardMedia,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
