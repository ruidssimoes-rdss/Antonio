import { MediaSlot } from "@/components/ui/media-slot"
import { SiteColumn } from "@/components/ui/site-column"
import { Text } from "@/components/ui/text"

import { Row } from "./row"

// The 440 column with a part breaking out to 680.
function SiteColumnDemo() {
  return (
    <Row label="440 column, one part at 680">
      <SiteColumn grow={false} className="gap-6">
        <Text variant="strong">A heading in the column.</Text>
        <Text>Text stays 440 wide, about 70 characters a line, easy to read at a glance.</Text>
        <MediaSlot ratio="16:9" className="md:-mx-30 md:w-auto" />
      </SiteColumn>
    </Row>
  )
}

export { SiteColumnDemo }
