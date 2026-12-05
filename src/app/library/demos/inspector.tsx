"use client"

import { CopyButton } from "@/components/ui/copy-button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Inspector, InspectorDate, InspectorItem, InspectorSelect, InspectorText, InspectorValue, type InspectorOption } from "@/components/ui/inspector"
import { StatusDot } from "@/components/ui/status-dot"
import { Text } from "@/components/ui/text"

import { Row, demoColumns } from "./row"

const statuses: InspectorOption[] = [
  { value: "open", label: "Open", icon: <StatusDot tone="success" /> },
  { value: "full", label: "Full", icon: <StatusDot tone="warning" /> },
  { value: "held", label: "Held for weather", icon: <StatusDot tone="info" fill="half" /> },
  { value: "cancelled", label: "Cancelled", icon: <StatusDot tone="destructive" fill="ring" /> },
]

const person = (initials: string) => (
  <Avatar size="sm" className="size-5">
    <AvatarFallback className="text-tag">{initials}</AvatarFallback>
  </Avatar>
)

const instructors: InspectorOption[] = [
  { value: "ana", label: "Ana Vieira", icon: person("AV") },
  { value: "rita", label: "Rita Gomes", icon: person("RG") },
  { value: "tiago", label: "Tiago Neves", icon: person("TN") },
]

const levels: InspectorOption[] = [
  { value: "beginner", label: "Beginner" },
  { value: "improver", label: "Improver" },
  { value: "advanced", label: "Advanced" },
]

// A calendar slot's properties, as the Right Panel's Inspector kind shows them.
function Slot({ layout }: { layout?: "columns" | "stacked" }) {
  return (
    <Inspector layout={layout}>
      <InspectorItem label="Status">
        <InspectorSelect options={statuses} defaultValue="open" />
      </InspectorItem>
      <InspectorItem label="Title">
        <InspectorText defaultValue="Improver group, Saturday" />
      </InspectorItem>
      <InspectorItem label="Date">
        <InspectorDate defaultValue={new Date(2026, 11, 5)} />
      </InspectorItem>
      <InspectorItem label="Instructor">
        <InspectorSelect options={instructors} defaultValue="ana" />
      </InspectorItem>
      <InspectorItem label="Level">
        <InspectorSelect options={levels} defaultValue="improver" />
      </InspectorItem>
      <InspectorItem label="Meeting point">
        <InspectorText placeholder="Add a meeting point" />
      </InspectorItem>
      <InspectorItem label="Review by">
        <InspectorDate placeholder="No date" />
      </InspectorItem>
      <InspectorItem label="ID">
        <InspectorValue>
          <Text inline mono>
            slot_7f3a92
          </Text>
          <CopyButton value="slot_7f3a92" label="Copy ID" size="icon-xs" />
        </InspectorValue>
      </InspectorItem>
      <InspectorItem label="Created">
        <InspectorValue>28 Nov 2026, 14:02</InspectorValue>
      </InspectorItem>
    </Inspector>
  )
}

function InspectorDemo() {
  return (
    <div className={demoColumns.md}>
      <Row label="A slot, every kind of value">
        <div className="w-full max-w-sm">
          <Slot />
        </div>
      </Row>
      <Row label="A save that fails">
        <div className="w-full max-w-sm">
          <Inspector>
            <InspectorItem label="Capacity">
              <InspectorText
                defaultValue="8"
                defaultEditing
                error="The slot has 9 bookings. Move one before lowering the capacity."
              />
            </InspectorItem>
            <InspectorItem label="Beach">
              <InspectorText defaultValue="Ribeira d'Ilhas" />
            </InspectorItem>
          </Inspector>
        </div>
      </Row>
      <Row label="Stacked, for a narrow panel">
        <div className="w-64">
          <Slot layout="stacked" />
        </div>
      </Row>
    </div>
  )
}

export { InspectorDemo }
