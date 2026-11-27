"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "cn"

// Nav item: a link in a side list, the row the Library sidebar uses. 28px
// tall, 10px sides, 13px text. The current page gets aria-current and the
// selected fill in weight 500. Not a shadcn piece.
// A leading icon goes first as a child; NavItemTrailing holds a count or a
// short text at the end. NavItemChildren nests rows under a parent, their
// text lined up with the parent's text.
// Inside a Sidebar, hover takes the sidebar's own hover fill, since the
// muted fill is the sidebar's background in Day.
function NavItem({
  render,
  active = false,
  className,
  ...props
}: useRender.ComponentProps<"a"> & { active?: boolean }) {
  return useRender({
    defaultTagName: "a",
    render,
    props: mergeProps<"a">(
      {
        "aria-current": active ? "page" : undefined,
        className: cn(
          "group/nav-item flex h-7 w-full min-w-0 items-center gap-2.5 rounded-md px-2.5 text-sm text-foreground transition-colors duration-quick hover:bg-muted in-data-[slot=sidebar-inner]:hover:bg-sidebar-accent motion-reduce:transition-none",
          "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground",
          "aria-[current=page]:bg-selected aria-[current=page]:font-medium aria-[current=page]:hover:bg-selected aria-[current=page]:[&_svg]:text-foreground in-data-[slot=sidebar-inner]:aria-[current=page]:hover:bg-selected",
          "in-data-[slot=nav-item-children]:pl-9",
          className
        ),
      },
      props
    ),
    state: { slot: "nav-item", active },
  })
}

function NavItemTrailing({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="nav-item-trailing"
      className={cn(
        "ml-auto shrink-0 text-xs font-normal text-muted-foreground tabular-nums",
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

export { NavItem, NavItemTrailing, NavItemChildren }
