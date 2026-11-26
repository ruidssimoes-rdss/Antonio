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

function ResizableDemo() {
  return (
    <>
      <Row label="Horizontal">
        <ResizablePanelGroup orientation="horizontal" className="h-48 max-w-md rounded-lg border">
          <ResizablePanel defaultSize="30%">
            <Pane>Library</Pane>
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize="70%">
            <Pane>Button</Pane>
          </ResizablePanel>
        </ResizablePanelGroup>
      </Row>
      <Row label="Vertical">
        <ResizablePanelGroup orientation="vertical" className="h-48 max-w-md rounded-lg border">
          <ResizablePanel defaultSize="30%">
            <Pane>Preview</Pane>
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize="70%">
            <Pane>Code</Pane>
          </ResizablePanel>
        </ResizablePanelGroup>
      </Row>
      <Row label="With a handle">
        <ResizablePanelGroup orientation="horizontal" className="h-48 max-w-md rounded-lg border">
          <ResizablePanel defaultSize="50%">
            <Pane>Day</Pane>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize="50%">
            <Pane>Night</Pane>
          </ResizablePanel>
        </ResizablePanelGroup>
      </Row>
      <Row label="Nested">
        <ResizablePanelGroup orientation="horizontal" className="h-48 max-w-md rounded-lg border">
          <ResizablePanel defaultSize="40%">
            <Pane>Foundations</Pane>
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize="60%">
            <ResizablePanelGroup orientation="vertical">
              <ResizablePanel defaultSize="40%">
                <Pane>Tokens</Pane>
              </ResizablePanel>
              <ResizableHandle />
              <ResizablePanel defaultSize="60%">
                <Pane>Type</Pane>
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      </Row>
    </>
  )
}

export { ResizableDemo }
