"use client"

import * as React from "react"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"
import { cn } from "cn"
import { asChild, type AsChild } from "@/components/ui/as-child"
import { ChevronRightIcon } from "@/components/icons"
import { growFromTrigger, useGenie, useMergedRefs } from "@/components/ui/use-genie"
import { useFluidHover } from "@/components/ui/use-fluid-hover"
import { useReducedMotionAttribute } from "@/components/ui/use-reduced-motion"
import { useStageTheme, withStageTheme } from "@/components/ui/stage-theme"

// Menu B, shared by Dropdown Menu, Context Menu and Menubar.
// Paper: the popover surface, a 1px paper edge, 12px corners, 6px padding.
const menuPaper =
  "rounded-xl border border-popover-border bg-popover p-1.5 text-popover-foreground shadow-paper"

// The open and close animation of Context Menu, which opens at the pointer:
// it grows from that point (growFromTrigger). Dropdown Menu and Menubar pour
// out of their trigger instead (Genie).
const menuMotion = cn("outline-none data-closed:overflow-hidden", growFromTrigger)

// Rows: 30 tall, 8px sides, 10px gap, a 14px muted leading icon. The paper
// hover is one highlight per open menu (MenuGlide) that glides between rows.
// Destructive rows carry the destructive token, and the highlight takes a red
// tint on them; their key caps take the red text always, and a red fill while
// the row is highlighted.
const menuRow =
  "relative flex h-(--size-row) cursor-default items-center gap-2.5 rounded-md px-2 text-sm outline-hidden select-none data-inset:pl-8 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5 *:[svg]:text-muted-foreground data-[variant=destructive]:text-destructive-ink data-[variant=destructive]:*:[svg]:text-destructive-ink [&[data-variant=destructive]_[data-slot=kbd]]:text-destructive-ink [&[data-variant=destructive][data-highlighted]_[data-slot=kbd]]:bg-destructive/15 dark:[&[data-variant=destructive][data-highlighted]_[data-slot=kbd]]:bg-destructive/25"

// The one hover highlight inside a menu's paper (António's fluid hover): it
// follows the highlighted row, pointer and keyboard both, 150ms on the drum
// curve between rows, fresh on entering, a 100ms fade on leaving the paper.
function useMenuGlide<C extends HTMLElement>() {
  return useFluidHover<C>({ follow: "[data-highlighted]", fade: true })
}

function MenuGlide() {
  return (
    <span
      aria-hidden="true"
      data-fluid-mark="hover"
      className="pointer-events-none absolute top-0 left-0 rounded-md bg-popover-accent opacity-0 data-[variant=destructive]:bg-destructive/10 dark:data-[variant=destructive]:bg-destructive/20"
    />
  )
}

// A chosen radio row: the selected fill, weight 500, its icon in the text token.
const menuRadioRow =
  "data-checked:bg-popover-selected data-checked:font-medium data-checked:data-highlighted:bg-popover-selected data-checked:*:[svg]:text-foreground"

const menuLabel = "flex h-(--size-row-label) items-center px-2 text-xs text-muted-foreground data-inset:pl-8"

const menuSeparator = "-mx-1.5 my-1 h-px bg-popover-border"

// Key caps sit on the selected fill, so they show on the paper and on a hovered row.
const menuShortcut = "ml-auto flex gap-0.5 *:[kbd]:bg-popover-selected"

// Callers that set a width keep it; the rest are at least 256 wide.
function menuWidth(className: unknown) {
  return typeof className === "string" && /(^|\s)w-/.test(className) ? undefined : "min-w-64"
}

// A checkbox row ends in a static small Switch, drawn like Switch at size sm
// and driven by the row's checked state. The row stays the one control.
function MenuSwitchMark() {
  return (
    <span
      aria-hidden="true"
      data-slot="menu-switch-mark"
      className="relative ml-auto inline-flex h-3.5 w-6 shrink-0 items-center rounded-md border border-transparent bg-control-edge transition-all group-data-checked/menu-check:bg-primary"
    >
      <span className="pointer-events-none block size-3 translate-x-0 rounded-sm bg-background transition-transform group-data-checked/menu-check:translate-x-[calc(100%-(--spacing(0.5)))] group-data-checked/menu-check:bg-primary-foreground dark:bg-muted-foreground dark:group-data-checked/menu-check:bg-primary-foreground" />
    </span>
  )
}

function DropdownMenu({ ...props }: MenuPrimitive.Root.Props) {
  return <MenuPrimitive.Root data-slot="dropdown-menu" {...props} />
}

function DropdownMenuPortal({ className, ...props }: MenuPrimitive.Portal.Props) {
  const stage = useStageTheme()
  return <MenuPrimitive.Portal data-slot="dropdown-menu-portal" className={withStageTheme(stage, className)} {...props} />
}

function DropdownMenuTrigger(props: AsChild<MenuPrimitive.Trigger.Props>) {
  return <MenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...asChild(props)} />
}

function DropdownMenuContent({
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
  anchor,
  className,
  children,
  ref,
  ...props
}: MenuPrimitive.Popup.Props &
  Pick<
    MenuPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "anchor"
  >) {
  const glide = useMenuGlide<HTMLDivElement>()
  const popup = useMergedRefs(glide, useGenie<HTMLDivElement>(), ref)
  const reducedScope = useReducedMotionAttribute()
  const stage = useStageTheme()
  return (
    <MenuPrimitive.Portal className={stage}>
      <MenuPrimitive.Positioner
        className="isolate z-50 outline-none"
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        anchor={anchor}
      >
        <MenuPrimitive.Popup
          ref={popup}
          {...reducedScope}
          data-slot="dropdown-menu-content"
          className={cn(
            "relative z-50 max-h-(--available-height) w-(--anchor-width) origin-(--transform-origin) overflow-x-hidden overflow-y-auto outline-none",
            menuPaper,
            menuWidth(className),
            className
          )}
          {...props}
        >
          <MenuGlide />
          {children}
        </MenuPrimitive.Popup>
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  )
}

function DropdownMenuGroup({ ...props }: MenuPrimitive.Group.Props) {
  return <MenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: MenuPrimitive.GroupLabel.Props & {
  inset?: boolean
}) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn(menuLabel, className)}
      {...props}
    />
  )
}

function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: AsChild<MenuPrimitive.Item.Props> & {
  inset?: boolean
  variant?: "default" | "destructive"
}) {
  return (
    <MenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn("group/dropdown-menu-item", menuRow, className)}
      {...asChild(props)}
    />
  )
}

function DropdownMenuSub({ ...props }: MenuPrimitive.SubmenuRoot.Props) {
  return <MenuPrimitive.SubmenuRoot data-slot="dropdown-menu-sub" {...props} />
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: MenuPrimitive.SubmenuTrigger.Props & {
  inset?: boolean
}) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(menuRow, "data-popup-open:bg-popover-accent", className)}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto" />
    </MenuPrimitive.SubmenuTrigger>
  )
}

// A submenu sits beside its menu, 4 clear of its edge, its first row level
// with the row that opened it (the paper's 6 padding and 1 border).
function DropdownMenuSubContent({
  align = "start",
  alignOffset = -7,
  side = "right",
  sideOffset = 11,
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuContent>) {
  return (
    <DropdownMenuContent
      data-slot="dropdown-menu-sub-content"
      className={cn("w-auto min-w-24", className)}
      align={align}
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      {...props}
    />
  )
}

function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  inset,
  ...props
}: MenuPrimitive.CheckboxItem.Props & {
  inset?: boolean
}) {
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      data-inset={inset}
      className={cn("group/menu-check", menuRow, className)}
      checked={checked}
      {...props}
    >
      {children}
      <MenuSwitchMark />
    </MenuPrimitive.CheckboxItem>
  )
}

function DropdownMenuRadioGroup({ ...props }: MenuPrimitive.RadioGroup.Props) {
  return (
    <MenuPrimitive.RadioGroup
      data-slot="dropdown-menu-radio-group"
      {...props}
    />
  )
}

// No indicator: the chosen row shows by its fill and weight. variant
// destructive gives it the red text, as Dropdown Menu Item's.
function DropdownMenuRadioItem({
  className,
  children,
  inset,
  variant = "default",
  ...props
}: MenuPrimitive.RadioItem.Props & {
  inset?: boolean
  variant?: "default" | "destructive"
}) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(menuRow, menuRadioRow, className)}
      {...props}
    >
      {children}
    </MenuPrimitive.RadioItem>
  )
}

function DropdownMenuSeparator({
  className,
  ...props
}: MenuPrimitive.Separator.Props) {
  return (
    <MenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn(menuSeparator, className)}
      {...props}
    />
  )
}

// Holds António Kbd key caps, one per key.
function DropdownMenuShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn(menuShortcut, className)}
      {...props}
    />
  )
}

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  MenuSwitchMark,
  MenuGlide,
  useMenuGlide,
  menuPaper,
  menuMotion,
  menuRow,
  menuRadioRow,
  menuLabel,
  menuSeparator,
  menuShortcut,
  menuWidth,
}
