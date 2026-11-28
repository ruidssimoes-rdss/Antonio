"use client"

import { TagsInput } from "@/components/ui/tags-input"

import { Row } from "./row"

const pieces = ["Button", "Card", "Date Picker", "Dialog", "Number Field", "Select", "Table", "Tabs", "Time Picker"]

function TagsInputDemo() {
  return (
    <>
      <Row label="Type and press Enter, Backspace removes the last">
        <TagsInput aria-label="Labels" placeholder="Add a label" defaultValue={["Release 1.0", "Night"]} />
      </Row>
      <Row label="Max count, 3">
        <TagsInput aria-label="Reviewers" max={3} defaultValue={["Tomás Amaro", "Design", "Motion"]} />
        <TagsInput aria-label="Owners" placeholder="Add an owner" max={3} defaultValue={["Tomás Amaro"]} />
      </Row>
      <Row label="With suggestions, pick several">
        <TagsInput aria-label="Pieces" placeholder="Add a piece" suggestions={pieces} defaultValue={["Button", "Card"]} />
      </Row>
      <Row label="Empty">
        <TagsInput aria-label="Topics" placeholder="Add a topic" />
      </Row>
      <Row label="Disabled">
        <TagsInput aria-label="Labels, disabled" defaultValue={["Release 1.0", "Night"]} disabled />
      </Row>
    </>
  )
}

export { TagsInputDemo }
