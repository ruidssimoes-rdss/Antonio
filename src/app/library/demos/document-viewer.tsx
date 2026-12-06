"use client"

import * as React from "react"

import { ExternalLinkIcon, UploadIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { DocumentViewer, type DocumentMark } from "@/components/ui/document-viewer"

import { Row } from "./row"
import { ScanPage } from "./scan-page"

const pages = [
  { id: "p1", width: 595, height: 842, content: <ScanPage page={1} /> },
  { id: "p2", width: 595, height: 842, content: <ScanPage page={2} /> },
]

// The two lines that do not match the delivery note, boxed in the page's
// own units (a line's row on the scan: 272 down, 24 apart).
const marks: DocumentMark[] = [
  { id: "board-7", page: "p1", x: 62, y: 296, width: 471, height: 22, label: "Soft-top board 7'0, invoiced at €195.00, agreed €185.00" },
  { id: "leash", page: "p1", x: 62, y: 320, width: 471, height: 22, label: "Leash 8ft, invoiced 10, received 8" },
]

// A press on a mark picks it; a second press lets it go. Nothing is picked
// at first, so the viewer does not scroll on load.
function MarksDemo() {
  const [active, setActive] = React.useState<string | null>(null)
  return (
    <Row label="Marks: two lines that differ, press one to pick it">
      <div className="h-140 w-120 max-w-full overflow-y-auto rounded-xl border bg-sheet px-6 pb-6">
        <DocumentViewer
          pages={pages}
          marks={marks}
          activeMark={active}
          onMarkSelect={(id) => setActive((current) => (current === id ? null : id))}
        />
      </div>
    </Row>
  )
}

// A two page invoice in a box the height of a panel: the toolbar stays on
// top while the pages scroll.
function DocumentViewerDemo() {
  return (
    <>
    <Row label="A scanned invoice, with its file tools">
      <div className="h-140 w-120 max-w-full overflow-y-auto rounded-xl border bg-sheet px-6 pb-6">
        <DocumentViewer
          pages={pages}
          name="atlantico-pranchas-invoice-AP-2026-118.pdf"
          tools={
            <>
              <Button variant="ghost" size="icon" aria-label="Replace the scan">
                <UploadIcon />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Open in a new tab">
                <ExternalLinkIcon />
              </Button>
            </>
          }
        />
      </div>
    </Row>
    <MarksDemo />
    </>
  )
}

export { DocumentViewerDemo }
