"use client"

import * as React from "react"
import { cn } from "cn"
import type { PanelImperativeHandle } from "react-resizable-panels"

import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronsUpDownIcon,
  ChevronUpIcon,
  CloseIcon,
  MenuIcon,
  SideSheetIcon,
  XIcon,
  type IconComponent,
} from "@/components/icons"
import { useIsMobile } from "@/hooks/use-mobile"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { BrandMark } from "@/components/ui/brand-mark"
import { Button, buttonVariants } from "@/components/ui/button"
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { NavItem, NavItemTrailing, NavList } from "@/components/ui/nav-item"
import { Popup, PopupContent, PopupGroup, PopupGroupLabel, PopupItem, PopupTrigger } from "@/components/ui/popup"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { ScrollProgress } from "@/components/ui/scroll-progress"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
  useSidebarRailAnchor,
} from "@/components/ui/sidebar"
import { Text } from "@/components/ui/text"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

// App Shell: the frame of an app. Two looks.
// look "strip" (the default): the window on the page colour, a 256 sidebar
// on it with no border or fill, and one panel on --sheet, 12 from the
// window's edges and 24 from the sidebar, its corner the card's: the only
// surface. No header bar. The sidebar: the brand's mark, a Search row that
// opens Command over the nav, the nav rows (Nav Item, look plain) centred
// between the top and the Settings row pinned at the foot. The panel pads
// 40 (16 on a phone). The header (Page Header, look toprow) is pinned to
// the panel's top, the panel's padding above it; the content scrolls under
// it, and a thin rule shows under the row once the content has scrolled
// (none at rest). The content sits in the space under the top row: centred
// both ways while it is shorter than that space, so it grows from the
// centre; taller, it starts 40 under the top row and scrolls. On a phone
// the content starts 24 under the top row and is never centred top to
// bottom. The panel scrolls itself, not the window. Below 768 the
// sidebar hides, the panel runs edge to edge, and a menu button at its top
// left opens the same rows in a Sheet. The right panel sits over the right
// of the page; the takeover covers the shell, as in Rail.
// look "rail": the frame below, kept as it was.
// Rail is built on the Sidebar. At the left the
// Sidebar, collapsible to icons, with the app's brand on top (name and logo,
// the logo on Primary, which the brand layer sets), the nav, and the account
// at the foot (Avatar and name, opening a Menu). In the middle the main
// panel: a 48px bar with the sidebar toggle and the page's name, then an
// optional Page Header and the page, scrolling with ticks. At the right an
// optional panel (details, a booking) that opens and closes, resizable on
// Resizable, its width kept per shell id. Over everything, an optional
// takeover: a focused task that fills the shell.
// Below 1024 the sidebar is a Sheet.
// When pushing the page aside would leave it narrower than 768 (a list's
// columns, a filter row), the right panel sits over the right of the page
// instead, with no dimming; with room, it pushes the page as before.
// On a phone (below 768) the shell takes a phone layout: C, the switcher, by
// default, or A, the drawer, through phoneLayout. C, switcher: the page's
// name is a button (a chevron after it) opening the sections in a Popup,
// with the sidebar's group titles as the list's group labels, then the
// page's one action and the account (a 44 avatar button). A, drawer: a top
// bar with the menu button, the page's name and one action; the menu opens
// the whole sidebar as a sheet. In both the right panel and the takeover
// fill the screen with a Back control, the bars keep clear of the safe
// areas, and every control in the shell's own bars and sheets is at least
// 44 square.
// Since Batch 30: brand.mark, a full mark (an app's own wordmark or lockup)
// drawn as given in the brand's slot, no square: its own width up to the
// slot's, 28 tall at most; the name is read to screen readers, not drawn.
// Folded or on a phone the logo shows if given, else the mark clipped to a
// 28 square from its start. In Strip: contentAlign "top" starts a table or
// a list right under the top row at every height (the gap the scrolling
// case uses); "center", the default, keeps forms and messages centred. An
// aside, a panel docked beside the content inside the Strip panel behind
// one full height thin rule (--size-aside, 360): a head on the top row's
// line (its title, one control), a body that scrolls on its own, a foot
// pinned at the bottom. Below 1024 it opens as a Sheet from the end, from
// an icon button in the top row. foot, a list of rows at the sidebar's foot
// (the account, or a theme switch then the account), 4 apart, each a nav
// row; a row with a menu opens it above. A row's action is one ghost icon
// button at its end, 28 square, with its own hover (the list's gliding one
// steps away while the pointer is on it). On a phone each row shows its
// icon only; the action stays beside it.
// Since Batch 37, the docked aside: its head, body and foot are one export,
// AppShellAsidePanel, which the aside and any review of it share. The body
// is full height: an Empty or an Error State in it sits centred top to
// bottom. aside.width is the content's own width, 280, 360 (the default),
// 480 or 560. The aside's start edge drags (Resizable, as the right panel)
// and lets go on the nearest of the four; double click goes back to the
// content's width, and the arrow keys on the focused edge step between the
// four. A width set by hand is kept per shell id. aside.closable puts Close
// (a ghost icon button) at the end of the head: closing gives the content
// its width back, and a toggle at the end of the top row (Show panel, Hide
// panel) brings it back; Esc inside the aside closes it too, and focus goes
// to the toggle. asideOpen and onAsideOpenChange control it from outside.
// aside.stepper puts "3 of 14" (quiet, mono) and Previous and Next (ghost
// icon buttons, chevrons up and down) before Close. Below 1024 the aside is
// a Sheet, as before.
// Keyboard: a skip link to the main panel comes first; Cmd+B (Ctrl+B) folds
// the sidebar; Esc closes the takeover, else the right panel, and focus goes
// back to what opened it. The shell fills its parent: give it a height (the
// window's, h-svh, in an app).

type AppShellBrand = {
  name: string
  // An icon, drawn on a Brand Mark.
  logo?: React.ReactNode
  // A full mark, drawn as given in place of the logo and the name.
  mark?: React.ReactNode
  detail?: string
}

type AppShellNavItem = {
  label: string
  // Rail shows it; Strip's rows have none.
  icon?: IconComponent
  href?: string
  active?: boolean
  count?: string
  onSelect?: () => void
  // A group title: items with the same group sit under it, in the sidebar
  // and in the phone's switcher, in the order they come.
  group?: string
}

// A row at Strip's sidebar foot: a nav row, or with menu a row opening it above.
// action puts one icon button at the row's end (a theme switch beside the
// account), its own Tab stop after the row.
type AppShellFootRow = AppShellNavItem & { menu?: React.ReactNode; action?: AppShellAction }

// The docked aside's widths, from the narrowest; 360 is the default.
const asideWidths = [280, 360, 480, 560] as const

type AppShellAsideWidth = (typeof asideWidths)[number]

// Steps through the records the aside shows: "3 of 14", then Previous and Next.
type AppShellAsideStepper = {
  label: string
  previousLabel: string
  nextLabel: string
  onPrevious?: () => void
  onNext?: () => void
}

// Strip's docked panel beside the content.
type AppShellAside = {
  title: string
  // One control at the end of the head (a Segmented Control, a menu's trigger).
  control?: React.ReactNode
  // Pinned at the bottom (a message field and its send button).
  foot?: React.ReactNode
  children: React.ReactNode
  // The content's own width; 360 unless set.
  width?: AppShellAsideWidth
  // "3 of 14" with Previous and Next, before Close.
  stepper?: AppShellAsideStepper
  // Close at the end of the head, and a toggle in the top row to bring it back.
  closable?: boolean
}

type AppShellAccount = { name: string; detail?: string; initials: string; menu: React.ReactNode }

type AppShellAction = { label: string; icon: IconComponent; onClick: () => void }

type AppShellPhoneLayout = {
  // The switcher unless set.
  layout?: "drawer" | "switcher"
  // The page's one action, in the phone's top bar. The Page Header's own
  // actions then stay off the phone page, so it is not there twice.
  action?: AppShellAction
}

type AppShellPanel = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  children: React.ReactNode
}

type AppShellTakeover = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  actions?: React.ReactNode
  children: React.ReactNode
}

const panelWidthKey = (id: string) => `antonio:app-shell:${id}:panel`
const asideWidthKey = (id: string) => `antonio:app-shell:${id}:aside`

// The aside's width set by hand, if any.
function readAsideWidth(id: string): AppShellAsideWidth | null {
  try {
    const stored = Number(window.localStorage.getItem(asideWidthKey(id)))
    return asideWidths.find((width) => width === stored) ?? null
  } catch {
    return null
  }
}

function keepAsideWidth(id: string, width: AppShellAsideWidth | null) {
  try {
    if (width === null) window.localStorage.removeItem(asideWidthKey(id))
    else window.localStorage.setItem(asideWidthKey(id), String(width))
  } catch {}
}

const noStore = () => () => {}

function nearestAsideWidth(width: number): AppShellAsideWidth {
  return asideWidths.reduce<AppShellAsideWidth>((best, each) => (Math.abs(each - width) < Math.abs(best - width) ? each : best), 360)
}

// The docked aside's parts: the head on the top row's line (its title, one
// control, the stepper, Close), a full height body that scrolls on its own
// (a thin rule under the head once scrolled; an Empty or Error State in it
// centred top to bottom), and a foot pinned at the bottom. It fills its
// box; width sets one of the four widths on it, for a review outside a shell.
function AppShellAsidePanel({
  aside,
  titleId,
  width,
  onClose,
  className,
}: {
  aside: AppShellAside
  titleId?: string
  width?: AppShellAsideWidth
  onClose?: () => void
  className?: string
}) {
  const [scrolled, setScrolled] = React.useState(false)
  const { stepper } = aside
  return (
    <div
      data-slot="app-shell-aside-panel"
      data-width={width}
      style={width ? { width } : undefined}
      className={cn("flex h-full min-h-0 min-w-0 flex-col", width && "shrink-0", className)}
    >
      <div
        data-slot="app-shell-aside-head"
        data-scrolled={scrolled || undefined}
        className="shrink-0 border-b border-transparent px-6 pt-10 pb-3.75 transition-colors duration-quick ease-even data-scrolled:border-border motion-reduce:transition-none"
      >
        <div className="@container/aside-head flex h-7 items-center gap-3">
          <h2 id={titleId} className="min-w-0 flex-1 truncate text-sm font-medium">
            {aside.title}
          </h2>
          {aside.control}
          {stepper && (
            <div data-slot="app-shell-aside-stepper" className="flex shrink-0 items-center gap-2">
              {/* At 280 the count is read, not drawn, so the title keeps its room. */}
              <Text variant="quiet" mono className="whitespace-nowrap @max-3xs/aside-head:sr-only">
                {stepper.label}
              </Text>
              <div className="flex items-center">
                <Button variant="ghost" size="icon" aria-label={stepper.previousLabel} onClick={stepper.onPrevious}>
                  <ChevronUpIcon />
                </Button>
                <Button variant="ghost" size="icon" aria-label={stepper.nextLabel} onClick={stepper.onNext}>
                  <ChevronDownIcon />
                </Button>
              </div>
            </div>
          )}
          {aside.closable && (
            <Button variant="ghost" size="icon" aria-label="Close panel" onClick={onClose}>
              <CloseIcon />
            </Button>
          )}
        </div>
      </div>
      <ScrollProgress
        className="min-h-0 flex-1"
        onScrollCapture={(event) => {
          const target = event.target
          if (target instanceof HTMLElement && target.dataset.slot === "scroll-progress-viewport") setScrolled(target.scrollTop > 0)
        }}
      >
        <div
          data-slot="app-shell-aside-body"
          className="flex min-h-full flex-col px-6 pt-6 pb-6 *:data-[slot=empty]:my-auto *:data-[slot=error-state]:my-auto"
        >
          {aside.children}
        </div>
      </ScrollProgress>
      {aside.foot && (
        <div data-slot="app-shell-aside-foot" className="shrink-0 px-6 pt-3 pb-10">
          {aside.foot}
        </div>
      )}
    </div>
  )
}

// The page keeps at least this much width beside a pushing right panel.
const pageRoom = 768

function readPanelWidth(id: string) {
  if (typeof window === "undefined") return 360
  try {
    const stored = Number(window.localStorage.getItem(panelWidthKey(id)))
    return stored >= 280 ? stored : 360
  } catch {
    return 360
  }
}

// A full mark (brand.mark): drawn as given, its own width up to the slot's
// and 28 tall at most. Compact (folded, a phone) it is clipped to a 28
// square from its start. The name is its label; it is not drawn twice.
function AppShellFullMark({ brand, compact }: { brand: AppShellBrand; compact?: boolean }) {
  return (
    <span
      role="img"
      aria-label={brand.name}
      data-slot="app-shell-mark"
      className={cn(
        "flex h-7 shrink-0 items-center overflow-hidden [&>img]:h-full [&>img]:w-auto [&>svg]:h-full [&>svg]:w-auto",
        compact ? "w-7 [&>*]:max-w-none" : "max-w-full min-w-0 [&>*]:max-h-full [&>*]:max-w-full"
      )}
    >
      {brand.mark}
    </span>
  )
}

// The brand row: the Sidebar's large button, not a control: the logo on a
// Brand Mark in the icon column, then the name where the nav labels start.
function AppShellBrandRow({ brand, phone }: { brand: AppShellBrand; phone?: boolean }) {
  const { state, isMobile } = useSidebar()
  const compact = phone || (state === "collapsed" && !isMobile)
  if (brand.mark && (!compact || !brand.logo))
    return (
      <SidebarMenuButton size="lg" render={<div />}>
        <AppShellFullMark brand={brand} compact={compact} />
      </SidebarMenuButton>
    )
  return (
    <SidebarMenuButton size="lg" render={<div />}>
      <BrandMark>{brand.logo}</BrandMark>
      <span className="flex min-w-0 flex-col">
        <span className="truncate font-medium">{brand.name}</span>
        {brand.detail && <span className="truncate text-xs text-muted-foreground">{brand.detail}</span>}
      </span>
    </SidebarMenuButton>
  )
}

// Nav items are Nav items; folded to icons each keeps its icon in the column
// and shows its name in a tooltip on the right of the icon's square.
function AppShellNavRow({ item, folded, tall }: { item: AppShellNavItem; folded: boolean; tall?: boolean }) {
  const { setOpenMobile } = useSidebar()
  const anchor = useSidebarRailAnchor()
  const { label: name, icon: Icon, href = "#", active, count, onSelect } = item
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <NavItem
            href={href}
            active={active}
            aria-label={folded ? name : undefined}
            className={tall ? "h-11" : undefined}
            onClick={(event) => {
              if (onSelect) {
                event.preventDefault()
                onSelect()
                setOpenMobile(false)
              }
            }}
          />
        }
      >
        {Icon && <Icon />}
        <span className="truncate">{name}</span>
        {count && <NavItemTrailing>{count}</NavItemTrailing>}
      </TooltipTrigger>
      <TooltipContent side="right" anchor={anchor} hidden={!folded}>
        {name}
      </TooltipContent>
    </Tooltip>
  )
}

// The nav in its groups, in order: a run of items with the same group (or
// none) is one group.
function navGroups(items: AppShellNavItem[]) {
  const groups: { title?: string; items: AppShellNavItem[] }[] = []
  for (const item of items) {
    const last = groups.at(-1)
    if (last && last.title === item.group) last.items.push(item)
    else groups.push({ title: item.group, items: [item] })
  }
  return groups
}

function AppShellNavList({ items, label, tall }: { items: AppShellNavItem[]; label: string; tall?: boolean }) {
  const { state, isMobile } = useSidebar()
  const folded = state === "collapsed" && !isMobile
  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <nav aria-label={label}>
          {navGroups(items).map((group, index) => (
            <React.Fragment key={group.title ?? index}>
              {group.title && <SidebarGroupLabel className={cn(index > 0 && "mt-2")}>{group.title}</SidebarGroupLabel>}
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.label}>
                    <AppShellNavRow item={item} folded={folded} tall={tall} />
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </React.Fragment>
          ))}
        </nav>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}

// The account at the foot: the Sidebar's large button with the Avatar in
// the icon column, name and a detail, opening a Menu above. Folded, its name
// shows in a tooltip.
function AppShellAccountMenu({ account }: { account: AppShellAccount }) {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<SidebarMenuButton size="lg" aria-label={`Account: ${account.name}`} tooltip={account.name} />}
          >
            <Avatar className="size-8 shrink-0">
              <AvatarFallback>{account.initials}</AvatarFallback>
            </Avatar>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate font-medium">{account.name}</span>
              {account.detail && <span className="truncate text-xs text-muted-foreground">{account.detail}</span>}
            </span>
            <ChevronsUpDownIcon className="text-muted-foreground" />
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" align="start" className="w-56">
            {account.menu}
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

// Go to a section: its own handler, or its address.
function goTo(item: AppShellNavItem | undefined) {
  if (!item) return
  if (item.onSelect) item.onSelect()
  else if (item.href) window.location.assign(item.href)
}

// The account's Menu from a 44 avatar button, for the phone's top bar.
function PhoneAccountButton({ account }: { account: AppShellAccount }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon" className="size-11 rounded-full" aria-label={`Account: ${account.name}`} />}
      >
        <Avatar className="size-8">
          <AvatarFallback>{account.initials}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="bottom" align="end" className="w-56">
        {account.menu}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// The phone's top bar, below the top safe area.
function PhoneBar({
  layout,
  title,
  action,
  nav,
  account,
}: {
  layout: "drawer" | "switcher"
  title?: React.ReactNode
  action?: AppShellAction
  nav: AppShellNavItem[]
  account?: AppShellAccount
}) {
  const { setOpenMobile } = useSidebar()
  const current = nav.find((item) => item.active)
  return (
    <div data-slot="app-shell-phone-bar" className="shrink-0 border-b border-border pt-[env(safe-area-inset-top)]">
      <div className="flex h-14 items-center gap-1 px-1.5">
        {layout === "drawer" && (
          <Button variant="ghost" size="icon" className="size-11" aria-label="Open menu" onClick={() => setOpenMobile(true)}>
            <MenuIcon />
          </Button>
        )}
        {layout === "switcher" ? (
          <div className="min-w-0 flex-1">
            <Popup value={current?.label ?? null} onValueChange={(value) => goTo(nav.find((item) => item.label === value))}>
              <PopupTrigger look="button" aria-label={`Section: ${current?.label ?? ""}`} className="h-11 max-w-full">
                {title}
              </PopupTrigger>
              <PopupContent className="min-w-56">
                {navGroups(nav).map((group, index) =>
                  group.title ? (
                    <PopupGroup key={group.title}>
                      <PopupGroupLabel>{group.title}</PopupGroupLabel>
                      {group.items.map(({ label, icon: Icon }) => (
                        <PopupItem key={label} value={label} className="min-h-11">
                          {Icon && <Icon />}
                          {label}
                        </PopupItem>
                      ))}
                    </PopupGroup>
                  ) : (
                    <React.Fragment key={index}>
                      {group.items.map(({ label, icon: Icon }) => (
                        <PopupItem key={label} value={label} className="min-h-11">
                          {Icon && <Icon />}
                          {label}
                        </PopupItem>
                      ))}
                    </React.Fragment>
                  )
                )}
              </PopupContent>
            </Popup>
          </div>
        ) : (
          <span className="min-w-0 flex-1 truncate pl-1 text-sm font-medium">{title}</span>
        )}
        {action && (
          <Button variant="ghost" size="icon" className="size-11" aria-label={action.label} onClick={action.onClick}>
            <action.icon />
          </Button>
        )}
        {layout === "switcher" && account && <PhoneAccountButton account={account} />}
      </div>
    </div>
  )
}

// On a phone the right panel and the takeover fill the screen, with Back.
function PhoneScreenBar({
  onBack,
  backLabel,
  children,
  backRef,
}: {
  onBack: () => void
  backLabel: string
  children: React.ReactNode
  backRef?: React.Ref<HTMLButtonElement>
}) {
  return (
    <div className="shrink-0 border-b border-border pt-[env(safe-area-inset-top)]">
      <div className="flex h-14 items-center gap-1 px-1.5 [&_[data-slot=button]]:min-h-11">
        <Button ref={backRef} variant="ghost" className="h-11 gap-1 pr-3 pl-2" aria-label={backLabel} onClick={onBack}>
          <ChevronLeftIcon />
          Back
        </Button>
        {children}
      </div>
    </div>
  )
}

// The right panel's own head: title, description and Close.
function PanelHead({
  title,
  description,
  onClose,
  headingRef,
}: {
  title: string
  description?: string
  onClose: () => void
  headingRef?: React.Ref<HTMLHeadingElement>
}) {
  return (
    <div className="flex shrink-0 items-start gap-3 border-b border-border px-5 py-3">
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <h2 ref={headingRef} tabIndex={-1} className="truncate text-sm font-medium outline-none">
          {title}
        </h2>
        {description && <p className="truncate text-sm text-muted-foreground">{description}</p>}
      </div>
      <Button variant="ghost" size="icon-sm" aria-label="Close panel" onClick={onClose}>
        <XIcon />
      </Button>
    </div>
  )
}

// Strip: one nav row, no icon, its count as plain text at the end.
function StripNavRow({ item, onPicked }: { item: AppShellNavItem; onPicked?: () => void }) {
  const { label, href = "#", active, count, onSelect } = item
  return (
    <NavItem
      look="plain"
      href={href}
      active={active}
      onClick={(event) => {
        if (onSelect) {
          event.preventDefault()
          onSelect()
        }
        onPicked?.()
      }}
    >
      <span className="truncate">{label}</span>
      {count && <NavItemTrailing>{count}</NavItemTrailing>}
    </NavItem>
  )
}

// Strip: a row at the sidebar's foot, a nav row's height and hover. With a
// menu it opens the menu above. Compact (a phone) it shows its icon only.
// With an action, its icon button follows the row on the same line.
function StripFootRow({ row, compact, onPicked }: { row: AppShellFootRow; compact?: boolean; onPicked?: () => void }) {
  const { action } = row
  if (!action) return <StripFootRowItem row={row} compact={compact} onPicked={onPicked} />
  // While the action is hovered or keyboard focused, the row's own label and
  // icon dim to 50 percent, so it is clear the click goes to the button.
  return (
    <div
      data-slot="app-shell-foot-row"
      className={cn(
        "flex min-w-0 items-center gap-1",
        "[&_[data-slot=nav-item]>*]:transition-opacity [&_[data-slot=nav-item]>*]:duration-quick [&_[data-slot=nav-item]>*]:ease-even motion-reduce:[&_[data-slot=nav-item]>*]:transition-none",
        "[@media(hover:hover)]:has-[[data-foot-action]:hover]:[&_[data-slot=nav-item]>*]:opacity-50 has-[[data-foot-action]:focus-visible]:[&_[data-slot=nav-item]>*]:opacity-50"
      )}
    >
      <StripFootRowItem row={row} compact={compact} onPicked={onPicked} />
      <Button
        variant="ghost"
        size="icon"
        data-fluid-skip=""
        data-foot-action=""
        aria-label={action.label}
        onClick={action.onClick}
        className="rounded-md text-muted-foreground hover:bg-sidebar-hover"
      >
        <action.icon />
      </Button>
    </div>
  )
}

function StripFootRowItem({ row, compact, onPicked }: { row: AppShellFootRow; compact?: boolean; onPicked?: () => void }) {
  const { label, icon: Icon, count, menu } = row
  const iconOnly = compact && Icon
  const inner = (
    <>
      {iconOnly ? <Icon /> : <span className="truncate">{label}</span>}
      {count && !iconOnly && <NavItemTrailing>{count}</NavItemTrailing>}
    </>
  )
  if (!menu) {
    if (!iconOnly) return <StripNavRow item={row} onPicked={onPicked} />
    return (
      <NavItem
        look="plain"
        href={row.href ?? "#"}
        active={row.active}
        aria-label={label}
        className="[&_svg]:size-4"
        onClick={(event) => {
          if (row.onSelect) {
            event.preventDefault()
            row.onSelect()
          }
          onPicked?.()
        }}
      >
        {inner}
      </NavItem>
    )
  }
  return (
    <DropdownMenu>
      {/* Keeps the row's slot, so the list's one hover glides to it too. */}
      <DropdownMenuTrigger
        data-slot="nav-item"
        render={<NavItem look="plain" render={<button type="button" />} aria-label={iconOnly ? label : undefined} className="[&_svg]:size-4" />}
      >
        {inner}
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="start" className="w-56">
        {menu}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// Strip's sidebar: the mark and Search on top, the nav, Settings at the
// foot. The top and foot groups share the height left over, so the nav
// sits in the middle.
function StripSidebar({
  brand,
  nav,
  navLabel,
  settings,
  foot,
  compact,
  onSearch,
  onPicked,
}: {
  brand: AppShellBrand
  nav: AppShellNavItem[]
  navLabel: string
  settings?: AppShellNavItem
  foot?: AppShellFootRow[]
  compact?: boolean
  onSearch: () => void
  onPicked?: () => void
}) {
  return (
    <div data-slot="app-shell-strip-sidebar" className="flex h-full min-h-0 flex-col">
      <div className="flex flex-1 basis-0 flex-col gap-2.5">
        <div className="flex h-7 items-center px-2.5">
          {brand.mark && (!compact || !brand.logo) ? (
            <AppShellFullMark brand={brand} compact={compact} />
          ) : (
            <BrandMark size="sm" look="plain" role="img" aria-label={brand.name}>
              {brand.logo}
            </BrandMark>
          )}
        </div>
        <NavList hover="sidebar">
          <NavItem look="plain" render={<button type="button" />} aria-haspopup="dialog" onClick={onSearch}>
            Search
          </NavItem>
        </NavList>
      </div>
      <nav aria-label={navLabel} className="shrink-0 py-6">
        <NavList hover="sidebar">
          {nav.map((item) => (
            <StripNavRow key={item.label} item={item} onPicked={onPicked} />
          ))}
        </NavList>
      </nav>
      <div className="flex flex-1 basis-0 flex-col justify-end">
        {foot && foot.length > 0 ? (
          <NavList hover="sidebar" className="gap-1">
            {foot.map((row) => (
              <StripFootRow key={row.label} row={row} compact={compact} onPicked={onPicked} />
            ))}
          </NavList>
        ) : settings && (
          <NavList hover="sidebar">
            <StripNavRow item={settings} onPicked={onPicked} />
          </NavList>
        )}
      </div>
    </div>
  )
}

// Tab and Shift Tab go round inside a box (the takeover) until it closes.
function trapTab(event: React.KeyboardEvent<HTMLElement>) {
  if (event.key !== "Tab") return
  const box = event.currentTarget
  const stops = [
    ...box.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    ),
  ].filter((element) => !element.closest("[inert]") && element.getClientRects().length > 0)
  if (!stops.length) return
  const first = stops[0]
  const last = stops[stops.length - 1]
  const active = document.activeElement
  if (event.shiftKey && (active === first || active === box)) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && active === last) {
    event.preventDefault()
    first.focus()
  }
}

function AppShell({
  id = "app-shell",
  look = "strip",
  brand,
  nav,
  navLabel = "Main",
  settings,
  foot,
  account,
  title,
  header,
  contentAlign = "center",
  aside,
  panel,
  takeover,
  defaultSidebarOpen = true,
  phoneLayout,
  asideOpen,
  onAsideOpenChange,
  className,
  children,
}: {
  // Keeps the right panel's width between visits.
  id?: string
  // strip, the default, or rail, the icon sidebar that folds.
  look?: "strip" | "rail"
  brand: AppShellBrand
  nav: AppShellNavItem[]
  navLabel?: string
  // Strip: the row pinned at the sidebar's foot.
  settings?: AppShellNavItem
  // Strip: rows at the sidebar's foot, in place of settings (a theme switch, then the account).
  foot?: AppShellFootRow[]
  // Rail: the account at the sidebar's foot.
  account?: AppShellAccount
  // The current page's name in the main bar.
  title?: React.ReactNode
  // A Page Header, above the page.
  header?: React.ReactNode
  // Strip: "center" (the default) centres short content under the top row
  // (forms, messages); "top" starts it right under the row (a table, a list).
  contentAlign?: "center" | "top"
  // Strip: a panel docked beside the content.
  aside?: AppShellAside
  panel?: AppShellPanel
  takeover?: AppShellTakeover
  defaultSidebarOpen?: boolean
  // The phone layout (below 768): the switcher unless set, or the drawer.
  phoneLayout?: AppShellPhoneLayout
  // Strip: whether a closable aside shows; open unless set.
  asideOpen?: boolean
  onAsideOpenChange?: (open: boolean) => void
  className?: string
  children: React.ReactNode
}) {
  const mainId = React.useId()
  const root = React.useRef<HTMLDivElement>(null)
  const panelHeading = React.useRef<HTMLHeadingElement>(null)
  const takeoverRef = React.useRef<HTMLDivElement>(null)
  // What had focus when the panel or the takeover opened, to go back to.
  const panelOpener = React.useRef<HTMLElement | null>(null)
  const takeoverOpener = React.useRef<HTMLElement | null>(null)
  const narrow = useIsMobile()
  // Below 1024 Strip's aside leaves the row and opens as a Sheet.
  const asideNarrow = useIsMobile(1024)
  const asideTitleId = React.useId()
  // Below 1024: the Sheet's own open state.
  const [asideSheetOpen, setAsideSheetOpen] = React.useState(false)
  // From 1024: a closable aside shows unless closed.
  const [asideShownInner, setAsideShownInner] = React.useState(true)
  const asideShown = !aside?.closable || (asideOpen ?? asideShownInner)
  const setAsideShown = React.useCallback(
    (open: boolean) => {
      if (asideOpen === undefined) setAsideShownInner(open)
      onAsideOpenChange?.(open)
    },
    [asideOpen, onAsideOpenChange]
  )
  const asideElement = React.useRef<HTMLElement>(null)
  const asideToggleRef = React.useRef<HTMLButtonElement>(null)
  const asidePanel = React.useRef<PanelImperativeHandle | null>(null)
  const asideDefault = aside?.width ?? 360
  const strip = look === "strip"
  const phone = narrow && !strip ? (phoneLayout?.layout ?? "switcher") : null
  // The right panel fills the screen with Back: on a phone, in either look.
  const panelFull = strip ? narrow : Boolean(phone)
  const [searching, setSearching] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)
  // Strip: the content under the pinned top row has scrolled, so a rule shows under the row.
  const [scrolled, setScrolled] = React.useState(false)
  const phoneBack = React.useRef<HTMLButtonElement>(null)
  const panelOpen = Boolean(panel?.open)
  const takeoverOpen = Boolean(takeover?.open)
  // The width of the page and panel area, to choose push or over.
  const area = React.useRef<HTMLDivElement>(null)
  const [areaWidth, setAreaWidth] = React.useState(0)
  React.useLayoutEffect(() => {
    const element = area.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => setAreaWidth(entry.contentRect.width))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  const panelWidth = readPanelWidth(id)
  const panelOver = areaWidth - panelWidth < pageRoom
  // The takeover stays on screen while it fades out (100, even curve).
  const [takeoverWasOpen, setTakeoverWasOpen] = React.useState(takeoverOpen)
  const [takeoverLeaving, setTakeoverLeaving] = React.useState(false)
  if (takeoverWasOpen !== takeoverOpen) {
    setTakeoverWasOpen(takeoverOpen)
    setTakeoverLeaving(!takeoverOpen)
  }

  // Opening: note the opener and move focus in. Closing: give it back.
  React.useLayoutEffect(() => {
    if (panelOpen) {
      panelOpener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
      if (!narrow) panelHeading.current?.focus({ preventScroll: true })
      else if (panelFull) phoneBack.current?.focus({ preventScroll: true })
    } else if (panelOpener.current) {
      if (panelOpener.current.isConnected) panelOpener.current.focus({ preventScroll: true })
      panelOpener.current = null
    }
    // Only on opening and closing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [panelOpen])

  React.useLayoutEffect(() => {
    if (takeoverOpen) {
      takeoverOpener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
      takeoverRef.current?.focus({ preventScroll: true })
    } else if (takeoverOpener.current) {
      if (takeoverOpener.current.isConnected) takeoverOpener.current.focus({ preventScroll: true })
      takeoverOpener.current = null
    }
  }, [takeoverOpen])

  // Esc inside the shell: the takeover first, then the right panel. A DOM
  // listener, so Esc in a popup (portalled outside the shell) never reaches it.
  const closeTakeover = takeover?.onOpenChange
  const closePanel = panel?.onOpenChange
  const asideClosable = Boolean(aside?.closable) && !asideNarrow && look === "strip"
  React.useEffect(() => {
    const element = root.current
    if (!element) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return
      if (takeoverOpen) {
        event.preventDefault()
        closeTakeover?.(false)
      } else if (panelOpen && (!narrow || panelFull)) {
        event.preventDefault()
        closePanel?.(false)
      } else if (asideClosable && asideShown && event.target instanceof Node && asideElement.current?.contains(event.target)) {
        event.preventDefault()
        setAsideShown(false)
      }
    }
    element.addEventListener("keydown", onKeyDown)
    return () => element.removeEventListener("keydown", onKeyDown)
  }, [takeoverOpen, panelOpen, narrow, panelFull, closeTakeover, closePanel, asideClosable, asideShown, setAsideShown])

  // Closing the aside: focus left with it goes to the top row's toggle.
  const asideWasShown = React.useRef(asideShown)
  React.useLayoutEffect(() => {
    if (asideWasShown.current && !asideShown) {
      const active = document.activeElement
      if (!active || active === document.body || !active.isConnected) asideToggleRef.current?.focus({ preventScroll: true })
    }
    asideWasShown.current = asideShown
  }, [asideShown])

  // The aside's width: one set by hand for this shell, else the content's own.
  const asideDocked = Boolean(aside) && !asideNarrow && look === "strip" && asideShown
  // A panel added again (shown after Close) starts at it; one already in
  // place moves to it when the content changes. Not before hydration, so the
  // first paint matches the server's.
  const hydrated = React.useSyncExternalStore(noStore, () => true, () => false)
  const asideStart = hydrated ? (readAsideWidth(id) ?? asideDefault) : asideDefault
  React.useEffect(() => {
    if (!asideDocked) return
    try {
      asidePanel.current?.resize(readAsideWidth(id) ?? asideDefault)
    } catch {
      // Not registered with its group yet: it started at that width anyway.
    }
  }, [asideDocked, id, asideDefault])

  // The edge: lets go on the nearest of the four widths, double click goes
  // back to the content's width, arrow keys step between the four. A window
  // listener in capture runs before Resizable's own (8 a press, no snap).
  React.useEffect(() => {
    if (!asideDocked) return
    const edge = root.current?.querySelector<HTMLElement>("[data-aside-edge]")
    const panelApi = asidePanel.current
    if (!edge || !panelApi) return
    const set = (width: AppShellAsideWidth | null) => {
      keepAsideWidth(id, width)
      panelApi.resize(width ?? asideDefault)
    }
    // A press within the edge's hit area (wider than its line) starts
    // Resizable's drag, which marks the edge first.
    let dragging = false
    const onPointerDown = () => {
      dragging = edge.hasAttribute("data-dragging")
    }
    const onPointerUp = () => {
      if (!dragging) return
      dragging = false
      set(nearestAsideWidth(panelApi.getSize().inPixels))
    }
    const onDoubleClick = () => set(null)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.target !== edge || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return
      event.preventDefault()
      event.stopImmediatePropagation()
      const at = asideWidths.indexOf(nearestAsideWidth(panelApi.getSize().inPixels))
      // The edge is the aside's start: left makes it wider.
      const next = asideWidths[Math.min(asideWidths.length - 1, Math.max(0, at + (event.key === "ArrowLeft" ? 1 : -1)))]
      set(next)
    }
    window.addEventListener("pointerdown", onPointerDown, true)
    window.addEventListener("pointerup", onPointerUp)
    window.addEventListener("pointercancel", onPointerUp)
    edge.addEventListener("dblclick", onDoubleClick)
    window.addEventListener("keydown", onKeyDown, true)
    return () => {
      window.removeEventListener("pointerdown", onPointerDown, true)
      window.removeEventListener("pointerup", onPointerUp)
      window.removeEventListener("pointercancel", onPointerUp)
      edge.removeEventListener("dblclick", onDoubleClick)
      window.removeEventListener("keydown", onKeyDown, true)
    }
  }, [asideDocked, id, asideDefault])

  const page = (
    <ScrollProgress className="h-full">
      <div
        className={cn(
          "flex min-h-full flex-col gap-6 p-6 md:p-8",
          phone && phoneLayout?.action && "[&_[data-slot=page-header-actions]]:hidden"
        )}
      >
        {header}
        {children}
      </div>
    </ScrollProgress>
  )

  const panelBody = panel && (
    <>
      <PanelHead
        title={panel.title}
        description={panel.description}
        onClose={() => panel.onOpenChange(false)}
        headingRef={panelHeading}
      />
      <ScrollProgress className="min-h-0 flex-1">
        <div className="p-5">{panel.children}</div>
      </ScrollProgress>
    </>
  )

  const skipLink = (
      <a
          href={`#${mainId}`}
          onClick={(event) => {
            event.preventDefault()
            document.getElementById(mainId)?.focus()
          }}
          className={cn(
            buttonVariants({ variant: "outline" }),
            "pointer-events-none absolute top-2 left-2 z-40 opacity-0 transition-opacity duration-quick ease-drum focus-visible:pointer-events-auto focus-visible:opacity-100"
          )}
        >
          Skip to main content
        </a>
  )

  const overlays = (
    <>
      {panel && panelFull && panelOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={panel.title}
          data-slot="app-shell-phone-panel"
          className="absolute inset-0 z-20 flex flex-col bg-background animate-in fade-in-0 duration-quick ease-drum"
        >
          <PhoneScreenBar onBack={() => panel.onOpenChange(false)} backLabel={`Back from ${panel.title}`} backRef={phoneBack}>
            <div className="flex min-w-0 flex-1 flex-col pl-1">
              <h2 className="truncate text-sm font-medium">{panel.title}</h2>
              {panel.description && <p className="truncate text-xs text-muted-foreground">{panel.description}</p>}
            </div>
          </PhoneScreenBar>
          <ScrollProgress className="min-h-0 flex-1">
            <div className="p-5 pb-[calc(--spacing(5)+env(safe-area-inset-bottom))]">{panel.children}</div>
          </ScrollProgress>
        </div>
      )}

      {takeover && (takeoverOpen || takeoverLeaving) && (
        <div
          ref={takeoverRef}
          role="dialog"
          aria-modal="true"
          aria-label={takeover.title}
          tabIndex={-1}
          inert={!takeoverOpen}
          data-slot="app-shell-takeover"
          onKeyDown={trapTab}
          data-leaving={takeoverOpen ? undefined : ""}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget && !takeoverOpen) setTakeoverLeaving(false)
          }}
          className="absolute inset-0 z-30 flex flex-col bg-background outline-none animate-in fade-in-0 duration-quick ease-drum data-leaving:animate-out data-leaving:fade-out-0 data-leaving:duration-overlay data-leaving:ease-even"
        >
          {narrow ? (
            <PhoneScreenBar onBack={() => takeover.onOpenChange(false)} backLabel={`Back from ${takeover.title}`}>
              <h2 className="min-w-0 flex-1 truncate pl-1 text-sm font-medium">{takeover.title}</h2>
              {takeover.actions && <div className="flex items-center gap-2 pr-1.5">{takeover.actions}</div>}
            </PhoneScreenBar>
          ) : (
            <div className="flex h-12 shrink-0 items-center gap-2 border-b border-border px-3">
              <Button variant="ghost" size="icon-sm" aria-label={`Close ${takeover.title}`} onClick={() => takeover.onOpenChange(false)}>
                <XIcon />
              </Button>
              <Separator orientation="vertical" className="my-auto h-4" />
              <h2 className="truncate pl-1 text-sm font-medium">{takeover.title}</h2>
              {takeover.actions && <div className="ml-auto flex items-center gap-2">{takeover.actions}</div>}
            </div>
          )}
          <ScrollProgress className="min-h-0 flex-1">
            <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-6 md:p-10">{takeover.children}</div>
          </ScrollProgress>
        </div>
      )}
    </>
  )

  if (strip) {
    const rows = { brand, nav, navLabel, settings, foot, onSearch: () => setSearching(true) }
    // The aside sits in the row from 1024; narrower, an icon button opens it as a Sheet.
    const docked = Boolean(aside) && !asideNarrow
    const asideButton = aside && asideNarrow && (
      <Button
        variant="ghost"
        size="icon"
        className={narrow ? "size-11" : undefined}
        aria-label={`Open ${aside.title}`}
        onClick={() => setAsideSheetOpen(true)}
      >
        <SideSheetIcon />
      </Button>
    )
    // From 1024, a closable aside's toggle at the end of the top row.
    const asideToggle = docked && aside?.closable && (
      <Button
        ref={asideToggleRef}
        variant="ghost"
        size="icon"
        aria-label={asideShown ? "Hide panel" : "Show panel"}
        aria-expanded={asideShown}
        onClick={() => setAsideShown(!asideShown)}
      >
        <SideSheetIcon />
      </Button>
    )
    const main = (
      <main
        id={mainId}
        tabIndex={-1}
        className={cn("flex flex-1 flex-col outline-none", docked ? "h-full min-w-0" : "min-h-0")}
      >
        {(narrow || header || asideButton || asideToggle) && (
          <div
            data-slot="app-shell-top"
            data-scrolled={scrolled || undefined}
            className="shrink-0 border-b border-transparent px-4 pt-4 pb-2.75 transition-colors duration-quick ease-even data-scrolled:border-border motion-reduce:transition-none md:px-10 md:pt-10 md:pb-3.75"
          >
            {narrow &&
              (asideButton ? (
                <div className="-mx-2.5 -mt-1.5 mb-2.5 flex items-center justify-between">
                  <Button variant="ghost" size="icon" className="size-11" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
                    <MenuIcon />
                  </Button>
                  {asideButton}
                </div>
              ) : (
                <Button
                  variant="ghost"
                  size="icon"
                  className="-mt-1.5 -ml-2.5 mb-2.5 flex size-11"
                  aria-label="Open menu"
                  onClick={() => setMenuOpen(true)}
                >
                  <MenuIcon />
                </Button>
              ))}
            {(asideButton || asideToggle) && !narrow ? (
              <div className="flex items-center gap-3">
                <div className="min-w-0 flex-1">{header}</div>
                {asideButton}
                {asideToggle}
              </div>
            ) : (
              header
            )}
          </div>
        )}
        <ScrollProgress
          className="min-h-0 flex-1"
          onScrollCapture={(event) => {
            const target = event.target
            if (target instanceof HTMLElement && target.dataset.slot === "scroll-progress-viewport")
              setScrolled(target.scrollTop > 0)
          }}
        >
          <div
            className={cn(
              "flex min-h-full flex-col px-4 pb-[calc(--spacing(4)+env(safe-area-inset-bottom))] md:px-10 md:pb-10",
              narrow || header ? "pt-3 md:pt-6" : "pt-4 md:pt-10"
            )}
          >
            <div
              data-slot="app-shell-content"
              data-align={contentAlign}
              className={cn("flex w-full min-w-0 flex-col gap-2.5", contentAlign === "center" && "md:my-auto")}
            >
              {children}
            </div>
          </div>
        </ScrollProgress>
      </main>
    )
    const go = (item: AppShellNavItem) => {
      setSearching(false)
      goTo(item)
    }
    return (
      <div
        ref={root}
        data-slot="app-shell"
        data-look="strip"
        className={cn(
          "relative isolate flex h-full w-full overflow-hidden bg-background",
          narrow ? "pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)]" : "gap-6 p-3",
          className
        )}
      >
        {skipLink}
        <div inert={takeoverOpen || (panelFull && panelOpen)} className="contents">
          {!narrow && (
            <div className="h-full w-64 shrink-0">
              <StripSidebar {...rows} />
            </div>
          )}
          <div
            data-slot="app-shell-panel"
            className={cn(
              "relative flex min-w-0 flex-1 overflow-hidden bg-sheet",
              docked ? "flex-row" : "flex-col",
              !narrow && "rounded-xl border border-border"
            )}
          >
            {docked && aside ? (
              <ResizablePanelGroup orientation="horizontal" className="min-w-0 flex-1">
                <ResizablePanel id="main" minSize={320}>
                  {main}
                </ResizablePanel>
                {asideShown && (
                  <>
                    <ResizableHandle data-aside-edge="" aria-label="Panel width" />
                    <ResizablePanel
                      id="aside"
                      panelRef={asidePanel}
                      defaultSize={asideStart}
                      minSize={asideWidths[0]}
                      maxSize={asideWidths[asideWidths.length - 1]}
                      groupResizeBehavior="preserve-pixel-size"
                    >
                      <aside ref={asideElement} aria-labelledby={asideTitleId} data-slot="app-shell-aside" className="flex h-full flex-col">
                        <AppShellAsidePanel aside={aside} titleId={asideTitleId} onClose={() => setAsideShown(false)} />
                      </aside>
                    </ResizablePanel>
                  </>
                )}
              </ResizablePanelGroup>
            ) : (
              main
            )}
            {panel && panelOpen && !narrow && (
              <aside
                aria-label={panel.title}
                style={{ width: `min(${panelWidth}px, 60%)` }}
                className="absolute inset-y-0 right-0 z-10 flex flex-col border-l border-border bg-sheet shadow-paper"
              >
                {panelBody}
              </aside>
            )}
          </div>
        </div>

        {narrow && (
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetContent side="left" className="w-72 p-3 pt-[calc(--spacing(3)+env(safe-area-inset-top))]">
              <SheetHeader className="sr-only">
                <SheetTitle>{brand.name}</SheetTitle>
                <SheetDescription>{navLabel}</SheetDescription>
              </SheetHeader>
              <StripSidebar {...rows} compact onPicked={() => setMenuOpen(false)} />
            </SheetContent>
          </Sheet>
        )}

        {aside && asideNarrow && (
          <Sheet open={asideSheetOpen} onOpenChange={setAsideSheetOpen}>
            <SheetContent
              side="right"
              className="gap-0 p-0 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] data-[side=right]:w-(--size-aside) data-[side=right]:max-w-full"
            >
              <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border pr-12 pl-4">
                <SheetTitle className="min-w-0 flex-1 truncate text-sm font-medium">{aside.title}</SheetTitle>
                {aside.control}
              </div>
              <SheetDescription className="sr-only">{aside.title}</SheetDescription>
              <ScrollProgress className="min-h-0 flex-1">
                <div className="p-4">{aside.children}</div>
              </ScrollProgress>
              {aside.foot && <div className="shrink-0 p-4">{aside.foot}</div>}
            </SheetContent>
          </Sheet>
        )}

        <CommandDialog open={searching} onOpenChange={setSearching} title="Search" description={`Go to a part of ${brand.name}`}>
          <Command>
            <CommandInput placeholder="Go to" />
            <CommandList>
              <CommandEmpty>Nothing matches that.</CommandEmpty>
              <CommandGroup heading="Go to">
                {[...nav, ...(settings ? [settings] : [])].map((item) => (
                  <CommandItem key={item.label} value={item.label} onSelect={() => go(item)}>
                    {item.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>

        {overlays}
      </div>
    )
  }

  return (
    <div ref={root} data-slot="app-shell" data-phone-layout={phone ?? undefined}
      className={cn(
        "relative isolate flex h-full w-full overflow-hidden bg-background",
        phone && "pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)]",
        className
      )}
    >
      {skipLink}
      <SidebarProvider
        defaultOpen={defaultSidebarOpen}
        mobileBreakpoint={1024}
        inert={takeoverOpen || Boolean(phone && panelOpen)}
        className="h-full min-h-0"
      >
        {(!phone || phone === "drawer") && (
          <Sidebar collapsible="icon" className="absolute h-full">
            <SidebarHeader>
              <AppShellBrandRow brand={brand} phone={narrow} />
            </SidebarHeader>
            <SidebarContent>
              <AppShellNavList items={nav} label={navLabel} tall={phone === "drawer"} />
            </SidebarContent>
            {account && (
              <SidebarFooter>
                <AppShellAccountMenu account={account} />
              </SidebarFooter>
            )}
            <SidebarRail />
          </Sidebar>
        )}

        <div className="flex min-w-0 flex-1 flex-col">
          {phone ? (
            <PhoneBar layout={phone} title={title} action={phoneLayout?.action} nav={nav} account={account} />
          ) : (
            <div className="flex h-12 shrink-0 items-center gap-2 border-b border-border px-3">
              <SidebarTrigger />
              {title && (
                <>
                  <Separator orientation="vertical" className="my-auto h-4" />
                  <span className="truncate pl-1 text-sm font-medium">{title}</span>
                </>
              )}
            </div>
          )}
          <div ref={area} className="relative min-h-0 flex-1">
            {/* The page stays mounted while the panel comes and goes. */}
            <ResizablePanelGroup id={`${id}-panels`} orientation="horizontal">
              <ResizablePanel id="main" minSize={320}>
                <main id={mainId} tabIndex={-1} className="h-full outline-none">
                  {page}
                </main>
              </ResizablePanel>
              {panel && panelOpen && !narrow && !panelOver && (
                <>
                  <ResizableHandle />
                  <ResizablePanel
                    id="panel"
                    defaultSize={readPanelWidth(id)}
                    minSize={280}
                    maxSize="60%"
                    groupResizeBehavior="preserve-pixel-size"
                    onResize={(size) => {
                      try {
                        window.localStorage.setItem(panelWidthKey(id), String(Math.round(size.inPixels)))
                      } catch {}
                    }}
                  >
                    <aside aria-label={panel.title} className="flex h-full flex-col bg-background">
                      {panelBody}
                    </aside>
                  </ResizablePanel>
                </>
              )}
            </ResizablePanelGroup>
            {panel && panelOpen && !narrow && panelOver && (
              <aside
                aria-label={panel.title}
                style={{ width: `min(${panelWidth}px, 60%)` }}
                className="absolute inset-y-0 right-0 z-10 flex flex-col border-l border-border bg-background shadow-paper"
              >
                {panelBody}
              </aside>
            )}
          </div>
        </div>
      </SidebarProvider>

      {overlays}
    </div>
  )
}

export { AppShell, AppShellAsidePanel }
export type {
  AppShellAction,
  AppShellAsideStepper,
  AppShellAsideWidth,
  AppShellBrand,
  AppShellNavItem,
  AppShellAccount,
  AppShellAside,
  AppShellFootRow,
  AppShellPanel,
  AppShellPhoneLayout,
  AppShellTakeover,
}
