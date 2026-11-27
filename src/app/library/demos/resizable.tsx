import type { ReactNode } from "react"

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"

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

function ResizableDemo() {
  return (
    <>
      <Row label="Horizontal">
        <Frame>
          <ResizablePanelGroup orientation="horizontal" className="rounded-lg border">
            <ResizablePanel defaultSize="30%" minSize={minWide}>
              <Pane>Library</Pane>
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel defaultSize="70%" minSize={minWide}>
              <Pane>Button</Pane>
            </ResizablePanel>
          </ResizablePanelGroup>
        </Frame>
      </Row>
      <Row label="Vertical">
        <Frame>
          <ResizablePanelGroup orientation="vertical" className="rounded-lg border">
            <ResizablePanel defaultSize="40%" minSize={minTall}>
              <Pane>Preview</Pane>
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel defaultSize="60%" minSize={minTall}>
              <Pane>Code</Pane>
            </ResizablePanel>
          </ResizablePanelGroup>
        </Frame>
      </Row>
      <Row label="With a handle">
        <Frame>
          <ResizablePanelGroup orientation="horizontal" className="rounded-lg border">
            <ResizablePanel defaultSize="50%" minSize={minWide}>
              <Pane>Day</Pane>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize="50%" minSize={minWide}>
              <Pane>Night</Pane>
            </ResizablePanel>
          </ResizablePanelGroup>
        </Frame>
      </Row>
      <Row label="Nested">
        <Frame>
          <ResizablePanelGroup orientation="horizontal" className="rounded-lg border">
            <ResizablePanel defaultSize="40%" minSize={160}>
              <Pane>Foundations</Pane>
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel defaultSize="60%" minSize={minWide}>
              <ResizablePanelGroup orientation="vertical">
                <ResizablePanel defaultSize="50%" minSize={minTall}>
                  <Pane>Tokens</Pane>
                </ResizablePanel>
                <ResizableHandle />
                <ResizablePanel defaultSize="50%" minSize={minTall}>
                  <Pane>Type</Pane>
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
