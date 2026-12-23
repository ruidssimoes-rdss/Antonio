"use client"

import * as React from "react"
import { cn } from "cn"

import { MoreHorizontalIcon, type IconComponent } from "@/components/icons"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

// Page Header: an optional Breadcrumb, the page title, a subtitle and the
// page's actions. It is a size container, so it answers its own width, not
// the window's: below 448px the secondary actions fold into a More menu and
// only the primary action stays on screen; below 384px (a phone) the title
// row stacks too, title and subtitle above, the actions under them.

// size "section" heads a part of a page instead: its title is an h2 in the
// body size, weight 500. align "center" centres the title, subtitle and
// actions, for the head of a section on a site; the row then always stacks.
// look "toprow" is the app panel's first row (App Shell's Strip), 28 tall:
// a Search Input 236 wide truly centred (three columns, the outer two
// equal) and PageHeaderActions at the end. The page's trail goes in App
// Shell's breadcrumb, in the top strip, not here. (A Breadcrumb put in it
// still sits at the start, styled as the strip's.)
// Below 672 of its own width the search drops to a second row, full width.
type PageHeaderSize = "page" | "section"
const PageHeaderSizeContext = React.createContext<PageHeaderSize>("page")

const toprow = cn(
  "grid min-h-7 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2.5 @2xl/page-header:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]",
  "*:data-[slot=breadcrumb]:col-start-1 *:data-[slot=breadcrumb]:row-start-1 *:data-[slot=breadcrumb]:min-w-0",
  "*:data-[slot=search-input]:col-span-2 *:data-[slot=search-input]:row-start-2 *:data-[slot=search-input]:w-full",
  "@2xl/page-header:*:data-[slot=search-input]:col-span-1 @2xl/page-header:*:data-[slot=search-input]:col-start-2 @2xl/page-header:*:data-[slot=search-input]:row-start-1 @2xl/page-header:*:data-[slot=search-input]:w-59",
  "*:data-[slot=page-header-actions]:col-start-2 *:data-[slot=page-header-actions]:row-start-1 *:data-[slot=page-header-actions]:justify-self-end @2xl/page-header:*:data-[slot=page-header-actions]:col-start-3",
  "[&_[data-slot=breadcrumb-list]]:flex-nowrap [&_[data-slot=breadcrumb-list]]:gap-3 [&_[data-slot=breadcrumb-list]]:text-foreground [&_[data-slot=breadcrumb-item]]:min-w-0 [&_[data-slot=breadcrumb-page]]:truncate [&_[data-slot=breadcrumb-page]]:text-muted-foreground [&_[data-slot=breadcrumb-separator]]:text-muted-foreground"
)

function PageHeader({
  className,
  size = "page",
  align = "start",
  look = "default",
  children,
  ...props
}: React.ComponentProps<"header"> & { size?: PageHeaderSize; align?: "start" | "center"; look?: "default" | "toprow" }) {
  if (look === "toprow")
    return (
      <header
        data-slot="page-header"
        data-look="toprow"
        className={cn("group/page-header @container/page-header w-full min-w-0", className)}
        {...props}
      >
        <div data-slot="page-header-toprow" className={toprow}>
          {children}
        </div>
      </header>
    )
  return (
    <PageHeaderSizeContext.Provider value={size}>
      <header
        data-slot="page-header"
        data-size={size}
        data-align={align}
        className={cn(
          "group/page-header @container/page-header flex w-full min-w-0 flex-col gap-3",
          align === "center" && "items-center text-center",
          className
        )}
        {...props}
      >
        {children}
      </header>
    </PageHeaderSizeContext.Provider>
  )
}

// The title row: title and subtitle on the start side, actions on the end.
function PageHeaderRow({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="page-header-row"
      className={cn(
        "flex min-w-0 flex-col items-start gap-3 @sm/page-header:flex-row @sm/page-header:justify-between @sm/page-header:gap-4",
        "group-data-[align=center]/page-header:items-center group-data-[align=center]/page-header:@sm/page-header:flex-col group-data-[align=center]/page-header:@sm/page-header:gap-3",
        className
      )}
      {...props}
    />
  )
}

function PageHeaderContent({ className, ...props }: React.ComponentProps<"div">) {
  const section = React.useContext(PageHeaderSizeContext) === "section"
  return <div data-slot="page-header-content" className={cn("flex min-w-0 flex-col", section ? "gap-1" : "gap-(--title-gap,--spacing(1))", className)} {...props} />
}

// level sets the heading's tag where the size's own (h1, or h2 for a
// section) is wrong: a site's page has one h1, and each section under it an
// h2 at the page size. size "heading" is the title under an eyebrow: the
// heading step, 20 on 28 (24 on 32 on a site), weight 500 (spelled out,
// since the class merger reads a named text step as a colour). size
// "display" (added) is the one title at the top of a site's page, a hero:
// the display step, 32 on 36 in an app and 36 on 40 on a site, at the
// display weight, and it wraps (balanced) instead of ending in an ellipsis.
// Only a hero takes display; a section's head takes the section step.
// size "hero" is the title under a full bleed picture: the hero step, 56
// on 60, from 768px, and the display step below that.
// wrap lets any other size run to more lines (a two-tone section heading on
// a site's page) instead of ending in an ellipsis.
function PageHeaderTitle({
  className,
  level,
  size = "default",
  wrap = false,
  ...props
}: React.ComponentProps<"h1"> & { level?: 1 | 2 | 3; size?: "default" | "heading" | "display" | "hero"; wrap?: boolean }) {
  const section = React.useContext(PageHeaderSizeContext) === "section"
  const Heading = level ? (`h${level}` as const) : section ? "h2" : "h1"
  return (
    <Heading
      data-slot="page-header-title"
      data-size={size === "heading" || size === "display" || size === "hero" ? size : undefined}
      className={cn(
        "text-foreground",
        size === "display" || size === "hero" ? "weight-display" : size === "heading" || section ? "font-medium" : "font-(--title-weight,500)",
        size === "display" || size === "hero" ? "text-balance" : wrap ? "text-pretty" : size === "heading" || section ? "truncate" : "overflow-hidden text-balance text-ellipsis whitespace-(--title-wrap,nowrap)",
        // Display type is trimmed to its cap height and baseline, so the gap
        // above and below it is the gap you see, and hangs its left side
        // bearing (0.03em) so its first letter lines up with the body under it.
        (size === "display" || size === "hero") && "-ms-[0.03em] [text-box:trim-both_cap_alphabetic]",
        size === "hero" && "md:text-[length:var(--text-hero)] md:leading-(--text-hero--line-height) md:tracking-(--text-hero--letter-spacing)",
        size === "display" || size === "hero"
          ? "text-[length:var(--text-display)] leading-(--text-display--line-height) tracking-(--text-display--letter-spacing)"
          : size === "heading"
          ? "text-[length:var(--text-heading)] leading-(--text-heading--line-height) tracking-(--text-heading--letter-spacing)"
          : section
            ? "text-[length:var(--text-section)] leading-(--text-section--line-height) tracking-(--text-section--letter-spacing)"
            : "text-[length:var(--text-page-title)] leading-(--text-page-title--line-height) tracking-(--text-page-title--letter-spacing)",
        className
      )}
      {...props}
    />
  )
}

function PageHeaderDescription({ className, ...props }: React.ComponentProps<"p">) {
  const section = React.useContext(PageHeaderSizeContext) === "section"
  return (
    <p
      data-slot="page-header-description"
      className={cn("text-muted-foreground", section ? "text-sm" : "text-[length:var(--text-subtitle,var(--text-sm))] leading-(--text-subtitle--line-height,16px)", className)}
      {...props}
    />
  )
}

type PageHeaderAction = {
  label: string
  onClick?: () => void
  icon?: IconComponent
  variant?: "destructive"
  // Added: shown but not yet available (Approve while figures differ).
  disabled?: boolean
}

// Secondary actions sit before the primary one, as in a Card footer. When
// the header is narrow they move into the More menu, in the same order.
// more (added) lives in the More menu at every width, after the secondary
// ones when those fold in; a destructive one goes last, after a rule.
function PageHeaderActions({
  primary,
  secondary = [],
  more = [],
  className,
}: {
  primary?: PageHeaderAction
  secondary?: PageHeaderAction[]
  more?: PageHeaderAction[]
  className?: string
}) {
  const menu = (actions: PageHeaderAction[]) => {
    const plain = actions.filter((action) => action.variant !== "destructive")
    const destructive = actions.filter((action) => action.variant === "destructive")
    return (
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" size="icon" aria-label="More actions" />}>
          <MoreHorizontalIcon />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          {plain.map((action) => (
            <DropdownMenuItem key={action.label} disabled={action.disabled} onClick={action.onClick}>
              {action.icon && <action.icon />}
              {action.label}
            </DropdownMenuItem>
          ))}
          {plain.length > 0 && destructive.length > 0 && <DropdownMenuSeparator />}
          {destructive.map((action) => (
            <DropdownMenuItem key={action.label} variant="destructive" onClick={action.onClick}>
              {action.icon && <action.icon />}
              {action.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    )
  }
  return (
    <div data-slot="page-header-actions" className={cn("flex shrink-0 items-center gap-2", className)}>
      {(secondary.length > 0 || more.length > 0) && (
        <>
          <div className="hidden items-center gap-2 @md/page-header:flex">
            {secondary.map((action) => (
              <Button
                key={action.label}
                variant={action.variant === "destructive" ? "destructive" : "outline"}
                disabled={action.disabled}
                onClick={action.onClick}
              >
                {action.icon && <action.icon data-icon="inline-start" />}
                {action.label}
              </Button>
            ))}
            {more.length > 0 && menu(more)}
          </div>
          <div className="@md/page-header:hidden">{menu([...secondary, ...more])}</div>
        </>
      )}
      {primary && (
        <Button disabled={primary.disabled} onClick={primary.onClick}>
          {primary.icon && <primary.icon data-icon="inline-start" />}
          {primary.label}
        </Button>
      )}
    </div>
  )
}

export {
  PageHeader,
  PageHeaderRow,
  PageHeaderContent,
  PageHeaderTitle,
  PageHeaderDescription,
  PageHeaderActions,
  type PageHeaderAction,
}
