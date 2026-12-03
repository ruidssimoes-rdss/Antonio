import { Fragment } from "react"

import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

import { Row } from "./row"

const tags = Array.from({ length: 40 }, (_, i) => `Booking MR-${4820 - i}`)

const spots = [
  "Ericeira",
  "Carcavelos",
  "Caparica",
  "Baleal",
  "Nazaré",
  "Sagres",
  "Santa Cruz",
  "Arrifana",
  "Foz do Arelho",
]

function ScrollAreaDemo() {
  return (
    <>
      <Row label="Vertical">
        <ScrollArea gutter className="h-72 w-48 rounded-md border">
          <div className="p-4">
            <h4 className="mb-4 text-sm leading-none font-medium">Bookings</h4>
            <div className="flex flex-col">
              {tags.map((tag, index) => (
                <Fragment key={tag}>
                  {index > 0 && <Separator />}
                  <div className="flex h-7 items-center text-sm">{tag}</div>
                </Fragment>
              ))}
            </div>
          </div>
        </ScrollArea>
      </Row>
      <Row label="Horizontal">
        <ScrollArea gutter className="w-full max-w-96 rounded-md border p-4">
          <div className="flex gap-4 pb-2">
            {spots.map((spot) => (
              <figure key={spot} className="w-28 shrink-0">
                <div className="flex h-20 items-center justify-center rounded-md border text-sm">
                  {spot}
                </div>
                <figcaption className="pt-2 text-xs text-muted-foreground">
                  Surf spot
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
