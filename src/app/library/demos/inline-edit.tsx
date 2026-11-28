"use client"

import { InlineEdit } from "@/components/ui/inline-edit"

import { Row } from "./row"

// Saving is pretend: 700ms, and an empty name is turned down.
function save(value: string) {
  return new Promise<string | void>((resolve) =>
    window.setTimeout(() => resolve(value.trim() ? undefined : "A name is needed."), 700)
  )
}

function InlineEditDemo() {
  return (
    <>
      <Row label="Title size, click or press Enter to edit">
        <div className="w-96 px-2">
          <InlineEdit aria-label="Release name" size="title" defaultValue="Maré 2.4" onSave={save} />
        </div>
      </Row>
      <Row label="Body size">
        <div className="w-96 px-2">
          <InlineEdit aria-label="Instructor" defaultValue="Miguel Costa" onSave={save} />
        </div>
      </Row>
      <Row label="Empty">
        <div className="w-96 px-2">
          <InlineEdit aria-label="Summary" placeholder="Add a summary" onSave={save} />
        </div>
      </Row>
      <Row label="Saving">
        <div className="w-96 px-2">
          <InlineEdit aria-label="Release name, saving" size="title" defaultValue="Maré 2.4" defaultEditing saving />
        </div>
      </Row>
      <Row label="Error">
        <div className="w-96 px-2">
          <InlineEdit aria-label="Instructor, error" placeholder="Add an instructor" defaultEditing error="A name is needed." />
        </div>
      </Row>
    </>
  )
}

export { InlineEditDemo }
