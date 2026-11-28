"use client"

import { TagsInput } from "@/components/ui/tags-input"

import { Row } from "./row"

const spots = ["Arrifana", "Baleal", "Carcavelos", "Costa da Caparica", "Ericeira", "Foz do Arelho", "Nazaré", "Peniche", "Sagres"]

function TagsInputDemo() {
  return (
    <>
      <Row label="Type and press Enter, Backspace removes the last">
        <TagsInput aria-label="Labels" placeholder="Add a label" defaultValue={["Maré 2.4", "iOS"]} />
      </Row>
      <Row label="Max count, 3">
        <TagsInput aria-label="Reviewers" max={3} defaultValue={["Inês Carvalho", "Design", "Support"]} />
        <TagsInput aria-label="Owners" placeholder="Add an owner" max={3} defaultValue={["Tiago Mendes"]} />
      </Row>
      <Row label="With suggestions, pick several">
        <TagsInput aria-label="Surf spots" placeholder="Add a spot" suggestions={spots} defaultValue={["Ericeira", "Peniche"]} />
      </Row>
      <Row label="Empty">
        <TagsInput aria-label="Topics" placeholder="Add a topic" />
      </Row>
      <Row label="Disabled">
        <TagsInput aria-label="Labels, disabled" defaultValue={["Maré 2.4", "iOS"]} disabled />
      </Row>
    </>
  )
}

export { TagsInputDemo }
