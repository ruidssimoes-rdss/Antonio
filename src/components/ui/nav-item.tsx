"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "cn"

import { fluidMark, useFluidHover } from "@/components/ui/use-fluid-hover"

// Nav item: a link in a side list, the row the Library sidebar uses. 28px
// tall, 10px sides, 13px text. The current page gets aria-current and the
// selected fill in weight 500. Not a shadcn piece.
// A leading icon goes first as a child; NavItemTrailing holds a count or a
// short text at the end. NavItemChildren nests rows under a parent, their
// text lined up with the parent's text.
// Hover comes from the list the rows sit in (NavList, or a Sidebar menu):
// António's fluid hover, one highlight gliding from row to row. Inside a
// Sidebar it takes the sidebar's own hover fill, since the muted fill is the
// sidebar's background in Day.
// look "plain" is the row with no icon (App Shell's Strip sidebar, a
// settings section list): quiet grey at rest, the current row on the muted
// fill in weight 500 and the text colour; a NavItemTrailing count at 13.
// Under the list's hover highlight (data-lit, set by the fluid hover) a
// plain row's text and icons lift to the text colour, and an icon row's
// icon does too, over the same 150ms as the highlight.
// look "text" is a link list with no fill at all (Sign in's list): no
// inset, quiet grey, the current row in weight 500 and the text colour, the
// text colour on hover. tone "destructive" sets the text in the red ink
// (Danger zone).
type NavItemLook = "icon" | "plain" | "text"

const looks: Record<NavItemLook, string> = {
  icon: cn(
    "text-foreground aria-[current=page]:bg-selected",
    "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground aria-[current=page]:[&_svg]:text-foreground data-lit:[&_svg]:text-foreground"
  ),
  plain: "text-muted-foreground aria-[current=page]:bg-muted aria-[current=page]:text-foreground data-lit:text-foreground data-lit:[&_svg]:text-foreground",
  text: "px-0 text-muted-foreground hover:text-foreground aria-[current=page]:text-foreground",
}

function NavItem({
  render,
  active = false,
  look = "icon",
  tone,
  className,
  ...props
}: useRender.ComponentProps<"a"> & { active?: boolean; look?: NavItemLook; tone?: "destructive" }) {
  // A row is one line: text that does not fit ends in an ellipsis.
  if (typeof props.children === "string") props = { ...props, children: <span className="min-w-0 truncate">{props.children}</span> }
  return useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">(
      {
        "aria-current": active ? "page" : undefined,
        className: cn(
          "group/nav-item relative flex h-(--size-row) w-full min-w-0 items-center gap-2.5 rounded-md px-2.5 text-left text-sm transition-colors duration-quick ease-even motion-reduce:transition-none",
          looks[look],
          "aria-[current=page]:font-medium",
          tone === "destructive" && "text-destructive-ink aria-[current=page]:text-destructive-ink hover:text-destructive-ink",
          "in-data-[slot=nav-item-children]:pl-9",
          className
        ),
      },
      props
    ),
    state: { slot: "nav-item", active, look },
  })
}

// A list of Nav items, 2px apart, with one fluid hover for all its rows,
// nested ones included. hover "sidebar" takes the sidebar's darker nav
// hover, for a list on the page colour beside the app panel (Strip).
function NavList({
  className,
  children,
  hover: tint = "muted",
  ...props
}: React.ComponentProps<"div"> & { hover?: "muted" | "sidebar" }) {
  const hover = useFluidHover<HTMLDivElement>({ rows: "[data-slot=nav-item]" })
  return (
    <div ref={hover} data-slot="nav-list" className={cn("relative flex flex-col gap-0.5", className)} {...props}>
      <span aria-hidden="true" data-fluid-mark="hover" className={cn(fluidMark, tint === "sidebar" ? "bg-sidebar-hover" : "bg-muted")} />
      {children}
    </div>
  )
}

function NavItemTrailing({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="nav-item-trailing"
      className={cn(
        "ml-auto shrink-0 text-xs font-normal text-muted-foreground tabular-nums transition-colors duration-quick ease-even group-data-[look=plain]/nav-item:text-sm group-data-lit/nav-item:text-foreground motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function NavItemChildren({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      data-slot="nav-item-children"
      className={cn("flex flex-col gap-0.5", className)}
      {...props}
    />
  )
}

export { NavItem, NavList, NavItemTrailing, NavItemChildren }
