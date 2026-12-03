"use client"

import { ExternalLinkIcon, UploadIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { DocumentViewer } from "@/components/ui/document-viewer"

import { Row } from "./row"
import { ScanPage } from "./scan-page"

// A two page invoice in a box the height of a panel: the toolbar stays on
// top while the pages scroll.
function DocumentViewerDemo() {
  return (
    <Row label="A scanned invoice, with its file tools">
      <div className="h-140 w-120 max-w-full overflow-y-auto rounded-xl border bg-sheet px-6 pb-6">
        <DocumentViewer
          pages={[
            { id: "p1", width: 595, height: 842, content: <ScanPage page={1} /> },
            { id: "p2", width: 595, height: 842, content: <ScanPage page={2} /> },
          ]}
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
  )
}

export { DocumentViewerDemo }
