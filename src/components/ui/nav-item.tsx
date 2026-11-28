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
          "group/nav-item relative flex h-7 w-full min-w-0 items-center gap-2.5 rounded-md px-2.5 text-sm text-foreground transition-colors duration-quick motion-reduce:transition-none",
          "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground",
          "aria-[current=page]:bg-selected aria-[current=page]:font-medium aria-[current=page]:[&_svg]:text-foreground",
          "in-data-[slot=nav-item-children]:pl-9",
          className
        ),
      },
      props
    ),
    state: { slot: "nav-item", active },
  })
}

// A list of Nav items, 2px apart, with one fluid hover for all its rows,
// nested ones included.
function NavList({ className, children, ...props }: React.ComponentProps<"div">) {
  const hover = useFluidHover<HTMLDivElement>({ rows: "[data-slot=nav-item]" })
  return (
    <div ref={hover} data-slot="nav-list" className={cn("relative flex flex-col gap-0.5", className)} {...props}>
      <span aria-hidden="true" data-fluid-mark="hover" className={cn(fluidMark, "bg-muted")} />
      {children}
    </div>
  )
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

export { NavItem, NavList, NavItemTrailing, NavItemChildren }
