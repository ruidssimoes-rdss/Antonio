"use client"

import * as React from "react"

import { InlineSelect, InlineSelectContent, InlineSelectItem, InlineSelectTrigger, InlineSelectValue } from "@/components/ui/inline-select"

import { Row } from "./row"

const levels = ["Beginner", "Improver", "Intermediate", "Advanced"]
const beaches = ["Carcavelos", "Costa da Caparica", "Ericeira", "Peniche"]

function InlineSelectDemo() {
  const [level, setLevel] = React.useState("Improver")
  const [beach, setBeach] = React.useState("Ericeira")

  return (
    <>
      <Row label="In a booking row">
        {/* On a narrow screen the row wraps whole parts, never inside one. */}
        <div className="flex w-md max-w-full flex-wrap items-center gap-x-4 gap-y-1 rounded-lg border px-3 py-2 text-sm whitespace-nowrap">
          <span className="font-medium">Tomás Amaro</span>
          <span className="text-muted-foreground">Sat 5 Dec, 9:00</span>
          <span className="text-muted-foreground">Ericeira</span>
          <span className="ml-auto">
            <InlineSelect value={level} onValueChange={(value) => value && setLevel(value)}>
              <InlineSelectTrigger aria-label={`Lesson level, ${level}`}>
                <InlineSelectValue />
              </InlineSelectTrigger>
              <InlineSelectContent>
                {levels.map((item) => (
                  <InlineSelectItem key={item} value={item}>
                    {item}
                  </InlineSelectItem>
                ))}
              </InlineSelectContent>
            </InlineSelect>
          </span>
        </div>
      </Row>
      <Row label="In a sentence">
        <p className="text-sm">
          Move Tomás Amaro to the{" "}
          <InlineSelect value={level} onValueChange={(value) => value && setLevel(value)}>
            <InlineSelectTrigger aria-label={`Lesson level, ${level}`}>
              <InlineSelectValue />
            </InlineSelectTrigger>
            <InlineSelectContent>
              {levels.map((item) => (
                <InlineSelectItem key={item} value={item}>
                  {item}
                </InlineSelectItem>
              ))}
            </InlineSelectContent>
          </InlineSelect>{" "}
          group at{" "}
          <InlineSelect value={beach} onValueChange={(value) => value && setBeach(value)}>
            <InlineSelectTrigger aria-label={`Beach, ${beach}`}>
              <InlineSelectValue />
            </InlineSelectTrigger>
            <InlineSelectContent>
              {beaches.map((item) => (
                <InlineSelectItem key={item} value={item}>
                  {item}
                </InlineSelectItem>
              ))}
            </InlineSelectContent>
          </InlineSelect>
          .
        </p>
      </Row>
    </>
  )
}

export { InlineSelectDemo }
