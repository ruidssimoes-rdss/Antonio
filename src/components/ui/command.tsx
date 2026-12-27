"use client"

import * as React from "react"
import { Command as CommandPrimitive, useCommandState } from "cmdk"
import { cn } from "cn"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  InputGroup,
  InputGroupAddon,
} from "@/components/ui/input-group"
import { ScrollEdge } from "@/components/ui/scroll-progress"
import { fluidMark, useFluidHover } from "@/components/ui/use-fluid-hover"
import { useMergedRefs } from "@/components/ui/use-genie"
import { SearchIcon, CheckIcon } from "@/components/icons"

// An item that goes to a page carries its address in data-href: Cmd+Enter
// (Ctrl+Enter) opens it in a new tab instead of running it.
function Command({
  className,
  onKeyDown,
  ...props
}: React.ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      data-slot="command"
      className={cn(
        "flex size-full flex-col overflow-hidden rounded-xl! bg-popover p-1 text-popover-foreground",
        className
      )}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (event.defaultPrevented || event.key !== "Enter" || !(event.metaKey || event.ctrlKey)) return
        const href = event.currentTarget
          .querySelector("[cmdk-item][aria-selected=true]")
          ?.getAttribute("data-href")
        if (!href) return
        event.preventDefault()
        window.open(href, "_blank", "noopener")
      }}
      {...props}
    />
  )
}

// On a phone the keyboard covers the foot of the window without making it any
// shorter, so the dialog is told how much it covers and keeps the list above.
function KeyboardRoom() {
  const ref = React.useRef<HTMLSpanElement>(null)
  React.useEffect(() => {
    const view = window.visualViewport
    const dialog = ref.current?.closest<HTMLElement>("[data-slot=dialog-content]")
    if (!view || !dialog) return
    const measure = () => {
      // Zoomed in by pinching, the view is smaller for another reason.
      const covered = view.scale > 1.01 ? 0 : Math.max(0, window.innerHeight - view.height - view.offsetTop)
      dialog.style.setProperty("--keyboard", `${Math.round(covered)}px`)
    }
    measure()
    view.addEventListener("resize", measure)
    view.addEventListener("scroll", measure)
    return () => {
      view.removeEventListener("resize", measure)
      view.removeEventListener("scroll", measure)
    }
  }, [])
  return <span ref={ref} hidden />
}

// Under 640 it comes up from the bottom edge as every dialog does, but always
// at its full height: the field stays at the top, clear of the keyboard, and
// nothing moves as the results get fewer.
const phoneSearch =
  "max-sm:h-[calc(100dvh-(--spacing(10)))] max-sm:overflow-hidden max-sm:[--dialog-foot:max(--spacing(4),env(safe-area-inset-bottom),var(--keyboard,0px))] max-sm:[&_[data-slot=command-list-box]]:flex-1 max-sm:[&_[data-slot=command-list]]:max-h-none"

function CommandDialog({
  title = "Command Palette",
  description = "Search for a command to run...",
  children,
  className,
  showCloseButton = false,
  size = "default",
  ...props
}: Omit<React.ComponentProps<typeof Dialog>, "children"> & {
  title?: string
  description?: string
  className?: string
  // Added: "lg" for a site or app search: 640 wide, a 40 field, a taller list.
  size?: "default" | "lg"
  showCloseButton?: boolean
  children: React.ReactNode
}) {
  return (
    <Dialog {...props}>
      <DialogContent
        data-size={size}
        className={cn(
          "overflow-hidden p-0 sm:top-1/3 sm:translate-y-0 sm:rounded-xl!",
          phoneSearch,
          size === "lg" && "sm:top-1/5 sm:max-w-160 [&_[data-slot=command-input-wrapper]]:p-2 [&_[data-slot=command-input-wrapper]]:pb-1 sm:[&_[data-slot=command-list]]:max-h-96 [&_[data-slot=input-group]]:h-10!",
          className
        )}
        showCloseButton={showCloseButton}
      >
        <KeyboardRoom />
        {/* Inside the popup, so the closed dialog leaves nothing outside a landmark. */}
        <DialogHeader className="sr-only">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  )
}

function CommandInput({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div data-slot="command-input-wrapper" className="p-1 pb-0">
      <InputGroup className="h-(--size-control)! rounded-lg! border-input/30 bg-input/30 shadow-none! *:data-[slot=input-group-addon]:pl-2!">
        <CommandPrimitive.Input
          data-slot="command-input"
          className={cn(
            "w-full text-sm max-md:pointer-coarse:text-base outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          {...props}
        />
        <InputGroupAddon>
          <SearchIcon className="size-4 shrink-0 opacity-50" />
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

// The list scrolls with António's waveform scroll on its inner right edge,
// and keeps 12 clear for it while it overflows. One highlight (António's
// fluid hover) glides to the selected row, by pointer and by arrow keys;
// it stays on the row Enter would pick, so it does not fade.
function CommandList({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.List>) {
  const [list, setList] = React.useState<HTMLDivElement | null>(null)
  const glide = useFluidHover<HTMLDivElement>({ follow: "[aria-selected=true]", fade: false })
  const ref = useMergedRefs(setList, glide)
  return (
    <div data-slot="command-list-box" className="relative flex min-h-0 flex-col">
      <CommandPrimitive.List
        ref={ref}
        data-slot="command-list"
        className={cn(
          "no-scrollbar max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto outline-none data-overflowing:pr-3 *:[[cmdk-list-sizer]]:relative",
          className
        )}
        {...props}
      >
        <div aria-hidden="true" data-fluid-mark="hover" className={cn(fluidMark, "bg-popover-accent")} />
        {children}
      </CommandPrimitive.List>
      <ScrollEdge target={list} side="inside" edge="right" corners="end" corner="var(--radius-xl)" className="absolute inset-y-0 right-0 w-1.5" />
    </div>
  )
}

const noStore = () => () => {}

// The list counts its items only once it runs, so in the server's markup
// every list looks empty. The empty message waits for that count, or a
// list with rows would paint "no results" above them and lose that height
// a moment later.
function CommandEmpty({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  const counted = React.useSyncExternalStore(noStore, () => true, () => false)
  if (!counted) return null
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className={cn("py-6 text-center text-sm", className)}
      {...props}
    />
  )
}

function CommandGroup({
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        "overflow-hidden p-1 text-foreground **:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:py-1.5 **:[[cmdk-group-heading]]:text-xs **:[[cmdk-group-heading]]:font-medium **:[[cmdk-group-heading]]:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function CommandSeparator({
  className,
  alwaysRender,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  // Hidden while a search is typed, as the stock separator, unless
  // alwaysRender. A plain rule, not a separator: the results list is a
  // listbox, which may hold only options and groups. Drawn here rather than
  // through the stock part, whose role is fixed.
  const searching = useCommandState((state) => state.search !== "")
  if (searching && !alwaysRender) return null
  return <div role="none" data-slot="command-separator" className={cn("-mx-1 h-px bg-border", className)} {...props} />
}

function CommandItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        "group/command-item relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden pointer-coarse:min-h-(--size-row) select-none in-data-[slot=dialog-content]:rounded-lg! data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-selected:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-selected:*:[svg]:text-foreground",
        className
      )}
      {...props}
    >
      {children}
      <CheckIcon className="ml-auto opacity-0 group-has-data-[slot=command-shortcut]/command-item:hidden group-has-data-[slot=command-detail]/command-item:hidden group-data-[checked=true]/command-item:opacity-100" />
    </CommandPrimitive.Item>
  )
}

function CommandShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        "ml-auto text-xs tracking-widest text-muted-foreground group-data-selected/command-item:text-foreground",
        className
      )}
      {...props}
    />
  )
}

// Added. A line about the item at its end (the student's level, a
// booking's time, "Page"), quiet, 12 on 16, cut with an ellipsis before
// it pushes the item's name. Unlike CommandShortcut it is words, not keys.
function CommandDetail({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-detail"
      className={cn("ml-auto min-w-0 truncate pl-3 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

// Added. The foot of a palette: a thin rule, then the keys that work in it
// ("Enter to open", "Tab to change scope"), quiet, 12 on 16, spread with
// 12 between. Put Kbd hints in it. Hidden from the listbox, so it never
// takes the arrow keys.
function CommandFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="command-footer"
      className={cn(
        "-mx-1 -mb-1 mt-1 flex min-h-8 flex-wrap items-center gap-x-3 gap-y-1 border-t border-border px-3 py-2 text-xs text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Command,
  CommandFooter,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandDetail,
  CommandSeparator,
}
