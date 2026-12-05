"use client"

import * as React from "react"

import { KeyboardIcon } from "@/components/site-icons"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { ShortcutKeys, ShortcutSheet, type ShortcutGroup } from "@/components/ui/shortcut-sheet"

import { Row } from "./row"

// Maré's back office.
const groups: ShortcutGroup[] = [
  {
    title: "Global",
    shortcuts: [
      { label: "Search", keys: ["⌘", "K"] },
      { label: "Fold the sidebar", keys: ["⌘", "B"] },
      { label: "Day or Night", keys: ["⌘", "⇧", "L"] },
      { label: "This list", keys: ["?"] },
    ],
  },
  {
    title: "Go to",
    shortcuts: [
      { label: "Calendar", keys: [["G"], ["C"]] },
      { label: "Bookings", keys: [["G"], ["B"]] },
      { label: "Inbox", keys: [["G"], ["I"]] },
      { label: "Payouts", keys: [["G"], ["P"]] },
    ],
  },
  {
    title: "Calendar",
    shortcuts: [
      { label: "New slot", keys: ["N"] },
      { label: "Hold for weather", keys: ["H"] },
      { label: "Previous week", keys: ["←"] },
      { label: "Next week", keys: ["→"] },
      { label: "Today", keys: ["T"] },
    ],
  },
  {
    title: "Table",
    shortcuts: [
      { label: "Row above", keys: ["↑"] },
      { label: "Row below", keys: ["↓"] },
      { label: "Open the row", keys: ["↵"] },
      { label: "Tick the row", keys: ["X"] },
      { label: "Tick every row", keys: ["⌘", "A"] },
      { label: "Close the panel", keys: ["Esc"] },
    ],
  },
]

function Sheet() {
  const [open, setOpen] = React.useState(false)
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        <KeyboardIcon data-icon="inline-start" />
        Keyboard shortcuts
        <Kbd>?</Kbd>
      </Button>
      <ShortcutSheet groups={groups} open={open} onOpenChange={setOpen} />
    </>
  )
}

function ShortcutSheetDemo() {
  return (
    <>
      <Row label="Opens on ? or from a button">
        <Sheet />
      </Row>
      <Row label="Keys alone, a press and a sequence">
        <div className="flex items-center gap-6 text-sm">
          <ShortcutKeys keys={["⌘", "⇧", "L"]} />
          <ShortcutKeys keys={[["G"], ["I"]]} />
        </div>
      </Row>
    </>
  )
}

export { ShortcutSheetDemo, groups as shortcutGroups }
