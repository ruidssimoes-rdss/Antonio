"use client"

import * as React from "react"
import { cn } from "cn"
import type { PanelImperativeHandle } from "react-resizable-panels"

import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsUpDownIcon,
  ChevronUpIcon,
  CloseIcon,
  LayoutListIcon,
  MenuIcon,
  PanelLeftIcon,
  SearchIcon,
  SideSheetIcon,
  XIcon,
  type IconComponent,
} from "@/components/icons"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { BrandMark } from "@/components/ui/brand-mark"
import { ContextMenu, ContextMenuContent, ContextMenuTrigger } from "@/components/ui/context-menu"
import { Button, buttonVariants } from "@/components/ui/button"
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Kbd } from "@/components/ui/kbd"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { NavItem, NavItemChildren, NavItemTrailing, NavList } from "@/components/ui/nav-item"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Popup, PopupContent, PopupGroup, PopupGroupLabel, PopupItem, PopupTrigger } from "@/components/ui/popup"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { ScrollEdge, ScrollProgress } from "@/components/ui/scroll-progress"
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
import { useMergedRefs } from "@/components/ui/use-genie"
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
// aside.width "half" (added, for a document beside its record): the aside
// opens at half the panel and its edge drags anywhere between 280 and the
// main side's 320, with no snapping and nothing kept; double click goes
// back to half.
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
  // Strip: where the mark goes when clicked (the app's home). Without it the
  // mark is a picture, not a link.
  href?: string
  // Strip: a menu on the mark (Context Menu items), opened by a right click
  // or a long press. A plain click still goes to href.
  menu?: React.ReactNode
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
  /** A mark after the row's name (New, Updated). */
  badge?: React.ReactNode
  /** A section's pages (Strip): the section opens in place to show them, and folded its icon shows them on hover. */
  items?: AppShellNavItem[]
}

// A row at Strip's sidebar foot: a nav row, or with menu a row opening it above.
// action puts one icon button at the row's end (a theme switch beside the
// account), its own Tab stop after the row.
type AppShellFootRow = AppShellNavItem & { menu?: React.ReactNode; action?: AppShellAction; initials?: string }

// The docked aside's widths, from the narrowest; 360 is the default.
const asideWidths = [280, 360, 480, 560] as const

type AppShellAsideWidth = (typeof asideWidths)[number]

// Steps through the records the aside shows: "3 of 14", then Previous and Next.
type AppShellAsideStepper = {
  label: string
  previousLabel: string
  nextLabel: string
  // An end with no handler shows disabled (the first or last row).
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
  // The content's own width; 360 unless set. "half": half the panel, free to drag.
  width?: AppShellAsideWidth | "half"
  // "3 of 14" with Previous and Next, before Close.
  stepper?: AppShellAsideStepper
  // Close at the end of the head, and a toggle in the top row to bring it back.
  closable?: boolean
}

type AppShellAccount = { name: string; detail?: string; initials: string; menu: React.ReactNode }

type AppShellAction = { label: string; icon: IconComponent; onClick: () => void }

// The screen's own block in the sidebar (a course's lessons, a directory).
// Strip: beside the nav, which becomes a column of icons; Rail: under the
// nav. It scrolls on its own once it fills. Folded, a button
// (its icon, its label in a tooltip) opens the same children in a Popover,
// with folded (a few marks) under it.
type AppShellSidebarContent = {
  label: string
  icon?: IconComponent
  children: React.ReactNode
  folded?: React.ReactNode
}

// Every string App Shell puts on screen or in front of a screen reader, in
// English unless set. {title} and {name} are filled in.
const appShellLabels = {
  skipToMain: "Skip to main content",
  openMenu: "Open menu",
  menu: "Menu",
  search: "Search",
  searchDescription: "Go to a part of {name}",
  searchPlaceholder: "Go to",
  searchGroup: "Go to",
  searchEmpty: "Nothing matches that.",
  foldSidebar: "Fold sidebar",
  unfoldSidebar: "Expand sidebar",
  toggleSidebar: "Toggle Sidebar",
  sidebar: "Sidebar",
  sidebarDescription: "Displays the mobile sidebar.",
  back: "Back",
  backFrom: "Back from {title}",
  close: "Close",
  closeTitled: "Close {title}",
  closePanel: "Close panel",
  showPanel: "Show panel",
  hidePanel: "Hide panel",
  openPanel: "Open {title}",
  panelWidth: "Panel width",
  account: "Account: {name}",
  section: "Section: {name}",
  sectionOpen: "{name}, open",
  sectionClosed: "{name}, closed",
  breadcrumb: "Breadcrumb",
}

type AppShellLabels = Record<keyof typeof appShellLabels, string>

const LabelsContext = React.createContext<AppShellLabels>(appShellLabels)

// An app's own link (Next's Link) for the nav's rows, and its own way to go
// to an address (the router's push) for Search; plain links and a full load
// otherwise.
type AppShellLink = React.ComponentType<React.ComponentProps<"a"> & { href: string }>
const RoutingContext = React.createContext<{ link?: AppShellLink; navigate?: (href: string) => void }>({})

function useLinkRender() {
  const { link: Link } = React.useContext(RoutingContext)
  return function linkTo(href?: string) {
    return Link && href && href !== "#" ? <Link href={href} /> : undefined
  }
}

function fill(text: string, values: Record<string, string>) {
  return text.replace(/\{(\w+)\}/g, (whole, key: string) => values[key] ?? whole)
}

type AppShellPhoneLayout = {
  // Rail: the switcher unless set. dock (added, both looks): a bar at the
  // foot with the first four nav items and Menu, which opens the sidebar,
  // its content included, as a Sheet. Strip takes dock or nothing (its
  // menu button at the top).
  layout?: "drawer" | "switcher" | "dock"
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
const foldKey = (id: string) => `antonio:app-shell:${id}:folded`
const foldEvent = "antonio:app-shell-fold"

// Strip's fold, kept per shell. The script runs as the shell's markup
// arrives, so a folded sidebar is folded on the first paint.
// Until the person folds or opens it themselves, the sidebar is folded below
// 1280 and open from there.
const foldedBelow = 1280

function readFold(id: string): "1" | "0" | null {
  try {
    const stored = window.localStorage.getItem(foldKey(id))
    return stored === "1" || stored === "0" ? stored : null
  } catch {
    return null
  }
}

function subscribeFold(onChange: () => void) {
  window.addEventListener(foldEvent, onChange)
  window.addEventListener("storage", onChange)
  return () => {
    window.removeEventListener(foldEvent, onChange)
    window.removeEventListener("storage", onChange)
  }
}

// Room for Scroll Progress's ticks: while the area overflows, its content
// keeps 20 clear on the right, so the ticks never sit on a row's end (a
// count). On the box just inside the scroll area.
const tickGutter = "[[data-overflowing]>&]:pr-5"

// The sidebar's list, measured as the sidebar's markup arrives, so the
// gutter is in place on the first paint. The mark goes on the list's own box
// (Scroll Progress sets its attribute only once it runs) and comes off once
// it has.
const firstGutter = "data-tick-gutter:pr-5"
const gutterScript = `(function(s){if(s)s.querySelectorAll("[data-gutter-list]").forEach(function(l){var v=l.parentElement;if(v.scrollHeight-v.clientHeight>1)l.setAttribute("data-tick-gutter","")})})(document.currentScript&&document.currentScript.parentElement)`

const foldScript = (id: string) =>
  `try{var p=document.currentScript.parentElement,v=localStorage.getItem(${JSON.stringify(foldKey(id))});if(v==="1"||(v!=="0"&&p.offsetWidth<${foldedBelow}))p.setAttribute("data-folded","")}catch(e){}`

// Whether a scroll area's content runs on under its foot (it is not at its
// end), and whether that has been measured once, so the foot's line shows
// at once on arrival and fades only on a change the user makes.
function useRunsOn(viewport: HTMLElement | null) {
  const [runsOn, setRunsOn] = React.useState(false)
  const [settled, setSettled] = React.useState(false)
  React.useEffect(() => {
    if (!viewport) return
    const update = () => setRunsOn(viewport.scrollTop + viewport.clientHeight < viewport.scrollHeight - 1)
    update()
    const frame = window.requestAnimationFrame(() => setSettled(true))
    viewport.addEventListener("scroll", update, { passive: true })
    const observer = new ResizeObserver(update)
    observer.observe(viewport)
    for (const child of viewport.children) observer.observe(child)
    return () => {
      window.cancelAnimationFrame(frame)
      viewport.removeEventListener("scroll", update)
      observer.disconnect()
    }
  }, [viewport])
  return { runsOn, settled }
}

// The line above a pinned foot: a Separator across the panel, shown while
// the content runs on under the foot (as the top row's rule shows once the
// content has scrolled under it). It takes no room.
function FootRule({ runsOn, settled }: { runsOn: boolean; settled: boolean }) {
  return (
    <Separator
      aria-hidden="true"
      data-shown={runsOn || undefined}
      className={cn(
        "absolute inset-x-0 top-0 opacity-0 data-shown:opacity-100",
        settled && "transition-opacity duration-quick ease-even motion-reduce:transition-none"
      )}
    />
  )
}

// A tooltip at the right of a folded row or icon button.
function RailTip({ label, row, children }: { label: string; row?: boolean; children: React.ReactElement }) {
  return (
    <Tooltip>
      <TooltipTrigger {...(row && { "data-slot": "nav-item" })} render={children} />
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  )
}

// The content's button when folded: its icon, its label in a tooltip,
// opening the same children in a Popover at its right.
function FoldedContentButton({ content, render }: { content: AppShellSidebarContent; render?: React.ReactElement }) {
  const Icon = content.icon ?? LayoutListIcon
  return (
    <Popover>
      {render ? (
        <PopoverTrigger render={render}>
          <Icon />
        </PopoverTrigger>
      ) : (
        <RailTip label={content.label}>
          <PopoverTrigger render={<Button variant="ghost" size="icon" aria-label={content.label} />}>
            <Icon />
          </PopoverTrigger>
        </RailTip>
      )}
      <PopoverContent side="right" align="start" aria-label={content.label} className="w-72 gap-0 p-0">
        <div className="px-3 pt-3">
          <Text variant="eyebrow">{content.label}</Text>
        </div>
        <ScrollProgress className="max-h-120">
          <div className={cn("p-3", tickGutter)}>{content.children}</div>
        </ScrollProgress>
      </PopoverContent>
    </Popover>
  )
}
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
  const [viewport, setViewport] = React.useState<HTMLDivElement | null>(null)
  const foot = useRunsOn(aside.foot ? viewport : null)
  const labels = React.useContext(LabelsContext)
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
                <Button variant="ghost" size="icon" aria-label={stepper.previousLabel} onClick={stepper.onPrevious} disabled={!stepper.onPrevious}>
                  <ChevronUpIcon />
                </Button>
                <Button variant="ghost" size="icon" aria-label={stepper.nextLabel} onClick={stepper.onNext} disabled={!stepper.onNext}>
                  <ChevronDownIcon />
                </Button>
              </div>
            </div>
          )}
          {aside.closable && (
            <Button variant="ghost" size="icon" aria-label={labels.closePanel} onClick={onClose}>
              <CloseIcon />
            </Button>
          )}
        </div>
      </div>
      <ScrollProgress
        className="min-h-0 flex-1"
        viewportRef={setViewport}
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
        <div data-slot="app-shell-aside-foot" className="relative shrink-0 px-6 pt-3 pb-10">
          <FootRule {...foot} />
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
  const labels = React.useContext(LabelsContext)
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<SidebarMenuButton size="lg" aria-label={fill(labels.account, { name: account.name })} tooltip={account.name} />}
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
function goTo(item: AppShellNavItem | undefined, navigate?: (href: string) => void) {
  if (!item) return
  if (item.onSelect) item.onSelect()
  else if (item.href) (navigate ?? ((href: string) => window.location.assign(href)))(item.href)
}

// The account's Menu from a 44 avatar button, for the phone's top bar.
function PhoneAccountButton({ account }: { account: AppShellAccount }) {
  const labels = React.useContext(LabelsContext)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon" className="size-11 rounded-full" aria-label={fill(labels.account, { name: account.name })} />}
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
  layout: "drawer" | "switcher" | "dock"
  title?: React.ReactNode
  action?: AppShellAction
  nav: AppShellNavItem[]
  account?: AppShellAccount
}) {
  const { setOpenMobile } = useSidebar()
  const labels = React.useContext(LabelsContext)
  const current = nav.find((item) => item.active)
  return (
    <div data-slot="app-shell-phone-bar" className="shrink-0 border-b border-border pt-[env(safe-area-inset-top)]">
      <div className="flex h-14 items-center gap-1 px-1.5">
        {layout === "drawer" && (
          <Button variant="ghost" size="icon" className="size-11" aria-label={labels.openMenu} onClick={() => setOpenMobile(true)}>
            <MenuIcon />
          </Button>
        )}
        {layout === "switcher" ? (
          <div className="min-w-0 flex-1">
            <Popup value={current?.label ?? null} onValueChange={(value) => goTo(nav.find((item) => item.label === value))}>
              <PopupTrigger look="button" aria-label={fill(labels.section, { name: current?.label ?? "" })} className="h-11 max-w-full">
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
  const labels = React.useContext(LabelsContext)
  return (
    <div className="shrink-0 border-b border-border pt-[env(safe-area-inset-top)]">
      <div className="flex h-14 items-center gap-1 px-1.5 [&_[data-slot=button]]:min-h-11">
        <Button ref={backRef} variant="ghost" className="h-11 gap-1 pr-3 pl-2" aria-label={backLabel} onClick={onBack}>
          <ChevronLeftIcon />
          {labels.back}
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
  const labels = React.useContext(LabelsContext)
  return (
    <div className="flex shrink-0 items-start gap-3 border-b border-border px-5 py-3">
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <h2 ref={headingRef} tabIndex={-1} className="truncate text-sm font-medium outline-none">
          {title}
        </h2>
        {description && <p className="truncate text-sm text-muted-foreground">{description}</p>}
      </div>
      <Button variant="ghost" size="icon-sm" aria-label={labels.closePanel} onClick={onClose}>
        <XIcon />
      </Button>
    </div>
  )
}

// Strip: one nav row, no icon, its count as plain text at the end.
function StripNavRow({ item, onPicked, className }: { item: AppShellNavItem; onPicked?: () => void; className?: string }) {
  const { label, href = "#", active, count, badge, onSelect } = item
  const link = useLinkRender()
  return (
    <NavItem
      look="plain"
      className={className}
      href={href}
      render={link(href)}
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
      {badge && <span className="ml-auto flex shrink-0 items-center">{badge}</span>}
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
  const { label, icon: Icon, count, menu, initials } = row
  const iconOnly = compact && (Icon || initials)
  const inner = (
    <>
      {initials && <RailFace item={row} />}
      {iconOnly ? !initials && Icon && <Icon /> : <span className="truncate">{label}</span>}
      {count && !iconOnly && <NavItemTrailing>{count}</NavItemTrailing>}
    </>
  )
  if (!menu) {
    if (!iconOnly && !initials) return <StripNavRow item={row} onPicked={onPicked} />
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

// Strip's sidebar (since the nav rethink): a tree under the top strip. Each
// nav item is a section; a section with items opens in place, its pages
// indented 12 under it, one section open at a time. Once a page is current
// the other sections go quiet. The nav starts level with the panel's top and
// scrolls on its own; the foot (Settings and the account, or the site's own
// rows) sits at the bottom. On a phone (compact, in the menu's Sheet) the
// mark comes first and the strip's end (a theme switch) sits over the foot.
type StripRows = {
  brand: AppShellBrand
  nav: AppShellNavItem[]
  navLabel: string
  settings?: AppShellNavItem
  foot?: AppShellFootRow[]
  end?: React.ReactNode
}

// The section holding the current page, else the current section itself.
function currentSection(nav: AppShellNavItem[]) {
  return nav.find((item) => item.active || item.items?.some((page) => page.active))
}

function currentPage(nav: AppShellNavItem[]) {
  for (const item of nav) {
    const page = item.items?.find((child) => child.active)
    if (page) return page
  }
  return undefined
}

function StripSectionRow({
  item,
  open,
  quiet,
  onToggle,
  onPicked,
  pagesApart = false,
}: {
  item: AppShellNavItem
  open: boolean
  quiet: boolean
  onToggle: () => void
  onPicked?: () => void
  // The open section's pages are drawn elsewhere (the pinned tree).
  pagesApart?: boolean
}) {
  const labels = React.useContext(LabelsContext)
  const { label, href, active, count, items, onSelect } = item
  const hasPages = Boolean(items && items.length > 0)
  const current = active && !currentPage([item])
  const link = useLinkRender()
  return (
    <>
      <NavItem
        look="plain"
        href={href ?? "#"}
        active={current}
        aria-expanded={hasPages ? open : undefined}
        render={href || !hasPages ? link(href) : <button type="button" />}
        onClick={(event) => {
          if (onSelect) {
            event.preventDefault()
            onSelect()
          }
          if (hasPages) {
            // An open section closes and stays where the reader is. A closed
            // one opens, on the way to its own page when it has one.
            if (open || !href) {
              event.preventDefault()
              onToggle()
              return
            }
            onToggle()
          }
          onPicked?.()
        }}
        className={cn(quiet && !open && "text-muted-foreground/60", open && "text-foreground")}
      >
        <span className="truncate">{label}</span>
        {count && !hasPages && <NavItemTrailing>{count}</NavItemTrailing>}
        {hasPages && (
          <ChevronRightIcon
            aria-hidden="true"
            data-open={open || undefined}
            className="ml-auto size-4 shrink-0 text-muted-foreground/60 transition-transform duration-quick ease-drum data-open:rotate-90 motion-reduce:transition-none"
          />
        )}
        {hasPages && <span className="sr-only">{fill(open ? labels.sectionOpen : labels.sectionClosed, { name: label })}</span>}
      </NavItem>
      {hasPages && open && !pagesApart && (
        <NavItemChildren aria-label={label}>
          {items!.map((page) => (
            <StripNavRow key={page.label} item={page} onPicked={onPicked} className="in-data-[slot=nav-item-children]:pl-5.5" />
          ))}
        </NavItemChildren>
      )}
    </>
  )
}

// Which section the tree holds open. A section opens on its own only when
// one of its pages is current: arriving on a section's own index (from a
// link, Search or the landing) leaves the tree closed, and the index shows
// the pages. Clicking a closed section's row still opens it on the way to
// its index. A page picked elsewhere (Search, a link in the page) opens
// its section.
function useOpenSection(current: AppShellNavItem | undefined) {
  const holding = current && currentPage([current]) ? current.label : undefined
  const [open, setOpen] = React.useState<string | undefined>(holding)
  const [wasHolding, setWasHolding] = React.useState(holding)
  if (wasHolding !== holding) {
    setWasHolding(holding)
    if (holding) setOpen(holding)
  }
  return [open, setOpen] as const
}

// Scrolls a list so its current row sits in the middle, when it is out of
// view (a long section opened on a page far down its list).
function revealCurrent(viewport: HTMLElement | null) {
  const row = viewport?.querySelector<HTMLElement>('[aria-current="page"]')
  if (!viewport || !row) return
  const box = viewport.getBoundingClientRect()
  const { top, bottom, height } = row.getBoundingClientRect()
  // A row under the list's faded edges counts as out of view.
  if (top >= box.top + height && bottom <= box.bottom - height) return
  // A card still growing in is scaled: measure in its own pixels.
  const scale = box.height / viewport.offsetHeight || 1
  viewport.scrollTop += (top + height / 2 - (box.top + box.bottom) / 2) / scale
}

// The flyout's list, once it is laid out.
function revealSoon(viewport: HTMLElement | null) {
  if (viewport) requestAnimationFrame(() => revealCurrent(viewport))
}

function StripTree({ nav, navLabel, onPicked }: { nav: AppShellNavItem[]; navLabel: string; onPicked?: () => void }) {
  const current = currentSection(nav)
  const [open, setOpen] = useOpenSection(current)
  const quiet = Boolean(current)
  return (
    <nav aria-label={navLabel}>
      <NavList hover="sidebar">
        {nav.map((item) => (
          <StripSectionRow
            key={item.label}
            item={item}
            open={open === item.label}
            quiet={quiet && item !== current}
            onToggle={() => setOpen((was) => (was === item.label ? undefined : item.label))}
            onPicked={onPicked}
          />
        ))}
      </NavList>
    </nav>
  )
}

// The tree with its section rows pinned (Rui, 4 Dec): the rows down to the
// open section stay at the top and only the open section's pages scroll, in
// their own scroll area (whose edge ticks App Shell draws on the panel's
// edge). The rows after it follow the pages, and reach the bottom only once
// the pages need to scroll. The scroll area runs 4 past the rows on every
// side, so their focus ring and fills are never cut.
function StripPinnedTree({
  nav,
  navLabel,
  onPicked,
  viewportRef,
}: {
  nav: AppShellNavItem[]
  navLabel: string
  onPicked?: () => void
  viewportRef: (element: HTMLDivElement | null) => void
}) {
  const current = currentSection(nav)
  const [open, setOpen] = useOpenSection(current)
  const quiet = Boolean(current)
  const at = nav.findIndex((item) => item.label === open && item.items?.length)
  const section = at >= 0 ? nav[at] : undefined
  const row = (item: AppShellNavItem) => (
    <StripSectionRow
      key={item.label}
      item={item}
      open={open === item.label}
      quiet={quiet && item !== current}
      pagesApart
      onToggle={() => setOpen((was) => (was === item.label ? undefined : item.label))}
      onPicked={onPicked}
    />
  )
  return (
    <nav aria-label={navLabel} className="flex min-h-0 flex-1 flex-col gap-0.5">
      <NavList hover="sidebar" className="shrink-0">
        {(section ? nav.slice(0, at + 1) : nav).map(row)}
      </NavList>
      {section && (
        <ScrollProgress className="-m-1 min-h-0 flex-initial" viewportRef={viewportRef} ticks={false}>
          <NavList hover="sidebar" className="p-1">
            <NavItemChildren aria-label={section.label}>
              {section.items!.map((page) => (
                <StripNavRow key={page.label} item={page} onPicked={onPicked} className="in-data-[slot=nav-item-children]:pl-5.5" />
              ))}
            </NavItemChildren>
          </NavList>
        </ScrollProgress>
      )}
      {section && at < nav.length - 1 && (
        <NavList hover="sidebar" className="shrink-0">
          {nav.slice(at + 1).map(row)}
        </NavList>
      )}
    </nav>
  )
}

function StripFoot({ foot, settings, compact, onPicked }: { foot?: AppShellFootRow[]; settings?: AppShellNavItem; compact?: boolean; onPicked?: () => void }) {
  const rows: AppShellFootRow[] = foot && foot.length > 0 ? foot : settings ? [settings] : []
  if (rows.length === 0) return null
  return (
    <NavList hover="sidebar">
      {rows.map((row) => (
        <StripFootRow key={row.label} row={row} compact={compact} onPicked={onPicked} />
      ))}
    </NavList>
  )
}

function StripSidebar({
  brand,
  nav,
  navLabel,
  settings,
  foot,
  end,
  compact,
  onPicked,
  onViewport,
}: StripRows & {
  compact?: boolean
  onPicked?: () => void
  // The list's scroll area, for the shell's edge ticks (Rui's frame, 4 Dec):
  // set, the ticks sit on the panel's edge instead of inside the list, and
  // the list keeps its full width.
  onViewport?: (element: HTMLDivElement | null) => void
}) {
  const sidebar = React.useRef<HTMLDivElement>(null)
  // Scroll Progress has measured by now (its effect runs first), so the
  // first paint's gutter mark gives way to its own.
  React.useEffect(() => {
    sidebar.current?.querySelector("[data-tick-gutter]")?.removeAttribute("data-tick-gutter")
  }, [])
  const [viewport, setViewport] = React.useState<HTMLDivElement | null>(null)
  React.useLayoutEffect(() => revealCurrent(viewport), [viewport])
  React.useEffect(() => onViewport?.(viewport), [onViewport, viewport])
  const edge = Boolean(onViewport)
  return (
    <div ref={sidebar} data-slot="app-shell-strip-sidebar" className="flex h-full min-h-0 flex-col gap-6">
      {compact && (
        <div className="flex h-7 shrink-0 items-center px-2.5">
          {brand.mark ? (
            <AppShellFullMark brand={brand} />
          ) : (
            <BrandMark size="sm" look="plain" role="img" aria-label={brand.name}>
              {brand.logo}
            </BrandMark>
          )}
        </div>
      )}
      {edge ? (
        <StripPinnedTree nav={nav} navLabel={navLabel} onPicked={onPicked} viewportRef={setViewport} />
      ) : (
        <ScrollProgress className="min-h-0 flex-1" viewportRef={setViewport}>
          <div data-gutter-list="" suppressHydrationWarning className={cn(tickGutter, firstGutter)}>
            <StripTree nav={nav} navLabel={navLabel} onPicked={onPicked} />
          </div>
        </ScrollProgress>
      )}
      <div className="flex shrink-0 flex-col gap-0.5">
        {compact && end && <div className="flex items-center justify-between pl-2.5">{end}</div>}
        <StripFoot foot={foot} settings={settings} onPicked={onPicked} />
      </div>
      {!compact && <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: gutterScript }} />}
    </div>
  )
}

// A folded row's face: its icon, else the first letter of its name. A foot
// row with initials shows them on a small Avatar.
function RailFace({ item }: { item: AppShellFootRow }) {
  if (item.initials)
    return (
      <Avatar className="size-5">
        <AvatarFallback className="text-tag">{item.initials}</AvatarFallback>
      </Avatar>
    )
  const Icon = item.icon
  return Icon ? <Icon /> : <span aria-hidden="true" className="text-xs font-medium">{item.label.slice(0, 1)}</span>
}

const railRow = "size-7 justify-center px-0 [&_svg]:size-4"

function pick(item: AppShellNavItem) {
  return (event: React.MouseEvent) => {
    if (item.onSelect) {
      event.preventDefault()
      item.onSelect()
    }
  }
}

// A folded section: its icon. A click goes to the section's own page and
// the sidebar stays folded; hovering (or focusing) it opens a card at its
// right with only that section's pages. A section without pages names
// itself in a tooltip.
function RailSection({ item }: { item: AppShellNavItem }) {
  const pages = item.items ?? []
  const current = item.active || pages.some((page) => page.active)
  const link = useLinkRender()
  const to = item.href ?? pages[0]?.href ?? "#"
  const row = (
    <NavItem look="plain" href={to} render={link(to)} active={current} aria-label={item.label} onClick={pick(item)} className={railRow} />
  )
  if (pages.length === 0)
    return (
      <RailTip label={item.label} row>
        {React.cloneElement(row, {}, <RailFace item={item} />)}
      </RailTip>
    )
  return (
    <HoverCard>
      <HoverCardTrigger data-slot="nav-item" delay={120} closeDelay={160} render={row}>
        <RailFace item={item} />
      </HoverCardTrigger>
      <HoverCardContent side="right" align="start" sideOffset={10} alignOffset={0} className="w-56 p-0">
        <div className="flex h-9 items-center justify-between px-3 text-sm font-medium">
          <span className="truncate">{item.label}</span>
          {item.count && <span className="text-xs font-normal text-muted-foreground tabular-nums">{item.count}</span>}
        </div>
        <ScrollProgress className="max-h-120" viewportRef={revealSoon}>
          <div className={cn("px-1 pb-1", tickGutter)}>
            <NavList>
              {pages.map((page) => (
                <StripNavRow key={page.label} item={page} />
              ))}
            </NavList>
          </div>
        </ScrollProgress>
      </HoverCardContent>
    </HoverCard>
  )
}

// Strip folded: one icon wide. The sections as icons, from the panel's top;
// the foot rows as icons (the account as its avatar) at the bottom.
function StripRail({ nav, navLabel, settings, foot }: StripRows) {
  const footRows: AppShellFootRow[] = foot && foot.length > 0 ? foot : settings ? [settings] : []
  return (
    <div data-slot="app-shell-strip-rail" className="flex h-full min-h-0 w-7 flex-col items-center justify-between gap-6">
      <nav aria-label={navLabel} className="min-h-0">
        <NavList hover="sidebar">
          {nav.map((item) => (
            <RailSection key={item.label} item={item} />
          ))}
        </NavList>
      </nav>
      {footRows.length > 0 && (
        <NavList hover="sidebar" className="items-center">
          {footRows.map((row) => (
            <React.Fragment key={row.label}>
              {row.menu ? (
                <DropdownMenu>
                  <RailTip label={row.label} row>
                    <DropdownMenuTrigger
                      render={<NavItem look="plain" render={<button type="button" />} aria-label={row.label} className={railRow} />}
                    >
                      <RailFace item={row} />
                    </DropdownMenuTrigger>
                  </RailTip>
                  <DropdownMenuContent side="right" align="end" className="w-56">
                    {row.menu}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <RailTip label={row.label} row>
                  <NavItem look="plain" href={row.href ?? "#"} active={row.active} aria-label={row.label} onClick={pick(row)} className={railRow}>
                    <RailFace item={row} />
                  </NavItem>
                </RailTip>
              )}
            </React.Fragment>
          ))}
        </NavList>
      )}
    </div>
  )
}

// The strip's mark as a link home: the app's own link (Next's Link on the
// site) when one is given, so it moves without a reload.
function StripHomeLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  const { link: Link } = React.useContext(RoutingContext)
  const className =
    "flex rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
  return Link ? (
    <Link href={href} aria-label={label} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} aria-label={label} className={className}>
      {children}
    </a>
  )
}

// The mark's menu (brand.menu): a right click or a long press on the mark
// opens it where the pointer is; the mark itself is unchanged.
function StripMarkMenu({ menu, children }: { menu: React.ReactNode; children: React.ReactNode }) {
  return (
    <ContextMenu>
      <ContextMenuTrigger data-slot="app-shell-mark-menu" className="flex [-webkit-touch-callout:none]">
        {children}
      </ContextMenuTrigger>
      <ContextMenuContent>{menu}</ContextMenuContent>
    </ContextMenu>
  )
}

// The top strip's Search: a field's face, 240 wide, centred on the panel
// (so it moves with the panel's edge as the sidebar folds), opening Command.
function StripSearch({ onSearch }: { onSearch: () => void }) {
  const labels = React.useContext(LabelsContext)
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={onSearch}
      data-slot="app-shell-search"
      className="flex h-7 w-60 max-w-full items-center gap-2 rounded-md border border-border bg-sheet pr-1 pl-2.5 text-sm text-muted-foreground transition-colors duration-quick ease-even outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
    >
      <SearchIcon className="size-4 shrink-0" />
      <span className="min-w-0 flex-1 truncate text-left text-muted-foreground/60">{labels.search}</span>
      <Kbd className="bg-transparent text-muted-foreground/60">⌘K</Kbd>
    </button>
  )
}

function CrumbLink({ href, onClick, children }: { href: string; onClick: (event: React.MouseEvent) => void; children: React.ReactNode }) {
  const { link: Link } = React.useContext(RoutingContext)
  const className = "underline-offset-4 hover:underline"
  return Link ? (
    <Link href={href} onClick={onClick} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} onClick={onClick} className={className}>
      {children}
    </a>
  )
}

// The breadcrumb: the current section, then the current page. A section
// with its own page links to it.
function StripCrumbs({ nav, breadcrumb }: { nav: AppShellNavItem[]; breadcrumb?: React.ReactNode }) {
  const labels = React.useContext(LabelsContext)
  if (breadcrumb) return <div className="min-w-0 truncate text-sm">{breadcrumb}</div>
  const section = currentSection(nav)
  const page = currentPage(nav)
  if (!section) return null
  return (
    <nav aria-label={labels.breadcrumb} className="min-w-0">
      <ol className="flex min-w-0 items-center gap-1.5 text-sm">
        <li className="min-w-0 truncate text-foreground">
          {page && section.href ? (
            <CrumbLink href={section.href} onClick={pick(section)}>
              {section.label}
            </CrumbLink>
          ) : (
            <span aria-current={page ? undefined : "page"}>{section.label}</span>
          )}
        </li>
        {page && (
          <>
            <li aria-hidden="true" className="text-muted-foreground/60">
              /
            </li>
            <li aria-current="page" className="min-w-0 truncate text-muted-foreground">
              {page.label}
            </li>
          </>
        )}
      </ol>
    </nav>
  )
}

// The phone's dock (added): a bar at the foot with the first four nav
// items, each its icon over its name, then Menu, which opens the sidebar
// as a Sheet. Every target is at least 44 square; it clears the bottom
// safe area.
function PhoneDock({ nav, navLabel, onMenu }: { nav: AppShellNavItem[]; navLabel: string; onMenu: () => void }) {
  const labels = React.useContext(LabelsContext)
  const face = "h-14 min-w-0 flex-1 flex-col gap-1 rounded-md px-1 text-xs [&_svg:not([class*='size-'])]:size-5"
  return (
    <nav
      aria-label={navLabel}
      data-slot="app-shell-dock"
      className="flex shrink-0 gap-1 border-t border-border bg-sheet px-1.5 pb-[env(safe-area-inset-bottom)]"
    >
      {nav.slice(0, 4).map((item) => {
        const Icon = item.icon
        return (
          <a
            key={item.label}
            href={item.href ?? "#"}
            aria-current={item.active ? "page" : undefined}
            onClick={pick(item)}
            data-slot="button"
            className={cn(
              buttonVariants({ variant: "ghost" }),
              face,
              item.active ? "font-medium text-foreground" : "font-normal text-muted-foreground"
            )}
          >
            {Icon && <Icon />}
            <span className="max-w-full truncate">{item.label}</span>
          </a>
        )
      })}
      <Button variant="ghost" aria-haspopup="dialog" onClick={onMenu} className={cn(face, "font-normal text-muted-foreground")}>
        <MenuIcon />
        <span className="max-w-full truncate">{labels.menu}</span>
      </Button>
    </nav>
  )
}

// Rail's dock: Menu opens the Sidebar's own Sheet.
function RailDock({ nav, navLabel }: { nav: AppShellNavItem[]; navLabel: string }) {
  const { setOpenMobile } = useSidebar()
  return <PhoneDock nav={nav} navLabel={navLabel} onMenu={() => setOpenMobile(true)} />
}

// Rail's content (added): open, a group with its label under the nav;
// folded, the Sidebar's icon button opening it in a Popover, and its marks.
function RailContent({ content }: { content: AppShellSidebarContent }) {
  const { state, isMobile } = useSidebar()
  if (state === "collapsed" && !isMobile)
    return (
      <SidebarGroup data-slot="app-shell-sidebar-content" className="w-(--sidebar-width-icon)">
        <SidebarMenu>
          <SidebarMenuItem>
            <FoldedContentButton content={content} render={<SidebarMenuButton tooltip={content.label} aria-label={content.label} />} />
          </SidebarMenuItem>
        </SidebarMenu>
        {content.folded && <div className="flex flex-col items-center gap-2.5 pt-2.5">{content.folded}</div>}
      </SidebarGroup>
    )
  return (
    <SidebarGroup data-slot="app-shell-sidebar-content" role="region" aria-label={content.label}>
      <SidebarGroupLabel>{content.label}</SidebarGroupLabel>
      <SidebarGroupContent>{content.children}</SidebarGroupContent>
    </SidebarGroup>
  )
}

// The aside as a Sheet (below 1024): its body scrolls, its foot is pinned
// with the same line above it while the body runs on under it.
function AsideSheetBody({ aside }: { aside: AppShellAside }) {
  const [viewport, setViewport] = React.useState<HTMLDivElement | null>(null)
  const foot = useRunsOn(aside.foot ? viewport : null)
  return (
    <>
      <ScrollProgress className="min-h-0 flex-1" viewportRef={setViewport}>
        <div className={cn("p-4", tickGutter)}>{aside.children}</div>
      </ScrollProgress>
      {aside.foot && (
        <div className="relative shrink-0 p-4">
          <FootRule {...foot} />
          {aside.foot}
        </div>
      )}
    </>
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

// The shell's own width, measured before paint and kept in step; null on
// the server and until the first measure, so the server and the first
// client render agree.
function useOwnWidth(ref: React.RefObject<HTMLElement | null>) {
  const [width, setWidth] = React.useState<number | null>(null)
  React.useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    // Layout width (offsetWidth, the border box): a frame scaled with CSS
    // zoom keeps the width it lays out at.
    setWidth(element.offsetWidth)
    const observer = new ResizeObserver(([entry]) => setWidth(entry.borderBoxSize[0]?.inlineSize ?? element.offsetWidth))
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])
  return width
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
  sidebarContent,
  footer,
  scrollRef,
  foldable = true,
  stripEnd,
  breadcrumb,
  linkComponent,
  onNavigate,
  labels: labelsSet,
  mainAs: Main = "main",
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
  // Added. The screen's own block in the sidebar, below the nav.
  sidebarContent?: AppShellSidebarContent
  // Added. Pinned at the foot of the main panel (the next step), a line
  // above it while the content runs on under it.
  footer?: React.ReactNode
  // Added. The main panel's scroll area, for a page that scrolls itself.
  scrollRef?: React.Ref<HTMLDivElement>
  // Added. Strip: the sidebar folds to icons from a toggle at the start of
  // the top row and Cmd+B, kept per shell id and folded on the first paint.
  foldable?: boolean
  /** The app's own link for the nav's rows (Next's Link), so a row goes there without a full load. */
  linkComponent?: AppShellLink
  /** The app's own way to go to an address (the router's push), for Search. */
  onNavigate?: (href: string) => void
  /** Strip: the top strip's end, after Search (a theme switch). On a phone it sits over the menu's foot. */
  stripEnd?: React.ReactNode
  /** Strip: the top strip's breadcrumb in place of the one drawn from the nav (the current section, then the current page). */
  breadcrumb?: React.ReactNode
  // Added. Every string the shell shows or reads out, in English unless set.
  labels?: Partial<AppShellLabels>
  // Added. The element of the main area: "main" unless set; "section" for a
  // shell shown inside a page that has its own main (a docs preview).
  mainAs?: "main" | "section"
  className?: string
  children: React.ReactNode
}) {
  const labels = React.useMemo(() => ({ ...appShellLabels, ...labelsSet }), [labelsSet])
  const routing = React.useMemo(() => ({ link: linkComponent, navigate: onNavigate }), [linkComponent, onNavigate])
  // The main scroll area: the shell's own (the foot's line) and the page's.
  const [mainViewport, setMainViewport] = React.useState<HTMLDivElement | null>(null)
  const setMainRefs = useMergedRefs(setMainViewport, scrollRef)
  const footerRule = useRunsOn(footer ? mainViewport : null)
  const mainId = React.useId()
  const root = React.useRef<HTMLDivElement>(null)
  const panelHeading = React.useRef<HTMLHeadingElement>(null)
  const takeoverRef = React.useRef<HTMLDivElement>(null)
  // What had focus when the panel or the takeover opened, to go back to.
  const panelOpener = React.useRef<HTMLElement | null>(null)
  const takeoverOpener = React.useRef<HTMLElement | null>(null)
  // The phone layout follows the shell's own width, not the window's: in a
  // real app the shell fills the window, so the two agree; in a narrower
  // frame (a preview at phone width) the shell still lays out as a phone.
  const width = useOwnWidth(root)
  const narrow = width !== null && width < 768
  // Below 1024 Strip's aside leaves the row and opens as a Sheet.
  const asideNarrow = width !== null && width < 1024
  // Until the first measure (the server's page and the first paint) the
  // width is not known, so each part that differs by width is drawn in both
  // forms and the shell's own container queries show the right one: a phone
  // paints its phone layout first, and the measure only drops the hidden
  // form, so nothing moves.
  const unmeasured = width === null
  const mayBeNarrow = unmeasured || narrow
  const mayBeAsideNarrow = unmeasured || asideNarrow
  const dockLayout = phoneLayout?.layout === "dock"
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
  const asideHalf = aside?.width === "half"
  const asideDefault: AppShellAsideWidth = aside?.width === "half" ? 360 : (aside?.width ?? 360)
  const strip = look === "strip"
  const [searching, setSearching] = React.useState(false)
  const phone = narrow && !strip ? (phoneLayout?.layout ?? "switcher") : null
  // Strip's fold: the DOM attribute (set before paint by the script) draws
  // it; the stored value names the toggle once hydrated.
  const canFold = strip && foldable
  const storedFold = React.useSyncExternalStore(subscribeFold, () => (canFold ? readFold(id) : null), () => null)
  const folded = canFold && (storedFold === "1" || (storedFold === null && width !== null && width < foldedBelow))
  React.useLayoutEffect(() => {
    if (canFold && width !== null) root.current?.toggleAttribute("data-folded", folded)
  }, [canFold, folded, width])
  const toggleFold = React.useCallback(() => {
    const element = root.current
    if (!element) return
    const next = !element.hasAttribute("data-folded")
    element.toggleAttribute("data-folded", next)
    try {
      window.localStorage.setItem(foldKey(id), next ? "1" : "0")
    } catch {}
    window.dispatchEvent(new Event(foldEvent))
  }, [id])
  // Cmd+B (Ctrl+B) folds this shell: when focus is in it, or when nothing
  // has focus and it is the only shell on the page that folds.
  React.useEffect(() => {
    if (!canFold) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.key.toLowerCase() !== "b" || !(event.metaKey || event.ctrlKey)) return
      const element = root.current
      if (event.shiftKey || event.altKey || !element || element.offsetWidth < 768) return
      const active = document.activeElement
      const mine = Boolean(element && active && element.contains(active))
      const alone = (!active || active === document.body) && document.querySelectorAll("[data-app-shell-foldable]").length === 1
      if (!mine && !alone) return
      event.preventDefault()
      toggleFold()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [canFold, toggleFold])
  // Cmd+K (Ctrl+K) opens Strip's Search: when focus is in this shell, or
  // when nothing has focus and it is the only Strip shell on the page.
  React.useEffect(() => {
    if (!strip) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey) || event.shiftKey || event.altKey) return
      const element = root.current
      const active = document.activeElement
      const mine = Boolean(element && active && element.contains(active))
      const alone = (!active || active === document.body) && document.querySelectorAll('[data-slot="app-shell"][data-look="strip"]').length === 1
      if (!mine && !alone) return
      event.preventDefault()
      setSearching(true)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [strip])
  // The right panel fills the screen with Back: on a phone, in either look.
  const panelFull = strip ? narrow : Boolean(phone)
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [sidebarViewport, setSidebarViewport] = React.useState<HTMLDivElement | null>(null)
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
  const asideStart = asideHalf ? "50" : hydrated ? (readAsideWidth(id) ?? asideDefault) : asideDefault
  React.useEffect(() => {
    if (!asideDocked) return
    try {
      asidePanel.current?.resize(asideHalf ? "50" : (readAsideWidth(id) ?? asideDefault))
    } catch {
      // Not registered with its group yet: it started at that width anyway.
    }
  }, [asideDocked, id, asideDefault, asideHalf])

  // The edge: lets go on the nearest of the four widths, double click goes
  // back to the content's width, arrow keys step between the four. A window
  // listener in capture runs before Resizable's own (8 a press, no snap).
  React.useEffect(() => {
    if (!asideDocked) return
    const edge = root.current?.querySelector<HTMLElement>("[data-aside-edge]")
    const panelApi = asidePanel.current
    if (!edge || !panelApi) return
    // Half: free to drag (Resizable's own keys), double click back to half.
    if (asideHalf) {
      const onHalf = () => panelApi.resize("50")
      edge.addEventListener("dblclick", onHalf)
      return () => edge.removeEventListener("dblclick", onHalf)
    }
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
  }, [asideDocked, id, asideDefault, asideHalf])

  // The foot under the main panel's scroll area, both looks.
  const footerBlock = footer && (
    <div
      data-slot="app-shell-footer"
      className={cn(
        "relative shrink-0 pt-3",
        strip ? "px-4 pb-[calc(--spacing(4)+env(safe-area-inset-bottom))] @3xl/app-shell:px-10 @3xl/app-shell:pb-10" : "px-6 pb-6 @3xl/app-shell:px-8 @3xl/app-shell:pb-8",
        dockLayout && "pb-3"
      )}
    >
      <FootRule {...footerRule} />
      {footer}
    </div>
  )

  const page = (
    <ScrollProgress className="min-h-0 flex-1" viewportRef={setMainRefs} corner="var(--radius-lg)">
      <div
        className={cn(
          "flex min-h-full flex-col gap-6 p-6 @3xl/app-shell:p-8",
          !strip && phoneLayout?.action && "@max-3xl/app-shell:[&_[data-slot=page-header-actions]]:hidden"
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
          {labels.skipToMain}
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
          <PhoneScreenBar onBack={() => panel.onOpenChange(false)} backLabel={fill(labels.backFrom, { title: panel.title })} backRef={phoneBack}>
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
            <PhoneScreenBar onBack={() => takeover.onOpenChange(false)} backLabel={fill(labels.backFrom, { title: takeover.title })}>
              <h2 className="min-w-0 flex-1 truncate pl-1 text-sm font-medium">{takeover.title}</h2>
              {takeover.actions && <div className="flex items-center gap-2 pr-1.5">{takeover.actions}</div>}
            </PhoneScreenBar>
          ) : (
            <div className="flex h-12 shrink-0 items-center gap-2 border-b border-border px-3">
              <Button variant="ghost" size="icon-sm" aria-label={fill(labels.closeTitled, { title: takeover.title })} onClick={() => takeover.onOpenChange(false)}>
                <XIcon />
              </Button>
              <Separator orientation="vertical" className="my-auto h-4" />
              <h2 className="truncate pl-1 text-sm font-medium">{takeover.title}</h2>
              {takeover.actions && <div className="ml-auto flex items-center gap-2">{takeover.actions}</div>}
            </div>
          )}
          <ScrollProgress className="min-h-0 flex-1">
            <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-6 @3xl/app-shell:p-10">{takeover.children}</div>
          </ScrollProgress>
        </div>
      )}
    </>
  )

  if (strip) {
    const rows = { brand, nav, navLabel, settings, foot, end: stripEnd }
    // Every row a page can be on, for the breadcrumb: the nav, Settings, the foot.
    const allRows = [...nav, ...(settings ? [settings] : []), ...(foot ?? [])]
    const onSearch = () => setSearching(true)
    // The aside sits in the row from 1024; narrower, an icon button opens it as a Sheet.
    const docked = Boolean(aside) && !asideNarrow
    const asideButton = aside && mayBeAsideNarrow && (
      <Button
        variant="ghost"
        size="icon"
        className="@5xl/app-shell:hidden"
        aria-label={fill(labels.openPanel, { title: aside.title })}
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
        aria-label={asideShown ? labels.hidePanel : labels.showPanel}
        aria-expanded={asideShown}
        onClick={() => setAsideShown(!asideShown)}
        className="@max-5xl/app-shell:hidden"
      >
        <SideSheetIcon />
      </Button>
    )
    const main = (
      <Main
        id={mainId}
        tabIndex={-1}
        className={cn("flex flex-1 flex-col outline-none", docked ? "h-full min-w-0" : "min-h-0")}
      >
        {(header || asideButton || asideToggle) && (
          <div
            data-slot="app-shell-top"
            data-scrolled={scrolled || undefined}
            className={cn(
              "shrink-0 border-b border-transparent px-4 pt-4 pb-2.75 transition-colors duration-quick ease-even data-scrolled:border-border motion-reduce:transition-none @3xl/app-shell:px-10 @3xl/app-shell:pt-10 @3xl/app-shell:pb-3.75",
              // Before the measure: a row that holds only the aside's toggle stays out where it has none.
              !header && aside && !aside.closable && "@5xl/app-shell:hidden"
            )}
          >
            {asideButton || asideToggle ? (
              <div className="flex items-start gap-3">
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
          viewportRef={setMainRefs}
          onScrollCapture={(event) => {
            const target = event.target
            if (target instanceof HTMLElement && target.dataset.slot === "scroll-progress-viewport")
              setScrolled(target.scrollTop > 0)
          }}
        >
          <div
            className={cn(
              "flex min-h-full flex-col px-4 @3xl/app-shell:px-10",
              footer ? "pb-3 @3xl/app-shell:pb-6" : dockLayout ? "pb-4 @3xl/app-shell:pb-10" : "pb-[calc(--spacing(4)+env(safe-area-inset-bottom))] @3xl/app-shell:pb-10",
              header || asideButton || asideToggle ? "pt-3 @3xl/app-shell:pt-6" : "pt-4 @3xl/app-shell:pt-10"
            )}
          >
            <div
              data-slot="app-shell-content"
              data-align={contentAlign}
              className={cn("flex w-full min-w-0 flex-col gap-2.5", contentAlign === "center" && "@3xl/app-shell:my-auto")}
            >
              {children}
            </div>
          </div>
        </ScrollProgress>
        {footerBlock}
      </Main>
    )
    const go = (item: AppShellNavItem) => {
      setSearching(false)
      goTo(item, onNavigate)
    }
    // The sidebar's width, folded or open, on both the strip's first column
    // and the sidebar under it, so the two move as one.
    const column = cn(
      "shrink-0 transition-[width] duration-move ease-even motion-reduce:transition-none",
      canFold ? "w-56 group-data-folded/app-shell:w-7" : "w-56"
    )
    // The mark stands on one spot, open or folded: a 28 square at the
    // sidebar's left edge (a wider full mark runs on from there), so folding
    // swaps nothing under it.
    const markFace = (compact: boolean) =>
      brand.mark && (!compact || !brand.logo) ? (
        <AppShellFullMark brand={brand} compact={compact} />
      ) : (
        <BrandMark size="sm" look="plain" role="img" aria-label={brand.name}>
          {brand.logo}
        </BrandMark>
      )
    const markHome = (face: React.ReactNode) => {
      const home = brand.href ? (
        <StripHomeLink href={brand.href} label={brand.name}>
          {face}
        </StripHomeLink>
      ) : (
        face
      )
      return brand.menu ? <StripMarkMenu menu={brand.menu}>{home}</StripMarkMenu> : home
    }
    const mark = (
      <div className={cn(column, "flex h-7 items-center overflow-hidden")}>
        <div className={cn("flex h-7 min-w-7 items-center justify-center", canFold && "group-data-folded/app-shell:hidden")}>
          {markHome(markFace(false))}
        </div>
        {canFold && (
          <div className="hidden w-7 justify-center group-data-folded/app-shell:flex">{markHome(markFace(true))}</div>
        )}
      </div>
    )
    const foldToggle = canFold && (
      <RailTip label={folded ? labels.unfoldSidebar : labels.foldSidebar}>
        <Button variant="ghost" size="icon" aria-label={folded ? labels.unfoldSidebar : labels.foldSidebar} onClick={toggleFold} className="shrink-0">
          <PanelLeftIcon />
        </Button>
      </RailTip>
    )
    // Search's command: every section, then each section's pages under its name.
    const searchGroups = [
      { heading: labels.searchGroup, items: [...nav, ...(settings ? [settings] : [])] },
      ...nav.filter((item) => item.items?.length).map((item) => ({ heading: item.label, items: item.items! })),
    ]
    return (
      <LabelsContext.Provider value={labels}>
      <RoutingContext.Provider value={routing}>
      <div
        ref={root}
        data-slot="app-shell"
        data-look="strip"
        data-app-shell-foldable={canFold ? "" : undefined}
        className={cn(
          "group/app-shell @container/app-shell relative isolate flex h-full w-full flex-col overflow-hidden bg-background",
          className
        )}
      >
        {canFold && <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: foldScript(id) }} />}
        {skipLink}
        <div
          inert={takeoverOpen || (panelFull && panelOpen)}
          className="flex min-h-0 flex-1 flex-col gap-3 p-3 pr-[calc(--spacing(3)+env(safe-area-inset-right))] pl-[calc(--spacing(3)+env(safe-area-inset-left))] pt-[calc(--spacing(3)+env(safe-area-inset-top))]"
        >
          {/* The top strip: from 768 the mark over the sidebar, then over the
              panel the fold button and the breadcrumb, Search centred on the
              panel and the strip's end (a theme switch) at its end. On a
              phone the mark, the menu, the page's name and Search's icon. */}
          <div data-slot="app-shell-strip" className="flex h-7 shrink-0 items-center gap-3">
            {mayBeNarrow && (
              <div className="flex min-w-0 flex-1 items-center gap-2 px-3 @3xl/app-shell:hidden">
                {markHome(markFace(true))}
                <Button variant="ghost" size="icon" className="relative after:absolute after:-inset-2" aria-label={labels.openMenu} onClick={() => setMenuOpen(true)}>
                  <PanelLeftIcon />
                </Button>
                <span className="min-w-0 flex-1 truncate text-sm">{currentPage(allRows)?.label ?? currentSection(allRows)?.label}</span>
                <Button variant="ghost" size="icon" className="relative after:absolute after:-inset-2" aria-label={labels.search} aria-haspopup="dialog" onClick={onSearch}>
                  <SearchIcon />
                </Button>
              </div>
            )}
            {!narrow && (
              <>
                {mark}
                {/* Over the panel, three columns: the two sides share what Search
                    leaves, so Search sits on the panel's centre. */}
                <div className="grid min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 @max-3xl/app-shell:hidden">
                  <div className="flex min-w-0 items-center gap-2 pl-1.5">
                    {foldToggle}
                    <StripCrumbs nav={allRows} breadcrumb={breadcrumb} />
                  </div>
                  <div className="hidden @5xl/app-shell:block">
                    <StripSearch onSearch={onSearch} />
                  </div>
                  <div className="col-start-3 flex items-center justify-end gap-1">
                    <Button variant="ghost" size="icon" aria-label={labels.search} aria-haspopup="dialog" onClick={onSearch} className="@5xl/app-shell:hidden">
                      <SearchIcon />
                    </Button>
                    {stripEnd}
                  </div>
                </div>
              </>
            )}
          </div>
          <div className="flex min-h-0 flex-1 gap-3">
            {/* The sidebar clips its list while it opens, with 4 of room past
                the rows on each side, so their focus ring and fills are never cut. */}
            {!narrow && (
              <div
                data-slot="app-shell-sidebar"
                className={cn(
                  column,
                  "-mx-1 h-full overflow-hidden px-1 @max-3xl/app-shell:hidden",
                  canFold ? "w-58 group-data-folded/app-shell:w-9 group-data-folded/app-shell:overflow-visible" : "w-58"
                )}
              >
                <div className={cn("h-full w-56", canFold && "group-data-folded/app-shell:hidden")}>
                  <StripSidebar {...rows} onViewport={setSidebarViewport} />
                </div>
                {canFold && (
                  <div className="hidden h-full group-data-folded/app-shell:block">
                    <StripRail {...rows} />
                  </div>
                )}
              </div>
            )}
            {!narrow && (
              // The sidebar's edge ticks, on the panel's left edge, the panel's
              // full height; a zero width spot that takes back the gap it adds.
              <div aria-hidden="true" className={cn("relative -mr-3 w-0 shrink-0 @max-3xl/app-shell:hidden", canFold && "group-data-folded/app-shell:hidden")}>
                <ScrollEdge target={sidebarViewport} corner="var(--radius-lg)" className="absolute inset-y-0 right-0 w-1.5" />
              </div>
            )}
            <div
              data-slot="app-shell-panel"
              className={cn(
                "relative flex min-w-0 flex-1 overflow-hidden rounded-lg border border-border bg-sheet",
                docked ? "flex-row" : "flex-col"
              )}
            >
              {docked && aside ? (
                // Before the measure, below 1024 the edge and the aside stay out
                // (their own inline display needs the important flag).
                <ResizablePanelGroup orientation="horizontal" className="min-w-0 flex-1 @max-5xl/app-shell:[&>:not(:first-child)]:hidden!">
                  <ResizablePanel id="main" minSize={320}>
                    {main}
                  </ResizablePanel>
                  {asideShown && (
                    <>
                      <ResizableHandle data-aside-edge="" aria-label={labels.panelWidth} />
                      <ResizablePanel
                        id="aside"
                        panelRef={asidePanel}
                        defaultSize={asideStart}
                        minSize={asideWidths[0]}
                        maxSize={asideHalf ? undefined : asideWidths[asideWidths.length - 1]}
                        groupResizeBehavior={asideHalf ? "preserve-relative-size" : "preserve-pixel-size"}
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
              {mayBeNarrow && dockLayout && (
                <div className="contents @3xl/app-shell:hidden">
                  <PhoneDock nav={nav} navLabel={navLabel} onMenu={() => setMenuOpen(true)} />
                </div>
              )}
            </div>
          </div>
        </div>

        {mayBeNarrow && (
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetContent
              side="left"
              closeLabel={labels.close}
              className="w-75 p-3 pt-[calc(--spacing(3)+env(safe-area-inset-top))] pb-[calc(--spacing(3)+env(safe-area-inset-bottom))]"
            >
              <SheetHeader className="sr-only">
                <SheetTitle>{brand.name}</SheetTitle>
                <SheetDescription>{navLabel}</SheetDescription>
              </SheetHeader>
              <StripSidebar {...rows} compact onPicked={() => setMenuOpen(false)} />
            </SheetContent>
          </Sheet>
        )}

        {aside && mayBeAsideNarrow && (
          <Sheet open={asideSheetOpen} onOpenChange={setAsideSheetOpen}>
            <SheetContent
              side="right"
              closeLabel={labels.close}
              className="gap-0 p-0 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] data-[side=right]:w-(--size-aside) data-[side=right]:max-w-full"
            >
              <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border pr-12 pl-4">
                <SheetTitle className="min-w-0 flex-1 truncate text-sm font-medium">{aside.title}</SheetTitle>
                {aside.control}
              </div>
              <SheetDescription className="sr-only">{aside.title}</SheetDescription>
              <AsideSheetBody aside={aside} />
            </SheetContent>
          </Sheet>
        )}

        <CommandDialog
          open={searching}
          onOpenChange={setSearching}
          title={labels.search}
          description={fill(labels.searchDescription, { name: brand.name })}
        >
          <Command>
            <CommandInput placeholder={labels.searchPlaceholder} />
            <CommandList>
              <CommandEmpty>{labels.searchEmpty}</CommandEmpty>
              {searchGroups.map((group) => (
                <CommandGroup key={group.heading} heading={group.heading}>
                  {group.items.map((item) => (
                    <CommandItem key={item.label} value={`${group.heading} ${item.label}`} onSelect={() => go(item)}>
                      {item.label}
                    </CommandItem>
                  ))}
                </CommandGroup>
              ))}
            </CommandList>
          </Command>
        </CommandDialog>

        {overlays}
      </div>
      </RoutingContext.Provider>
      </LabelsContext.Provider>
    )
  }

  return (
    <LabelsContext.Provider value={labels}>
    <div ref={root} data-slot="app-shell" data-phone-layout={phone ?? undefined}
      className={cn(
        "@container/app-shell relative isolate flex h-full w-full overflow-hidden bg-background",
        className
      )}
    >
      {skipLink}
      <SidebarProvider
        defaultOpen={defaultSidebarOpen}
        mobileBreakpoint={1024}
        mobile={width === null ? undefined : width < 1024}
        inert={takeoverOpen || Boolean(phone && panelOpen)}
        className="h-full min-h-0 @max-3xl/app-shell:pr-[env(safe-area-inset-right)] @max-3xl/app-shell:pl-[env(safe-area-inset-left)]"
      >
        {(!phone || phone === "drawer" || phone === "dock") && (
          // Below 1024 the sidebar is a Sheet; before the measure it stays out of the first paint.
          <div className="contents @max-5xl/app-shell:hidden">
          <Sidebar
            collapsible="icon"
            mobileTitle={labels.sidebar}
            mobileDescription={labels.sidebarDescription}
            className="absolute h-full"
          >
            <SidebarHeader>
              <AppShellBrandRow brand={brand} phone={narrow} />
            </SidebarHeader>
            <SidebarContent>
              <AppShellNavList items={nav} label={navLabel} tall={phone === "drawer" || phone === "dock"} />
              {sidebarContent && <RailContent content={sidebarContent} />}
            </SidebarContent>
            {account && (
              <SidebarFooter>
                <AppShellAccountMenu account={account} />
              </SidebarFooter>
            )}
            <SidebarRail aria-label={labels.toggleSidebar} title={labels.toggleSidebar} />
          </Sidebar>
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-col">
          {mayBeNarrow && (
            <div className="contents @3xl/app-shell:hidden">
              <PhoneBar layout={phoneLayout?.layout ?? "switcher"} title={title} action={phoneLayout?.action} nav={nav} account={account} />
            </div>
          )}
          {!phone && (
            <div className="flex h-12 shrink-0 items-center gap-2 border-b border-border px-3 @max-3xl/app-shell:hidden">
              <SidebarTrigger label={labels.toggleSidebar} />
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
                <Main id={mainId} tabIndex={-1} className="flex h-full flex-col outline-none">
                  {page}
                  {footerBlock}
                </Main>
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
          {mayBeNarrow && dockLayout && (
            <div className="contents @3xl/app-shell:hidden">
              <RailDock nav={nav} navLabel={navLabel} />
            </div>
          )}
        </div>
      </SidebarProvider>

      {overlays}
    </div>
    </LabelsContext.Provider>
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
  AppShellLabels,
  AppShellPhoneLayout,
  AppShellSidebarContent,
  AppShellTakeover,
}
