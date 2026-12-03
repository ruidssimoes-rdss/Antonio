import { Fragment } from "react"

import { ScrollProgress } from "@/components/ui/scroll-progress"
import { Separator } from "@/components/ui/separator"

import { Row } from "./row"

const tags = Array.from({ length: 40 }, (_, i) => `Booking MR-${4820 - i}`)

function TagList({ items }: { items: string[] }) {
  return (
    <div className="p-4">
      <h4 className="mb-4 text-sm leading-none font-medium">Bookings</h4>
      <div className="flex flex-col">
        {items.map((tag, index) => (
          <Fragment key={tag}>
            {index > 0 && <Separator />}
            <div className="flex h-7 items-center text-sm">{tag}</div>
          </Fragment>
        ))}
      </div>
    </div>
  )
}

function ScrollProgressDemo() {
  return (
    <>
      <Row label="Long list">
        <ScrollProgress gutter className="h-80 w-96 max-w-full rounded-md border">
          <TagList items={tags} />
        </ScrollProgress>
      </Row>
      <Row label="Fits, so no ticks and no fade">
        <ScrollProgress gutter className="max-h-80 w-96 max-w-full rounded-md border">
          <TagList items={tags.slice(0, 3)} />
        </ScrollProgress>
      </Row>
    </>
  )
}

export { ScrollProgressDemo }
