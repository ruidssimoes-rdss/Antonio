import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "cn"
import { asChild, type AsChild } from "@/components/ui/as-child"
import { ChevronDownIcon, ChevronRightIcon, MoreHorizontalIcon } from "@/components/icons"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

function Breadcrumb({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      aria-label="breadcrumb"
      data-slot="breadcrumb"
      className={cn(className)}
      {...props}
    />
  )
}

function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        "flex flex-wrap items-center gap-1.5 text-sm wrap-break-word text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  )
}

function BreadcrumbLink({ className, ...rest }: AsChild<useRender.ComponentProps<"a">>) {
  const { render, ...props } = asChild(rest)
  return useRender({
    defaultTagName: "a",
    props: mergeProps<"a">(
      {
        className: cn("transition-colors hover:text-foreground", className),
      },
      props
    ),
    render,
    state: {
      slot: "breadcrumb-link",
    },
  })
}

function BreadcrumbPage({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn("font-normal text-foreground", className)}
      {...props}
    />
  )
}

function BreadcrumbSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn("[&>svg]:size-3.5", className)}
      {...props}
    >
      {children ?? (
        <ChevronRightIcon />
      )}
    </li>
  )
}

function BreadcrumbEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn(
        "flex size-5 items-center justify-center [&>svg]:size-4",
        className
      )}
      {...props}
    >
      <MoreHorizontalIcon
      />
      <span className="sr-only">More</span>
    </span>
  )
}

// The first part of an app page's trail (App Shell's breadcrumb, in the
// top strip): the
// section's name in the text colour, then "/" 12 after it in quiet grey.
// With the list's 12 the switcher sits right after the "/" (Batch 30: no
// fixed width any more, so the switcher follows the section's name).
function BreadcrumbSection({ className, children, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-section"
      className={cn("inline-flex shrink-0 items-center gap-3 text-foreground", className)}
      {...props}
    >
      {/* A name that does not fit ends in an ellipsis; the "/" always shows. */}
      {typeof children === "string" ? <span className="min-w-0 truncate">{children}</span> : children}
      <span role="presentation" aria-hidden="true" className="shrink-0 text-muted-foreground">
        /
      </span>
    </li>
  )
}

// The current view as a switcher: a quiet control on the muted fill (28
// tall, 8 at the sides, the control corner, 13 quiet text, a 16 chevron at
// its end) that opens a Dropdown Menu of the section's views, aligned to its
// start. Put the views in it as the menu's rows: a Dropdown Menu Radio Group
// with the current one checked.
function BreadcrumbSwitcher({
  label,
  children,
  className,
  ...props
}: Omit<React.ComponentProps<typeof DropdownMenuTrigger>, "children"> & {
  label: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <li data-slot="breadcrumb-item" className="inline-flex min-w-0 items-center">
      <DropdownMenu>
        <DropdownMenuTrigger
          data-slot="breadcrumb-switcher"
          className={cn(
            "inline-flex h-7 min-w-0 items-center gap-1 rounded-md bg-muted px-2 text-sm text-muted-foreground transition-colors duration-quick ease-even outline-none select-none hover:bg-tint-muted data-popup-open:bg-tint-muted motion-reduce:transition-none",
            className
          )}
          {...props}
        >
          <span className="truncate">{label}</span>
          <ChevronDownIcon className="size-4 shrink-0" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">{children}</DropdownMenuContent>
      </DropdownMenu>
    </li>
  )
}

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
  BreadcrumbSection,
  BreadcrumbSwitcher,
}
