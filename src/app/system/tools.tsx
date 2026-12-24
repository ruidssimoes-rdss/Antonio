"use client"

import { useSyncExternalStore, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { cn } from "cn"

import { iconButton } from "./example"
import { Tip } from "./tip"

const still = () => () => {}

// A page's own tools, in the bar beside Night. The bar has no room for them
// under 1024, so there they stand at the head of the page.
function Tools({ children }: { children: ReactNode }) {
  const bar = useSyncExternalStore(still, () => document.getElementById("site-tools"), () => null)
  return (
    <>
      {bar && createPortal(children, bar)}
      <div className="absolute -top-2.5 right-0 z-1 flex lg:hidden">{children}</div>
    </>
  )
}

// One of them. pressed is for a choice among several.
function Tool({ label, pressed, onClick, children }: { label: string; pressed?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <Tip label={label}>
      <button type="button" aria-label={label} aria-pressed={pressed} onClick={onClick} className={cn(iconButton, "text-muted-foreground hover:text-foreground aria-pressed:bg-muted aria-pressed:text-foreground max-lg:size-11 max-lg:[&_svg]:size-5")}>
        {children}
      </button>
    </Tip>
  )
}

export { Tool, Tools }
