import * as React from "react"
import { cn } from "cn"

import { BrandMark } from "@/components/ui/brand-mark"

// Card. Two looks: "default", the title in its grey pill and a footer on a
// rule; "plain", the border and the content only (no title pill, no footer
// rule). Two slots, with either look: CardIcon, a tinted square before the
// title (Brand Mark's size, on the Primary-tinted fill); CardMedia, a picture
// on the card's top edge, 6 in with corners at 6, so it stays concentric
// with the card's 12.
function Card({
  className,
  size = "default",
  look = "default",
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "sm"; look?: "default" | "plain" }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      data-look={look}
      className={cn(
        "group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl bg-card py-(--card-spacing) text-sm text-card-foreground ring-1 ring-foreground/10 [--card-spacing:--spacing(4)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 has-[>[data-slot=card-media]:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-2 rounded-t-xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-action]:*:data-[slot=card-title]:pr-10 has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)",
        // With an icon: the icon in its own column, beside the title and description.
        "has-data-[slot=card-icon]:grid-cols-[auto_1fr] has-data-[slot=card-icon]:items-center has-data-[slot=card-icon]:gap-x-2.5 has-data-[slot=card-icon]:has-data-[slot=card-action]:grid-cols-[auto_1fr_auto]",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        // Title pill: grey, 28px, spans the header row; CardAction sits on its end.
        "col-span-full row-start-1 block h-7 truncate rounded-md bg-muted px-2.5 text-sm leading-7 font-medium group-has-data-[slot=card-icon]/card-header:col-[2/-1]",
        // Plain: no pill, the title is text.
        "group-data-[look=plain]/card:h-auto group-data-[look=plain]/card:bg-transparent group-data-[look=plain]/card:px-0 group-data-[look=plain]/card:leading-4",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn(
        "px-2.5 text-sm text-muted-foreground group-has-data-[slot=card-icon]/card-header:col-[2/-1] group-data-[look=plain]/card:px-0",
        className
      )}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "relative col-start-2 row-start-1 flex h-7 items-center justify-self-end pr-0.5 group-has-data-[slot=card-icon]/card-header:col-start-3",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn(
        "pr-(--card-spacing) pl-[calc(var(--card-spacing)+--spacing(2.5))] group-data-[look=plain]/card:pl-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center gap-1.5 rounded-b-xl border-t bg-muted/50 p-(--card-spacing) group-data-[look=plain]/card:border-t-0 group-data-[look=plain]/card:bg-transparent group-data-[look=plain]/card:pt-0",
        className
      )}
      {...props}
    />
  )
}

// The icon slot: a tinted square before the title, the icon inside it. Put
// it first in CardHeader; it is decoration beside the title.
function CardIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <BrandMark
      data-slot="card-icon"
      aria-hidden="true"
      className={cn("row-[1/-1] self-center bg-bubble-tint text-foreground", className)}
      {...props}
    />
  )
}

// The media slot: a picture on the card's top edge. Put it first in Card,
// before CardHeader; size the picture inside it. Until a picture covers it
// (or with an icon in place of one) it shows the muted fill, an icon in the
// muted text colour.
function CardMedia({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="card-media" className={cn("p-1.5 pb-0", className)} {...props}>
      <div className="overflow-hidden rounded-md bg-muted text-muted-foreground">{children}</div>
    </div>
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
