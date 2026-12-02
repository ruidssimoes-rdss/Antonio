"use client"

import type { ReactNode } from "react"
import { cn } from "cn"

import { CalendarIcon, CopyIcon, PencilIcon, TrashIcon } from "@/components/icons"
import { Checkbox } from "@/components/ui/checkbox"
import { menuLabel, menuPaper, menuRow, menuSeparator, menuShortcut } from "@/components/ui/dropdown-menu"
import { Kbd } from "@/components/ui/kbd"
import { Menubar, MenubarMenu, MenubarTrigger } from "@/components/ui/menubar"

// Menus drawn open, in place, for the Corners page: the paper, label, row,
// separator and shortcut classes dropdown-menu.tsx exports (an open
// Dropdown Menu floats over the page), as the Size page and the Library's
// miniatures draw them. A client file, since those classes live in a
// client module. The first row carries the menu's hover.

function Row({ children, hover = false, className, part }: { children: ReactNode; hover?: boolean; className?: string; part?: string }) {
  return (
    <div data-corner={part} className={cn(menuRow, hover && "bg-popover-accent", className)}>
      {children}
    </div>
  )
}

// The menu in the real piece: a label, two checkbox rows with their keys,
// a rule and one more row.
function ViewMenu() {
  return (
    <div data-corner="menu" className={cn(menuPaper, "w-60")}>
      <div className={menuLabel}>View</div>
      <Row hover part="row">
        <Checkbox defaultChecked aria-label="Show weekends" tabIndex={-1} />
        Show weekends
        <span className={menuShortcut}>
          <Kbd>W</Kbd>
        </span>
      </Row>
      <Row>
        <Checkbox aria-label="Show cancelled" tabIndex={-1} />
        Show cancelled
        <span className={menuShortcut}>
          <Kbd>C</Kbd>
        </span>
      </Row>
      <div className={menuSeparator} />
      <Row>
        <CalendarIcon />
        Go to today
        <span className={menuShortcut}>
          <Kbd>T</Kbd>
        </span>
      </Row>
    </div>
  )
}

// One row in a paper, for Nesting. rowClassName breaks the rule on purpose.
function NestMenu({ rowClassName }: { rowClassName?: string }) {
  return (
    <div data-corner="nest-paper" className={cn(menuPaper, "w-50")}>
      <Row hover part="nest-row" className={rowClassName}>
        Show weekends
      </Row>
    </div>
  )
}

// Nesting's real piece: a Menubar as shipped, its first trigger lit with
// the bar's own hover fill (bg-muted), as a pointer on it would.
function NestMenubar() {
  return (
    <Menubar data-corner="nest-bar">
      {["Lessons", "Schools", "View"].map((name, index) => (
        <MenubarMenu key={name}>
          <MenubarTrigger data-corner={index === 0 ? "nest-trigger" : undefined} className={index === 0 ? "bg-muted" : undefined}>
            {name}
          </MenubarTrigger>
        </MenubarMenu>
      ))}
    </Menubar>
  )
}

// Do and don't: the same three rows; wrong puts pill rows in a 4 paper,
// local on purpose.
function ActionMenu({ wrong = false }: { wrong?: boolean }) {
  const rows = [
    { icon: <PencilIcon />, name: "Rename" },
    { icon: <CopyIcon />, name: "Duplicate" },
    { icon: <TrashIcon />, name: "Delete" },
  ]
  return (
    <div className={cn(menuPaper, "w-55", wrong && "rounded-sm")}>
      {rows.map(({ icon, name }, index) => (
        <Row key={name} hover={index === 0} className={wrong ? "rounded-full" : undefined}>
          {icon}
          {name}
        </Row>
      ))}
    </div>
  )
}

export { ActionMenu, NestMenu, NestMenubar, ViewMenu }
