import { MediaSlot } from "@/components/ui/media-slot"

import { OpenShelfExample } from "./relatives"
import { Row } from "./row"

// A filled slot with its caption, as a page shows it; then the empty
// slots in each shape: the template's placeholders.
function MediaSlotDemo() {
  return (
    <>
      <Row label="Filled, 4:3 with a caption">
        <figure className="flex w-full max-w-md flex-col gap-2">
          <MediaSlot ratio="4:3" src="/media/surf.jpg" alt="A surfer paddling out beside a breaking wave." />
          <figcaption className="text-sm text-muted-foreground">Morning session, low tide.</figcaption>
        </figure>
      </Row>
      <Row label="Empty: 16:9, a hero or a film">
        <MediaSlot ratio="16:9" className="max-w-md" alt="A short film of the work." />
      </Row>
      <Row label="Empty: square, 4:5 and 4:3">
        <div className="grid w-full max-w-md grid-cols-3 items-start gap-2">
          <MediaSlot ratio="square" />
          <MediaSlot ratio="4:5" />
          <MediaSlot ratio="4:3" />
        </div>
      </Row>
      <OpenShelfExample />
    </>
  )
}

export { MediaSlotDemo }
