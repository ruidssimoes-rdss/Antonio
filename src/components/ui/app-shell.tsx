"use client"

import * as React from "react"
import { cn } from "cn"

import {
  ChevronLeftIcon,
  ChevronsUpDownIcon,
  MenuIcon,
  MoreHorizontalIcon,
  XIcon,
  type IconComponent,
} from "@/components/icons"
import { useIsMobile } from "@/hooks/use-mobile"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { BrandMark } from "@/components/ui/brand-mark"
import { Button, buttonVariants } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { NavItem, NavItemTrailing, NavList } from "@/components/ui/nav-item"
import { Popup, PopupContent, PopupItem, PopupTrigger } from "@/components/ui/popup"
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
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

// App Shell: the frame of an app, built on the Sidebar. At the left the
// Sidebar, collapsible to icons, with the app's brand on top (name and logo,
// the logo on Primary, which the brand layer sets), the nav, and the account
// at the foot (Avatar and name, opening a Menu). In the middle the main
// panel: a 48px bar with the sidebar toggle and the page's name, then an
// optional Page Header and the page, scrolling with ticks. At the right an
// optional panel (details, a booking) that opens and closes, resizable on
// Resizable, its width kept per shell id. Over everything, an optional
// takeover: a focused task that fills the shell.
// Below 1024 the sidebar is a Sheet; below 768 the right panel is one too.
// When pushing the page aside would leave it narrower than 768 (a list's
// columns, a filter row), the right panel sits over the right of the page
// instead, with no dimming; with room, it pushes the page as before.
// On a phone (below 768), phoneLayout picks one of three layouts; without it
// the phone gets the shell as above. A, drawer: a top bar with the menu
// button, the page's name and one action; the menu opens the whole sidebar
// as a sheet. B, tabs: the first four sections as tabs at the foot, a fifth,
// More, opening a sheet with the rest and the account; the top bar has the
// page's name and one action. C, switcher: the page's name is a button
// opening the sections in a Popup, then the action and the account. In all
// three the right panel and the takeover fill the screen with a Back
// control, the bars keep clear of the safe areas, and every control in the
// shell's own bars, tabs and sheets is at least 44 square.
// Keyboard: a skip link to the main panel comes first; Cmd+B (Ctrl+B) folds
// the sidebar; Esc closes the takeover, else the right panel, and focus goes
// back to what opened it. The shell fills its parent: give it a height (the
// window's, h-svh, in an app).

type AppShellBrand = { name: string; logo: React.ReactNode; detail?: string }

type AppShellNavItem = {
  label: string
  icon: IconComponent
  href?: string
  active?: boolean
  count?: string
  onSelect?: () => void
}

type AppShellAccount = { name: string; detail?: string; initials: string; menu: React.ReactNode }

type AppShellAction = { label: string; icon: IconComponent; onClick: () => void }

type AppShellPhoneLayout = {
  layout: "drawer" | "tabs" | "switcher"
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

// The brand row: the Sidebar's large button, not a control: the logo on a
// Brand Mark in the icon column, then the name where the nav labels start.
function AppShellBrandRow({ brand }: { brand: AppShellBrand }) {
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
// and shows its name in a tooltip on the right.
function AppShellNavList({ items, label, tall }: { items: AppShellNavItem[]; label: string; tall?: boolean }) {
  const { state, isMobile, setOpenMobile } = useSidebar()
  const folded = state === "collapsed" && !isMobile
  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <nav aria-label={label}>
          <SidebarMenu>
            {items.map(({ label: name, icon: Icon, href = "#", active, count, onSelect }) => (
              <SidebarMenuItem key={name}>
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
                    <Icon />
                    <span className="truncate">{name}</span>
                    {count && <NavItemTrailing>{count}</NavItemTrailing>}
                  </TooltipTrigger>
                  <TooltipContent side="right" hidden={!folded}>
                    {name}
                  </TooltipContent>
                </Tooltip>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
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
  layout: AppShellPhoneLayout["layout"]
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
              <PopupTrigger aria-label={`Section: ${current?.label ?? ""}`} className="mx-0 h-11 max-w-full px-2.5 font-medium">
                {title}
              </PopupTrigger>
              <PopupContent className="min-w-56">
                {nav.map(({ label, icon: Icon }) => (
                  <PopupItem key={label} value={label} className="min-h-11">
                    <Icon />
                    {label}
                  </PopupItem>
                ))}
              </PopupContent>
            </Popup>
          </div>
        ) : (
          <span className={cn("min-w-0 flex-1 truncate text-sm font-medium", layout === "drawer" ? "pl-1" : "pl-2.5")}>{title}</span>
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

// One tab at the foot: the icon in a pill, marked like the sidebar's
// current row, and its name under it.
const phoneTab =
  "group/tab flex min-h-14 min-w-11 flex-1 flex-col items-center justify-center gap-1 text-xs text-muted-foreground outline-none data-active:font-medium data-active:text-foreground"
const phoneTabPill =
  "flex h-7 w-12 items-center justify-center rounded-md transition-colors duration-quick group-data-active/tab:bg-selected motion-reduce:transition-none [&_svg]:size-4"

// B: four sections as tabs and More, which opens the rest and the account.
function PhoneTabs({ nav, account, label }: { nav: AppShellNavItem[]; account?: AppShellAccount; label: string }) {
  const [more, setMore] = React.useState(false)
  const tabs = nav.slice(0, 4)
  const rest = nav.slice(4)
  return (
    <>
      <nav aria-label={label} data-slot="app-shell-tabs" className="flex shrink-0 border-t border-border bg-background pb-[env(safe-area-inset-bottom)]">
        {tabs.map((item) => (
          <a
            key={item.label}
            href={item.href ?? "#"}
            aria-current={item.active ? "page" : undefined}
            data-active={item.active ? "" : undefined}
            className={phoneTab}
            onClick={(event) => {
              if (item.onSelect) {
                event.preventDefault()
                item.onSelect()
              }
            }}
          >
            <span className={phoneTabPill}>
              <item.icon />
            </span>
            {item.label}
          </a>
        ))}
        <button
          type="button"
          aria-haspopup="dialog"
          data-active={rest.some((item) => item.active) ? "" : undefined}
          className={phoneTab}
          onClick={() => setMore(true)}
        >
          <span className={phoneTabPill}>
            <MoreHorizontalIcon />
          </span>
          More
        </button>
      </nav>
      <Sheet open={more} onOpenChange={setMore}>
        <SheetContent side="bottom" showCloseButton={false} className="gap-0 rounded-t-xl pb-[env(safe-area-inset-bottom)]">
          <SheetHeader className="sr-only">
            <SheetTitle>More</SheetTitle>
            <SheetDescription>The rest of the sections and the account.</SheetDescription>
          </SheetHeader>
          <div className="flex flex-col gap-2 p-2">
            {rest.length > 0 && (
              <NavList aria-label={`${label}, more`}>
                {rest.map((item) => (
                  <NavItem
                    key={item.label}
                    href={item.href ?? "#"}
                    active={item.active}
                    className="h-11"
                    onClick={(event) => {
                      if (item.onSelect) {
                        event.preventDefault()
                        item.onSelect()
                      }
                      setMore(false)
                    }}
                  >
                    <item.icon />
                    <span className="truncate">{item.label}</span>
                    {item.count && <NavItemTrailing>{item.count}</NavItemTrailing>}
                  </NavItem>
                ))}
              </NavList>
            )}
            {rest.length > 0 && account && <Separator />}
            {account && <AppShellAccountMenu account={account} />}
          </div>
        </SheetContent>
      </Sheet>
    </>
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

function AppShell({
  id = "app-shell",
  brand,
  nav,
  navLabel = "Main",
  account,
  title,
  header,
  panel,
  takeover,
  defaultSidebarOpen = true,
  phoneLayout,
  className,
  children,
}: {
  // Keeps the right panel's width between visits.
  id?: string
  brand: AppShellBrand
  nav: AppShellNavItem[]
  navLabel?: string
  account?: AppShellAccount
  // The current page's name in the main bar.
  title?: React.ReactNode
  // A Page Header, above the page.
  header?: React.ReactNode
  panel?: AppShellPanel
  takeover?: AppShellTakeover
  defaultSidebarOpen?: boolean
  // A phone layout (below 768): drawer, tabs or switcher. Without it the
  // phone gets today's shell.
  phoneLayout?: AppShellPhoneLayout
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
  const phone = narrow && phoneLayout ? phoneLayout.layout : null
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
      else if (phone) phoneBack.current?.focus({ preventScroll: true })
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
  React.useEffect(() => {
    const element = root.current
    if (!element) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return
      if (takeoverOpen) {
        event.preventDefault()
        closeTakeover?.(false)
      } else if (panelOpen && (!narrow || phone)) {
        event.preventDefault()
        closePanel?.(false)
      }
    }
    element.addEventListener("keydown", onKeyDown)
    return () => element.removeEventListener("keydown", onKeyDown)
  }, [takeoverOpen, panelOpen, narrow, phone, closeTakeover, closePanel])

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

  return (
    <div ref={root} data-slot="app-shell" data-phone-layout={phone ?? undefined}
      className={cn(
        "relative isolate flex h-full w-full overflow-hidden bg-background",
        phone && "pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)]",
        className
      )}
    >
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
      <SidebarProvider
        defaultOpen={defaultSidebarOpen}
        mobileBreakpoint={1024}
        inert={takeoverOpen || Boolean(phone && panelOpen)}
        className="h-full min-h-0"
      >
        {(!phone || phone === "drawer") && (
          <Sidebar collapsible="icon" className="absolute h-full">
            <SidebarHeader>
              <AppShellBrandRow brand={brand} />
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
          {phone === "tabs" && <PhoneTabs nav={nav} account={account} label={navLabel} />}
        </div>
      </SidebarProvider>

      {panel && phone && panelOpen && (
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

      {panel && narrow && !phone && (
        <Sheet open={panelOpen} onOpenChange={panel.onOpenChange}>
          <SheetContent side="right" className="gap-0">
            <SheetHeader className="border-b border-border">
              <SheetTitle>{panel.title}</SheetTitle>
              {panel.description && <SheetDescription>{panel.description}</SheetDescription>}
            </SheetHeader>
            <ScrollProgress className="min-h-0 flex-1">
              <div className="p-4">{panel.children}</div>
            </ScrollProgress>
          </SheetContent>
        </Sheet>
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
          data-leaving={takeoverOpen ? undefined : ""}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget && !takeoverOpen) setTakeoverLeaving(false)
          }}
          className="absolute inset-0 z-30 flex flex-col bg-background outline-none animate-in fade-in-0 duration-quick ease-drum data-leaving:animate-out data-leaving:fade-out-0 data-leaving:duration-overlay data-leaving:ease-even"
        >
          {phone ? (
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
    </div>
  )
}

export { AppShell }
export type {
  AppShellAction,
  AppShellBrand,
  AppShellNavItem,
  AppShellAccount,
  AppShellPanel,
  AppShellPhoneLayout,
  AppShellTakeover,
}
