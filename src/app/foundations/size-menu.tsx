"use client"

import type { ReactNode } from "react"
import { cn } from "cn"

import { menuLabel, menuPaper, menuRow } from "@/components/ui/dropdown-menu"

// A menu drawn open, in place, for the Size page: the paper, label and row
// classes dropdown-menu.tsx exports (an open Dropdown Menu floats over the
// page), as the Library's miniatures draw it. The first row carries the
// menu's hover. A client file, since those classes live in a client module.
function OpenMenu({ label, rows, rowPart }: { label: string; rows: { icon: ReactNode; name: string }[]; rowPart?: string }) {
  return (
    <div className={cn(menuPaper, "w-50")}>
      <div className={menuLabel}>{label}</div>
      {rows.map(({ icon, name }, index) => (
        <div key={name} data-size-part={index === 0 ? rowPart : undefined} className={cn(menuRow, index === 0 && "bg-popover-accent")}>
          {icon}
          {name}
        </div>
      ))}
    </div>
  )
}

export { OpenMenu }
