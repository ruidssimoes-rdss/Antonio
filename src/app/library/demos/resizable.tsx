"use client"

import { useState, type ReactNode } from "react"

import { Button } from "@/components/ui/button"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  forgetLearnedWidths,
} from "@/components/ui/resizable"
import { SplitView, SplitViewDetail, SplitViewItem, SplitViewList } from "@/components/ui/split-view"

import { Row } from "./row"

function Pane({ children }: { children: string }) {
  return (
    <div className="flex h-full items-center justify-center p-6">
      <span className="text-sm font-medium">{children}</span>
    </div>
  )
}

// The group sizes itself to 100% of its parent, so the parent sets the height.
function Frame({ children }: { children: ReactNode }) {
  return <div className="h-48 w-md max-w-full">{children}</div>
}

// Smallest sizes that keep every label and its padding whole, in px.
const minWide = 128
const minTall = 64

const threads = [
  "Ericeira school sync",
  "Refund, Sat lesson",
  "Weather hold, Peniche",
  "December payouts",
  "Maré 2.4 review",
  "1:1 with Inês Carvalho",
]

// Learns: a list and detail on Split View, whose group has an id, so the
// learned width is kept in this browser.
function Learns() {
  const [picked, setPicked] = useState(threads[0])
  const [width, setWidth] = useState<number | null>(null)
  return (
    <div className="flex w-2xl max-w-full flex-col gap-2.5">
      <div className="h-64">
        <SplitView id="library-resizable-learns">
          <SplitViewList label="Threads" onResize={(size) => setWidth(Math.round(size.inPixels))}>
            {threads.map((thread) => (
              <SplitViewItem key={thread} selected={thread === picked} onClick={() => setPicked(thread)}>
                <span className="w-full truncate">{thread}</span>
              </SplitViewItem>
            ))}
          </SplitViewList>
          <SplitViewDetail>
            <h3 className="text-[length:var(--text-section)] leading-(--text-section--line-height) tracking-(--text-section--letter-spacing) font-medium">{picked}</h3>
            <p className="mt-1 text-sm text-muted-foreground">Replies go out on Monday.</p>
          </SplitViewDetail>
        </SplitView>
      </div>
      <div className="flex items-center gap-3">
        <p className="flex-1 text-xs text-muted-foreground">
          Let go near the same width three times. The edge then holds there; a short pause lets go.
        </p>
        <span className="text-xs text-muted-foreground tabular-nums">{width === null ? "" : `${width}px`}</span>
        <Button variant="ghost" size="sm" onClick={() => forgetLearnedWidths("library-resizable-learns")}>
          Forget learned width
        </Button>
      </div>
    </div>
  )
}

function ResizableDemo() {
  return (
    <>
      <Row label="Learns">
        <Learns />
      </Row>
      <Row label="Horizontal">
        <Frame>
          <ResizablePanelGroup orientation="horizontal" className="rounded-lg border">
            <ResizablePanel defaultSize="30%" minSize={minWide}>
              <Pane>Bookings</Pane>
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel defaultSize="70%" minSize={minWide}>
              <Pane>Lesson</Pane>
            </ResizablePanel>
          </ResizablePanelGroup>
        </Frame>
      </Row>
      <Row label="Vertical">
        <Frame>
          <ResizablePanelGroup orientation="vertical" className="rounded-lg border">
            <ResizablePanel defaultSize="40%" minSize={minTall}>
              <Pane>Tide chart</Pane>
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel defaultSize="60%" minSize={minTall}>
              <Pane>Lessons</Pane>
            </ResizablePanel>
          </ResizablePanelGroup>
        </Frame>
      </Row>
      <Row label="With a handle">
        <Frame>
          <ResizablePanelGroup orientation="horizontal" className="rounded-lg border">
            <ResizablePanel defaultSize="50%" minSize={minWide}>
              <Pane>Ericeira</Pane>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize="50%" minSize={minWide}>
              <Pane>Peniche</Pane>
            </ResizablePanel>
          </ResizablePanelGroup>
        </Frame>
      </Row>
      <Row label="Nested">
        <Frame>
          <ResizablePanelGroup orientation="horizontal" className="rounded-lg border">
            <ResizablePanel defaultSize="40%" minSize={160}>
              <Pane>Schools</Pane>
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel defaultSize="60%" minSize={minWide}>
              <ResizablePanelGroup orientation="vertical">
                <ResizablePanel defaultSize="50%" minSize={minTall}>
                  <Pane>Instructors</Pane>
                </ResizablePanel>
                <ResizableHandle />
                <ResizablePanel defaultSize="50%" minSize={minTall}>
                  <Pane>Boards</Pane>
                </ResizablePanel>
              </ResizablePanelGroup>
            </ResizablePanel>
          </ResizablePanelGroup>
        </Frame>
      </Row>
    </>
  )
}

export { ResizableDemo }
