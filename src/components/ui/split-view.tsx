"use client"

import * as React from "react"
import { cn } from "cn"

import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { ScrollProgress } from "@/components/ui/scroll-progress"

// Split View: a list pane and a detail pane on Resizable, as Resizable is.
// The list scrolls with António's ticks; the picked row takes the selected
// fill and aria-current. The detail pane shows the picked item, or an empty
// state when nothing is picked. Give the parent a height.

function SplitView({ className, children, ...props }: React.ComponentProps<typeof ResizablePanelGroup>) {
  return (
    <ResizablePanelGroup
      orientation="horizontal"
      data-slot="split-view"
      className={cn("rounded-xl border", className)}
      {...props}
    >
      {children}
    </ResizablePanelGroup>
  )
}

// The list pane: 35 percent wide by default, never under 176px.
function SplitViewList({
  label,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof ResizablePanel>, "children"> & { label: string; children: React.ReactNode }) {
  return (
    <>
      <ResizablePanel defaultSize="35%" minSize={176} {...props}>
        <ScrollProgress className={cn("h-full", className)}>
          <ul aria-label={label} className="flex flex-col gap-0.5 p-1.5">
            {children}
          </ul>
        </ScrollProgress>
      </ResizablePanel>
      <ResizableHandle />
    </>
  )
}

function SplitViewItem({
  selected,
  className,
  children,
  ...props
}: React.ComponentProps<"button"> & { selected?: boolean }) {
  return (
    <li>
      <button
        type="button"
        aria-current={selected || undefined}
        data-slot="split-view-item"
        className={cn(
          "flex w-full min-w-0 flex-col items-start gap-0.5 rounded-md px-2.5 py-2 text-left text-sm transition-colors duration-quick outline-none hover:bg-accent aria-current:bg-selected",
          className
        )}
        {...props}
      >
        {children}
      </button>
    </li>
  )
}

function SplitViewDetail({ className, children, ...props }: React.ComponentProps<typeof ResizablePanel>) {
  return (
    <ResizablePanel defaultSize="65%" minSize={240} {...props}>
      <ScrollProgress className="h-full">
        <div data-slot="split-view-detail" className={cn("flex min-h-full flex-col p-5", className)}>
          {children}
        </div>
      </ScrollProgress>
    </ResizablePanel>
  )
}

export { SplitView, SplitViewList, SplitViewItem, SplitViewDetail }
