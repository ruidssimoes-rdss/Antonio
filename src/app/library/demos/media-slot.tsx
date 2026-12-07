import { MediaSlot } from "@/components/ui/media-slot"

import { Row } from "./row"

// Empty slots in each shape: the template's placeholders.
function MediaSlotDemo() {
  return (
    <>
      <Row label="16:9, a hero or a film">
        <MediaSlot ratio="16:9" className="max-w-md" alt="A short film of the work." />
      </Row>
      <Row label="Square, 4:5 and 4:3">
        <div className="grid w-full max-w-md grid-cols-3 items-start gap-2">
          <MediaSlot ratio="square" />
          <MediaSlot ratio="4:5" />
          <MediaSlot ratio="4:3" />
        </div>
      </Row>
    </>
  )
}

export { MediaSlotDemo }
