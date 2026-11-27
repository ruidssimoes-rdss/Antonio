"use client"

import * as React from "react"

import { LayoutListIcon } from "@/components/icons"
import { Badge } from "@/components/ui/badge"
import { DescriptionDetails, DescriptionItem, DescriptionList, DescriptionTerm } from "@/components/ui/description-list"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { SplitView, SplitViewDetail, SplitViewItem, SplitViewList } from "@/components/ui/split-view"

import { Row } from "./row"

const pieces = [
  { id: "banner", name: "Banner", group: "Feedback", status: "Built", note: "A full width notice with an action." },
  { id: "meter", name: "Meter", group: "Feedback", status: "In review", note: "Storage and quota use, with thresholds." },
  { id: "stepper", name: "Stepper", group: "Navigation", status: "In review", note: "Done, current, upcoming and error steps." },
  { id: "toolbar", name: "Toolbar", group: "Actions", status: "Draft", note: "Formatting buttons with arrow key moves." },
  { id: "link", name: "Link", group: "Navigation", status: "Built", note: "Inline, standalone and external links." },
  { id: "copy-button", name: "Copy Button", group: "Actions", status: "Built", note: "A copied state for a moment." },
  { id: "status-dot", name: "Status Dot", group: "Feedback", status: "Draft", note: "Four tones and neutral, no pulse." },
]

function Demo({ initial }: { initial: string | null }) {
  const [selected, setSelected] = React.useState<string | null>(initial)
  const piece = pieces.find((p) => p.id === selected)
  return (
    <div className="h-80 w-2xl max-w-full">
      <SplitView>
        <SplitViewList label="Pieces">
          {pieces.map((p) => (
            <SplitViewItem key={p.id} selected={p.id === selected} onClick={() => setSelected(p.id)}>
              <span className="font-medium">{p.name}</span>
              <span className="text-xs text-muted-foreground">{p.group}</span>
            </SplitViewItem>
          ))}
        </SplitViewList>
        <SplitViewDetail>
          {piece ? (
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h3 className="text-base font-medium">{piece.name}</h3>
                <p className="text-sm text-muted-foreground">{piece.note}</p>
              </div>
              <DescriptionList layout="columns">
                <DescriptionItem>
                  <DescriptionTerm>Group</DescriptionTerm>
                  <DescriptionDetails>{piece.group}</DescriptionDetails>
                </DescriptionItem>
                <DescriptionItem>
                  <DescriptionTerm>Status</DescriptionTerm>
                  <DescriptionDetails>
                    <Badge variant={piece.status === "Built" ? "default" : piece.status === "Draft" ? "outline" : "secondary"}>
                      {piece.status}
                    </Badge>
                  </DescriptionDetails>
                </DescriptionItem>
                <DescriptionItem>
                  <DescriptionTerm>Owner</DescriptionTerm>
                  <DescriptionDetails>Tomás Amaro</DescriptionDetails>
                </DescriptionItem>
              </DescriptionList>
            </div>
          ) : (
            <Empty className="flex-1">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <LayoutListIcon />
                </EmptyMedia>
                <EmptyTitle>No piece picked</EmptyTitle>
                <EmptyDescription>Pick a piece from the list to see its details here.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          )}
        </SplitViewDetail>
      </SplitView>
    </div>
  )
}

function SplitViewDemo() {
  return (
    <>
      <Row label="A selected item">
        <Demo initial="meter" />
      </Row>
      <Row label="Nothing picked yet">
        <Demo initial={null} />
      </Row>
    </>
  )
}

export { SplitViewDemo }
