import { Fragment } from "react"

import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

import { Row } from "./row"

const tags = Array.from({ length: 40 }, (_, i) => `release-0.${40 - i}`)

const pieces = [
  "Button",
  "Card",
  "Select",
  "Dialog",
  "Tabs",
  "Table",
  "Badge",
  "Switch",
  "Checkbox",
]

function ScrollAreaDemo() {
  return (
    <>
      <Row label="Vertical">
        <ScrollArea className="h-72 w-48 rounded-md border">
          <div className="p-4">
            <h4 className="mb-4 text-sm leading-none font-medium">Tags</h4>
            {tags.map((tag) => (
              <Fragment key={tag}>
                <div className="text-sm">{tag}</div>
                <Separator className="my-2" />
              </Fragment>
            ))}
          </div>
        </ScrollArea>
      </Row>
      <Row label="Horizontal">
        <ScrollArea className="w-full max-w-96 rounded-md border p-4">
          <div className="flex gap-4 pb-2">
            {pieces.map((piece) => (
              <figure key={piece} className="w-28 shrink-0">
                <div className="flex h-20 items-center justify-center rounded-md border text-sm">
                  {piece}
                </div>
                <figcaption className="pt-2 text-xs text-muted-foreground">
                  Library
                </figcaption>
              </figure>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </Row>
    </>
  )
}

export { ScrollAreaDemo }
