"use client"

import * as React from "react"

import { LayoutListIcon } from "@/components/site-icons"
import { Badge } from "@/components/ui/badge"
import { DescriptionDetails, DescriptionItem, DescriptionList, DescriptionTerm } from "@/components/ui/description-list"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { SplitView, SplitViewDetail, SplitViewItem, SplitViewList } from "@/components/ui/split-view"

import { Row } from "./row"

const tickets = [
  { id: "refund", name: "Refund", group: "Payments", status: "Solved", note: "A lesson in Peniche cancelled for a weather hold." },
  { id: "wetsuit", name: "Wetsuit size", group: "Bookings", status: "Open", note: "Swap an M for an L on Sat 5 Dec, Ericeira." },
  { id: "reschedule", name: "Reschedule", group: "Bookings", status: "Open", note: "Move a Beginner lesson to Sun 6 Dec, 10:00." },
  { id: "invoice", name: "Invoice copy", group: "Payments", status: "New", note: "A company invoice for €1,240.00." },
  { id: "sign-in", name: "Sign in on iOS", group: "App", status: "Solved", note: "The sign in code arrived late on iOS." },
  { id: "group", name: "Group booking", group: "Bookings", status: "Solved", note: "Six students, Improver, Carcavelos." },
  { id: "payout", name: "School payout", group: "Payments", status: "New", note: "Sagres asks when the November payout lands." },
]

function Demo({ initial }: { initial: string | null }) {
  const [selected, setSelected] = React.useState<string | null>(initial)
  const ticket = tickets.find((p) => p.id === selected)
  return (
    <div className="h-80 w-2xl max-w-full">
      <SplitView>
        <SplitViewList label="Tickets">
          {tickets.map((p) => (
            <SplitViewItem key={p.id} selected={p.id === selected} onClick={() => setSelected(p.id)}>
              <span className="font-medium">{p.name}</span>
              <span className="text-xs text-muted-foreground">{p.group}</span>
            </SplitViewItem>
          ))}
        </SplitViewList>
        <SplitViewDetail>
          {ticket ? (
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h3 className="text-base font-medium">{ticket.name}</h3>
                <p className="text-sm text-muted-foreground">{ticket.note}</p>
              </div>
              <DescriptionList layout="columns">
                <DescriptionItem>
                  <DescriptionTerm>Topic</DescriptionTerm>
                  <DescriptionDetails>{ticket.group}</DescriptionDetails>
                </DescriptionItem>
                <DescriptionItem>
                  <DescriptionTerm>Status</DescriptionTerm>
                  <DescriptionDetails>
                    <Badge variant={ticket.status === "Solved" ? "default" : ticket.status === "New" ? "outline" : "secondary"}>
                      {ticket.status}
                    </Badge>
                  </DescriptionDetails>
                </DescriptionItem>
                <DescriptionItem>
                  <DescriptionTerm>Owner</DescriptionTerm>
                  <DescriptionDetails>Rafael Sousa</DescriptionDetails>
                </DescriptionItem>
              </DescriptionList>
            </div>
          ) : (
            <Empty className="flex-1">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <LayoutListIcon />
                </EmptyMedia>
                <EmptyTitle>No ticket picked</EmptyTitle>
                <EmptyDescription>Pick a ticket from the list to see its details here.</EmptyDescription>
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
        <Demo initial="wetsuit" />
      </Row>
      <Row label="Nothing picked yet">
        <Demo initial={null} />
      </Row>
    </>
  )
}

export { SplitViewDemo }
